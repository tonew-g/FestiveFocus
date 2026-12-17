import { christmasTheme } from './christmas'
import { newyearTheme } from './newyear'

/**
 * 集中式主题配置入口。
 *
 * 新增一个主题只需两步：
 *   1. 在 ./ 下新建 my-theme.js，导出形如 { id, name, emoji, tagline, duration,
 *      celebration, taskIcons, tokens } 的对象；
 *   2. 在下方 THEME_REGISTRY 中注册它。
 *
 * 组件层只依赖 ThemeContext / useTheme，永远不需要为某个具体主题写分支。
 * tokens 中的键会被 ThemeProvider 注入到 :root 的 CSS 变量上，
 * 因此样式表里一律使用 var(--xxx)，不硬编码主题色。
 */
export const DEFAULT_THEME_ID = 'christmas'

const THEME_REGISTRY = {
  [christmasTheme.id]: christmasTheme,
  [newyearTheme.id]: newyearTheme
}

export const themes = THEME_REGISTRY
export const themeList = Object.values(THEME_REGISTRY)

export function getTheme(id) {
  return THEME_REGISTRY[id] || THEME_REGISTRY[DEFAULT_THEME_ID]
}
