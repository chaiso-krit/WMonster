// Pure step-to-evolve engine for WMonster (Xiaomi Smart Band 9)
import storage from '@system.storage'
import vibrator from '@system.vibrator'
import sensor from '@system.sensor'
import brightness from '@system.brightness'
import {
  getStageBySteps,
  getNextStage,
  getUnlockedCount
} from './monsters.js'

const SAVE_KEY = 'wmonster_evo_v1'

function createDefaultState() {
  return {
    totalSteps: 0,
    stageId: 'egg',
    accelEnabled: true,
    keepAwake: false
  }
}

let state = createDefaultState()
let loaded = false
let saveTimer = null

// Accelerometer pedometer state (moving baseline peak detection)
let accelActive = false
let avgMag = 9.8
let wasAbove = false
let lastStepMs = 0

export function getState() {
  return state
}

export function getStageInfo() {
  return getStageBySteps(state.totalSteps)
}

export function getNextEvoInfo() {
  return getNextStage(state.totalSteps)
}

export function getUnlockedFormsCount() {
  return getUnlockedCount(state.totalSteps)
}

export function safeVibrate(mode) {
  try {
    vibrator.vibrate({
      mode: mode || 'short',
      fail: function() {}
    })
  } catch (e) {}
}

export function applyKeepScreenOn(on) {
  try {
    brightness.setKeepScreenOn({
      keepScreenOn: !!on,
      fail: function() {}
    })
  } catch (e) {}
}

export function loadGame(cb) {
  if (loaded) {
    if (cb) cb(state)
    return
  }
  try {
    storage.get({
      key: SAVE_KEY,
      default: '',
      success: function(val) {
        if (val) {
          try {
            const parsed = JSON.parse(val)
            const def = createDefaultState()
            state = {
              totalSteps: typeof parsed.totalSteps === 'number' ? parsed.totalSteps : def.totalSteps,
              stageId: parsed.stageId || def.stageId,
              accelEnabled: parsed.accelEnabled !== undefined ? parsed.accelEnabled : def.accelEnabled,
              keepAwake: parsed.keepAwake !== undefined ? parsed.keepAwake : def.keepAwake
            }
            state.stageId = getStageBySteps(state.totalSteps).id
          } catch (e) {
            state = createDefaultState()
          }
        }
        loaded = true
        if (state.keepAwake) {
          applyKeepScreenOn(true)
        }
        if (cb) cb(state)
      },
      fail: function() {
        loaded = true
        if (cb) cb(state)
      }
    })
  } catch (e) {
    loaded = true
    if (cb) cb(state)
  }
}

export function saveGameImmediate() {
  if (saveTimer) {
    clearTimeout(saveTimer)
    saveTimer = null
  }
  try {
    storage.set({
      key: SAVE_KEY,
      value: JSON.stringify(state),
      fail: function() {}
    })
  } catch (e) {}
}

export function scheduleSave() {
  if (saveTimer) return
  saveTimer = setTimeout(function() {
    saveTimer = null
    saveGameImmediate()
  }, 500)
}

/**
 * Add steps and check evolution.
 * Returns newly evolved stage object, or null.
 */
export function addSteps(count) {
  const n = count > 0 ? count : 1
  const oldStageId = state.stageId
  state.totalSteps += n
  const newStage = getStageBySteps(state.totalSteps)
  state.stageId = newStage.id
  scheduleSave()

  if (newStage.id !== oldStageId) {
    safeVibrate('long')
    saveGameImmediate()
    return newStage
  }
  return null
}

export function toggleAccel() {
  state.accelEnabled = !state.accelEnabled
  saveGameImmediate()
  return state.accelEnabled
}

export function toggleKeepAwake() {
  state.keepAwake = !state.keepAwake
  applyKeepScreenOn(state.keepAwake)
  saveGameImmediate()
  return state.keepAwake
}

export function resetGame() {
  state = createDefaultState()
  applyKeepScreenOn(false)
  saveGameImmediate()
  return state
}

export function startPedometer(onStep, onFail) {
  if (accelActive) return true
  accelActive = true
  wasAbove = false
  try {
    sensor.subscribeAccelerometer({
      interval: 'ui',
      callback: function(ret) {
        if (!ret) return
        const x = ret.x || 0
        const y = ret.y || 0
        const z = ret.z || 0
        const mag = Math.sqrt(x * x + y * y + z * z)
        avgMag = avgMag * 0.85 + mag * 0.15
        const delta = mag - avgMag
        const now = Date.now()
        if (delta > 2.2 && !wasAbove && now - lastStepMs > 340) {
          wasAbove = true
          lastStepMs = now
          if (onStep) onStep(delta)
        } else if (delta < 0.8) {
          wasAbove = false
        }
      },
      fail: function(msg, code) {
        accelActive = false
        if (onFail) onFail(msg, code)
      }
    })
    return true
  } catch (e) {
    accelActive = false
    if (onFail) onFail('NO SENSOR', -1)
    return false
  }
}

export function stopPedometer() {
  if (!accelActive) return
  accelActive = false
  try {
    sensor.unsubscribeAccelerometer()
  } catch (e) {}
}
