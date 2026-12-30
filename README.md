# WMonster

A step-to-evolve virtual pet quick app for Xiaomi Smart Band 9.

## Quick Start

### 1. Development

```bash
npm install
npm run start
```

### 2. Build

```bash
npm run build
npm run release
```

### 3. Code Quality Setup

Code quality hooks help validate code, format files, and check commit messages before each git commit.

Prerequisite: The project must be initialized and linked with git first.

macOS or Linux
```bash
sh husky.sh
```

Windows
```bash
./husky.sh
```

## Emulator Setup (Xiaomi Smart Band 9)

### 1. Prerequisites
- **Node.js 16+** (recommended) and **npm**
  - On Ubuntu / Linux Mint: `sudo apt update && sudo apt install -y nodejs npm`
- **Xiaomi AIoT-IDE** with Vela extensions installed (`vela.aiot-core`, `vela.aiot-emulator`, `vela.aiot-project`)
- On Linux, verify `/dev/kvm` is accessible for hardware acceleration

### 2. Open the Emulator Panel
In **AIoT-IDE**, the emulator tools live in the **Secondary Side Bar** (right side):
- Press **`Ctrl + Alt + B`** (or go to **View → Appearance → Secondary Side Bar**)

### 3. Install the Vela SDK (First Time Only)
1. Open the **VELA SDK MANAGER** panel in the right sidebar.
2. Install the emulator under the **Emulator Version** tab (e.g., `emulator-0.1.0`) and the system image under the **Vela Image Version** tab (`vela-watch-5.0`).
   *(If skipped, the IDE will show `Please initial emulator environment`.)*

### 4. Create a Xiaomi Smart Band 9 Emulator
1. Open the **DEVICE MANAGER → Emulator** tab in the right sidebar and click **create**.
2. In the **CreateEmulator** tab, configure the virtual device:
   - **name:** `Vela_Virtual_Device` *(only accepts `-`, `_`, English letters, and numbers)*
   - **System image version:** `vela-watch-5` *(shown as `vela-watch-5.0` in **DEVICE MANAGER**)*
   - **resolution:** `xiaomi_band`
   - **market name:** `Xiaomi Smart Band 9`
   - **Screen Size:** `192 x 490` *(auto-filled)*
3. Click **create**.
4. In **DEVICE MANAGER → Emulator**, click the **Play** icon in the `operation` column to start it. The screen will open in the **RUNNING EMULATOR** tab.

### 5. Run the App on the Emulator
1. Open this project folder in **AIoT-IDE** (make sure `npm install` has been run).
2. Click **Debug** in the top toolbar (or press **`Ctrl + Shift + P`** and run **`Start or stop debug project`**).
   - *Do not press **F5*** while viewing a JSON file (it will report `doesn't have json debugging`).
3. Use the **`+1 STEP`** button in the app to test walking and hatching when no physical accelerometer input is available.

### Note on Physical Devices
AIoT-IDE's **Device Manager → Physical Device** tab only works with supported developer devices running Xiaomi's official `debug-app` (displaying a Device ID over LAN). Standard retail **Xiaomi Smart Band 9** units do not include `debug-app`, so use the emulator for development and sideload the built `.rpk` file (in `dist/`) via community tools such as **AstroBox** or **Notify for Xiaomi**.

## Learn More

Check out the [official documentation](https://iot.mi.com/vela/quickapp) to learn more about Xiaomi Vela Quick Apps.
