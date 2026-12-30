// Evolution stages for WMonster (Xiaomi Smart Band 9)

export const EVOLUTION_STAGES = [
  {
    id: 'egg',
    name: 'DIGITAMA',
    stage: 'EGG',
    color: '#5eead4',
    sprite: '/common/sprites/egg.png',
    sil: '/common/sprites/egg.png',
    minSteps: 0
  },
  {
    id: 'pixy',
    name: 'PIXY',
    stage: 'BABY',
    color: '#38bdf8',
    sprite: '/common/sprites/pixy.png',
    sil: '/common/sprites/pixy_sil.png',
    minSteps: 15
  },
  {
    id: 'blazit',
    name: 'BLAZIT',
    stage: 'ROOKIE',
    color: '#fb923c',
    sprite: '/common/sprites/blazit.png',
    sil: '/common/sprites/blazit_sil.png',
    minSteps: 150
  },
  {
    id: 'voltdrake',
    name: 'VOLTDRAKE',
    stage: 'CHAMPION',
    color: '#facc15',
    sprite: '/common/sprites/voltdrake.png',
    sil: '/common/sprites/voltdrake_sil.png',
    minSteps: 500
  }
]

export function getStageBySteps(totalSteps) {
  let current = EVOLUTION_STAGES[0]
  for (let i = 0; i < EVOLUTION_STAGES.length; i++) {
    if (totalSteps >= EVOLUTION_STAGES[i].minSteps) {
      current = EVOLUTION_STAGES[i]
    }
  }
  return current
}

export function getNextStage(totalSteps) {
  for (let i = 0; i < EVOLUTION_STAGES.length; i++) {
    if (totalSteps < EVOLUTION_STAGES[i].minSteps) {
      return EVOLUTION_STAGES[i]
    }
  }
  return null
}

export function getUnlockedCount(totalSteps) {
  let count = 0
  for (let i = 0; i < EVOLUTION_STAGES.length; i++) {
    if (totalSteps >= EVOLUTION_STAGES[i].minSteps) {
      count += 1
    }
  }
  return count
}
