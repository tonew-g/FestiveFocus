/**
 * 主题：圣诞奇迹（默认）
 * 新增主题的约定见 themes/index.js
 */
export const christmasTheme = {
  id: 'christmas',
  name: '圣诞奇迹',
  emoji: '🎄',
  tagline: '每完成一个番茄钟，为圣诞树挂上一颗装饰球',
  duration: 25 * 60,
  celebration: 'ornaments',
  taskIcons: ['gift', 'card', 'bell', 'candy', 'stocking'],
  tokens: {
    '--bg-deep': '#061c16',
    '--bg-mid': '#0a2b21',
    '--bg-panel': 'rgba(13, 48, 37, 0.82)',
    '--bg-panel-solid': '#0e3529',
    '--bg-elevated': 'rgba(23, 72, 55, 0.9)',
    '--border': 'rgba(245, 197, 24, 0.22)',
    '--border-strong': 'rgba(245, 197, 24, 0.52)',
    '--text-primary': '#fff7e6',
    '--text-secondary': '#d5e7db',
    '--text-muted': '#8fb9a4',
    '--accent': '#f5c518',
    '--accent-soft': 'rgba(245, 197, 24, 0.14)',
    '--accent-contrast': '#1c1a0c',
    '--danger': '#ff7b72',
    '--success': '#6fd6a2',
    '--timer-glow': 'rgba(245, 197, 24, 0.38)',
    '--ornament-1': '#ef5350',
    '--ornament-2': '#f5c518',
    '--ornament-3': '#eef7f2',
    '--ornament-4': '#5ab4e8',
    '--decor-gradient':
      'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(245,197,24,0.16), transparent 70%), radial-gradient(ellipse 70% 60% at 12% 100%, rgba(46,125,86,0.20), transparent 70%), linear-gradient(155deg, #061c16 0%, #0a2b21 55%, #061a14 100%)'
  }
}
