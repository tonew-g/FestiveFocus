# Festive Focus · 节庆专注

[![Windows 10/11](https://img.shields.io/badge/Windows-10%2F11-0078D6?style=flat-square&logo=windows)](https://www.microsoft.com/windows)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Electron](https://img.shields.io/badge/Electron-34-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![Offline-first · Local storage](https://img.shields.io/badge/offline--first-local%20storage-orange?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/LocalStorage)

**Festive Focus is a free, open-source pomodoro timer and todo list desktop app for Windows 10 and 11 (x64).** Every task, focus session and coin stays on your own machine — no account, no cloud, no telemetry. Switch between two holiday themes: a Christmas tree that grows an ornament for each completed session, and a New Year clock tower that launches a firework into the night sky.

**节庆专注**是一款开源的 Windows 桌面番茄钟与待办清单应用，数据只保存在本机，无需登录、不联网。内置「圣诞奇迹」和「跨年烟火」两套节日主题，每完成一个番茄钟就点亮一颗装饰球或绽放一朵烟花。

[Read the Chinese guide / 中文指南](README.zh-CN.md)

[**Download for Windows x64**](../../releases/latest) · [Report a bug](../../issues) · [tonew-g/FestiveFocus](https://github.com/tonew-g/FestiveFocus)

![Festive Focus — Christmas Miracle theme](docs/christmas.png)

## How do I start a focus session on Windows?

1. Download the [latest installer](../../releases/latest) (`FestiveFocus-1.0.0-win.exe`). It installs for the current Windows user without administrator rights. For a portable copy, download the zip instead — no installation needed.
2. Start **Festive Focus**. The timer in the left panel begins at 25:00. Press **Start** and work until it reaches zero.
3. When a session completes, the app adds one ornament to the Christmas tree (or one firework to the New Year sky) and awards one **blind-box coin**. Your completed-pomodoro count and coins are saved automatically.

That is the whole workflow: start the timer, focus, and watch your tree or skyline grow over a day of work.

## What can I do with it?

### Focus with a theme that reacts to your progress

The left panel is a classic **25-minute pomodoro timer**. Its visuals are not static — they are the reward loop:

- **Christmas Miracle** (default): a decorated tree. Every finished pomodoro hangs one more colored ornament on the branches. Seven sessions means seven ornaments.
- **New Year Fireworks**: a clock tower whose hands follow the countdown. Every finished pomodoro blooms a Canvas particle firework in the night sky.

Switch themes any time from the top bar. The theme you choose is remembered after a restart.

![Festive Focus — New Year Fireworks theme](docs/newyear.png)

### Manage a todo list with festive icons

The right panel is a full **todo list**: add, edit (double-click the text), delete and complete tasks. Each task gets a rotating holiday icon — gift boxes and greeting cards in Christmas, notebooks and champagne glasses in New Year. Checking a task off plays a short **gift-unwrapping CSS animation**, so finishing chores feels like opening a present.

All tasks persist in local storage. Reload the window or reboot the machine, and everything is still there.

### Collect blind-box coins

The bottom-right panel shows your **blind-box coin balance**. Each completed pomodoro earns one coin. It is a simple, local counter — a visual record of your focus sessions and a hook for future reward features.

### Keep everything offline and private

Festive Focus has **no backend**. Tasks, the pomodoro count, coin balance and the selected theme are stored in `localStorage` on your own computer. Nothing is uploaded, and the app works with the network unplugged. See [the FAQ](#frequently-asked-questions) for the exact storage location and data controls.

## Keyboard and mouse controls

| Action | How |
|---|---|
| Start / pause the timer | Click **Start** / **Pause** in the timer panel |
| Reset the timer | Click **Reset** in the timer panel |
| Add a task | Type in the input and press **Enter** or click **Add** |
| Edit a task | **Double-click** its text, type, then press **Enter** |
| Delete a task | Click the trash icon on that task |
| Complete a task | Click the circle to the left of the task |
| Switch theme | Click a theme button in the top bar |

## Frequently asked questions

**Does Festive Focus work offline? Where does it save my data?**

Yes. The app is local-first and has no backend. Tasks, completed pomodoros, coins and the active theme are saved in the browser `localStorage` used by the Electron window (key: `festive-focus-store-v1`). In the installed Windows build this lives under your user profile's `%APPDATA%\festive focus\Local Storage\leveldb`. Nothing is sent to a server. If you use the portable zip, the data stays with that Windows user profile as well.

**Is it really free and open source? Does it ask for an account?**

Yes and no account. The source is MIT-licensed. There is no sign-in screen, no subscription, no telemetry and no cloud sync.

**Why does Windows warn "Unknown publisher" when I install it?**

The installer is unsigned because the project has no code-signing certificate. When SmartScreen appears, choose **More info → Run anyway**. To verify the file yourself, compare its SHA-256 hash with the values below using the command shown under [Downloads and verification](#downloads-and-verification).

**Can I change the 25-minute duration?**

The duration is a value in the active theme's config file (`src/theme/themes/*.js`, field `duration`). It is not exposed in the UI yet, so changing it requires editing the config and rebuilding. Adding a settings UI is on the roadmap.

**How do I uninstall it, and will it delete my tasks?**

Use **Settings → Apps → Installed apps → Festive Focus → Uninstall**. The installer is configured to keep app data on uninstall, so your tasks remain. The portable version is removed by simply deleting its folder.

**Can I add my own theme?**

Yes. Create a config file under `src/theme/themes/`, register it in `src/theme/themes/index.js`, and the rest of the UI adapts automatically — no component changes needed. See [Build from source](#build-from-source).

## Downloads and verification

The Windows installer is **unsigned**. Windows may display an unknown publisher warning. To verify a downloaded file, run this in the folder with the download and compare it with the matching entry below:

```
Get-FileHash .\FestiveFocus-1.0.0-win.exe -Algorithm SHA256
```

| File | SHA-256 |
|---|---|
| `FestiveFocus-1.0.0-win.exe` | `5d9ee654a141a21605c96f72e3693d7d50482467ce1cd5cb0e2965801715d5b9` |
| `FestiveFocus-1.0.0-win.zip` | `c1e0ee6dafeb331f51899efa5b137547f7375dbeb889b942038866e3caf25040` |

[Release notes and all downloads](../../releases/latest)

## Build from source

Use Windows x64 with Node.js 22 or later and npm. The first build needs internet access to download dependencies and packaging tools.

```bash
git clone https://github.com/tonew-g/FestiveFocus.git
cd FestiveFocus
npm install
npm run dev:app      # development: Vite + Electron
```

To build the Windows installer and zip package:

```bash
npm run dist         # outputs to app-release/
```

- `src/theme/themes/` — theme configs (colors, icons, duration, copy). Add a theme here.
- `src/theme/ThemeContext.jsx` — React Context that injects theme CSS variables.
- `src/store/useAppStore.js` — Zustand store with localStorage persistence.
- `src/components/` — timer, todo list, blind-box coin and theme visuals.
- `electron/` — Electron main process and preload script.

Report bugs through [Issues](../../issues), including your Windows version and steps to reproduce.

## Tech stack

React 18 · TailwindCSS 3 · Zustand 5 (persist) · Vite 6 · Electron 34 · electron-builder 25

## Data and persistence

- Storage key: `festive-focus-store-v1` (localStorage).
- Persisted fields: `themeId`, `tasks`, `iconSeq`, `completedPomodoros`, `coins`.
- Timer running state is not persisted: after a reload the timer resets to the theme's initial duration.
- The reset button in the top bar needs two consecutive clicks to confirm; it clears all local data and cannot be undone.
- First launch includes three sample tasks marked as such; edit or delete them freely.

## Known limitations

- This is a front-end foundation: blind-box coins are a counter, with no redemption logic; no cloud sync and no statistics charts.
- The 25-minute duration lives in the theme config; there is no custom-duration UI yet.
- The chime is synthesized with Web Audio, so it is silent when the system is muted — timing is unaffected.

## License and credits

Festive Focus is released under the [MIT License](LICENSE). Built with React, Tailwind CSS, Zustand, Vite and Electron. The app icon was generated programmatically by `build/generate_icon.py`.
