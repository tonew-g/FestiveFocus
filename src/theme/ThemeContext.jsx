import { createContext, useContext, useEffect, useMemo } from 'react'
import { themeList, getTheme, DEFAULT_THEME_ID } from './themes'
import { useAppStore } from '../store/useAppStore'

const ThemeContext = createContext(null)

/**
 * 主题提供者：把当前主题的 tokens 写成 :root CSS 变量。
 * 主题状态本身保存在 Zustand（会持久化），Context 只负责分发与注入。
 */
export function ThemeProvider({ children }) {
  const themeId = useAppStore((s) => s.themeId)
  const setTheme = useAppStore((s) => s.setTheme)
  const theme = getTheme(themeId)

  useEffect(() => {
    const root = document.documentElement
    Object.entries(theme.tokens).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })
    root.dataset.theme = theme.id
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme.tokens['--bg-deep'])
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      themeId: theme.id || DEFAULT_THEME_ID,
      themeList,
      setTheme
    }),
    [theme, setTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme 必须在 ThemeProvider 内使用')
  return ctx
}
