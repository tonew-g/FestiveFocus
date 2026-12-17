const { contextBridge } = require('electron')

// 仅暴露最小化、只读的桌面环境信息；Web 层在浏览器中运行时会自动降级
contextBridge.exposeInMainWorld('desktopAPI', {
  isDesktop: true,
  platform: process.platform,
  versions: {
    electron: process.versions.electron || null,
    chrome: process.versions.chrome || null
  }
})
