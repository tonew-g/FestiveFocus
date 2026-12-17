# Festive Focus · 节庆专注

[![Windows 10/11](https://img.shields.io/badge/Windows-10%2F11-0078D6?style=flat-square&logo=windows)](https://www.microsoft.com/windows)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Electron](https://img.shields.io/badge/Electron-34-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![离线优先 · 本地存储](https://img.shields.io/badge/离线优先-本地存储-orange?style=flat-square)](https://developer.mozilla.org/zh-CN/docs/Web/API/LocalStorage)

**Festive Focus 是一款免费、开源的 Windows 桌面番茄钟与待办清单应用（支持 Windows 10 / 11 64 位）。** 每一条任务、每一次专注和每一枚金币都只保存在你自己的电脑上——无需账号、没有云端、不上传任何数据。内置两套节日主题：「圣诞奇迹」每完成一个番茄钟就在圣诞树上多挂一颗装饰球；「跨年烟火」则在夜空绽放一朵烟花。

[English README](README.md)

[**下载 Windows x64 安装包**](../../releases/latest) · [反馈问题](../../issues)

![圣诞奇迹主题](docs/christmas.png)

## 怎样在 Windows 上开始一次专注？

1. 下载[最新版安装包](../../releases/latest)（`FestiveFocus-1.0.0-win.exe`），它为当前 Windows 用户安装，不需要管理员权限。想要免安装版就下载 zip，解压即用。
2. 打开 **Festive Focus**，左侧计时器从 25:00 开始。点击「开始」，专注到归零。
3. 一个番茄钟完成后，程序会在圣诞树上挂一颗装饰球（或在跨年夜空绽放一朵烟花），并奖励一枚**盲盒币**。番茄钟总数与金币数会自动保存。

整个流程就是：开始计时、专注、看着你的树或夜空一天天丰富起来。

## 它能做什么？

### 跟着进度变化的专注计时器

左侧是经典的 **25 分钟番茄钟**，视觉不是静态的，而是一套奖励机制：

- **圣诞奇迹（默认）**：一棵圣诞树。每完成一个番茄钟，树枝上就多挂一颗彩色装饰球。完成七个番茄钟就是七颗球。
- **跨年烟火**：一座钟楼，指针随倒计时转动。每完成一个番茄钟，夜空绽放一朵 Canvas 粒子烟花。

顶部栏可随时切换主题，选择会被记住。

![跨年烟火主题](docs/newyear.png)

### 带节日图标的待办清单

右侧是完整的**待办清单**：新增、编辑（双击文字）、删除、勾选完成。每条任务会分配一个轮换的节日图标——圣诞主题是礼物盒、贺卡、铃铛、糖果、圣诞袜；跨年主题是计划本、香槟杯、烟花、日历、时钟。勾选完成时会播放一段「拆礼物」CSS 动画，让完成任务像拆开一份礼物。

所有任务都存在本地存储中，刷新窗口或重启电脑后依然还在。

### 收集盲盒币

右下角展示你的**盲盒币余额**，每完成一个番茄钟 +1。它是一个简单的本地计数器，记录你的专注成果，也为后续的奖励玩法留出接口。

### 完全离线、隐私优先

Festive Focus **没有后端**。任务、番茄钟数、金币数和当前主题都保存在你自己电脑的 `localStorage` 里。没有任何内容被上传，断网也能正常使用。具体的存储位置和数据控制见下方 [常见问题](#常见问题)。

## 操作方式

| 操作 | 方法 |
|---|---|
| 开始 / 暂停计时 | 点击计时器面板的「开始」/「暂停」 |
| 重置计时 | 点击计时器面板的「重置」 |
| 新增任务 | 在输入框输入后按 **Enter** 或点「添加」 |
| 编辑任务 | **双击**任务文字，修改后按 **Enter** |
| 删除任务 | 点击该任务上的垃圾桶图标 |
| 完成任务 | 点击任务左侧的圆圈 |
| 切换主题 | 点击顶部栏的主题按钮 |

## 常见问题

**Festive Focus 能离线使用吗？数据存在哪里？**

可以。应用本地优先、无后端。任务、番茄钟数、金币和当前主题保存在 Electron 窗口使用的浏览器 `localStorage` 中（键名：`festive-focus-store-v1`）。安装版中它位于用户目录下的 `%APPDATA%\festive focus\Local Storage\leveldb`。没有任何内容发送到服务器。免安装版的数据同样留在该 Windows 用户配置下。

**真的免费开源吗？需要注册账号吗？**

免费，且不需要账号。源码采用 MIT 许可证，没有登录页、没有订阅、没有遥测、没有云同步。

**为什么安装时 Windows 提示「未知发布者」？**

安装包未签名，因为项目没有代码签名证书。SmartScreen 出现时选择「更多信息 → 仍要运行」即可。你也可以按下方命令计算 SHA-256 并与校验文件比对来自行验证。

**25 分钟时长能改吗？**

时长写在当前主题的配置文件里（`src/theme/themes/*.js` 的 `duration` 字段，单位为秒）。界面暂未提供设置项，修改需要编辑配置并重新构建。加入设置界面在计划中。

**怎么卸载？会删除我的任务吗？**

在「设置 → 应用 → 安装的应用 → Festive Focus → 卸载」。安装程序配置为卸载时保留应用数据，所以任务会保留。免安装版直接删除文件夹即可卸载。

**可以加自己的主题吗？**

可以。在 `src/theme/themes/` 下新建配置文件，并在 `src/theme/themes/index.js` 注册，其余界面会自动适配——不需要改动任何组件。见 [从源码构建](#从源码构建)。

## 下载与校验

Windows 安装包**未签名**，系统可能提示未知发布者。在下载目录运行下面的命令，把结果与发布页校验文件中的值比对即可验证：

```
Get-FileHash .\FestiveFocus-1.0.0-win.exe -Algorithm SHA256
```

| 文件 | SHA-256 |
|---|---|
| `FestiveFocus-1.0.0-win.exe` | `5d9ee654a141a21605c96f72e3693d7d50482467ce1cd5cb0e2965801715d5b9` |
| `FestiveFocus-1.0.0-win.zip` | `c1e0ee6dafeb331f51899efa5b137547f7375dbeb889b942038866e3caf25040` |

[发布说明与全部下载](../../releases/latest)

## 从源码构建

使用 Windows x64、Node.js 22 或更高版本及 npm。首次构建需要联网下载依赖与打包工具。

```bash
git clone https://github.com/tonew-g/FestiveFocus.git
cd FestiveFocus
npm install
npm run dev:app      # 开发模式：Vite + Electron
```

构建 Windows 安装包与 zip 包：

```bash
npm run dist         # 输出到 app-release/
```

- `src/theme/themes/` — 主题配置（配色、图标、时长、文案）。新增主题从这里开始。
- `src/theme/ThemeContext.jsx` — 注入主题 CSS 变量的 React Context。
- `src/store/useAppStore.js` — 带 localStorage 持久化的 Zustand store。
- `src/components/` — 计时器、待办、盲盒币与主题视觉。
- `electron/` — Electron 主进程与预加载脚本。

通过 [Issues](../../issues) 反馈问题，请附上 Windows 版本与复现步骤。

## 技术栈

React 18 · TailwindCSS 3 · Zustand 5（persist） · Vite 6 · Electron 34 · electron-builder 25

## 持久化说明

- 存储键：`festive-focus-store-v1`（localStorage）。
- 持久化字段：`themeId`、`tasks`、`iconSeq`、`completedPomodoros`、`coins`。
- 倒计时运行状态不持久化：刷新后回到该主题的初始时长。
- 顶栏重置按钮需连点两次确认，会清空全部本地数据，不可撤销。
- 首次打开带 3 条标注为「示例任务」的数据，可直接编辑或删除。

## 已知限制

- 这是前端基础框架：盲盒币为计数展示，未接入兑换逻辑；无云同步、无统计图表。
- 25 分钟时长写在主题配置里，尚未提供自定义时长界面。
- 提示音使用 Web Audio 合成，系统静音时无声音，不影响计时。

## 许可证与致谢

Festive Focus 采用 [MIT 许可证](LICENSE)。基于 React、Tailwind CSS、Zustand、Vite 和 Electron 构建。应用图标由项目内的 `build/generate_icon.py` 脚本生成。
