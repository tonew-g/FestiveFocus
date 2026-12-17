import { useCallback, useEffect, useRef, useState } from 'react'
import { ThemeProvider, useTheme } from './theme/ThemeContext'
import { useAppStore } from './store/useAppStore'
import { useCountdown } from './hooks/useCountdown'
import TopBar from './components/TopBar'
import TimerPanel from './components/TimerPanel'
import TodoPanel from './components/TodoPanel'
import { UiIcon } from './components/Icons'

/** 用 Web Audio 合成简短提示音，不依赖任何外部音频文件 */
function playChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const now = ctx.currentTime
    ;[523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      const t = now + i * 0.11
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.55)
    })
    setTimeout(() => ctx.close(), 2200)
  } catch {
    // 静音环境或浏览器策略限制时忽略
  }
}

function Dashboard() {
  const { theme, themeId } = useTheme()
  const completePomodoro = useAppStore((s) => s.completePomodoro)
  const completed = useAppStore((s) => s.completedPomodoros)
  const coins = useAppStore((s) => s.coins)
  const [burstKey, setBurstKey] = useState(0)
  const [toast, setToast] = useState(null)
  const prevThemeRef = useRef(themeId)

  const handleComplete = useCallback(() => {
    completePomodoro()
    setBurstKey((k) => k + 1)
    playChime()
    setToast(
      theme.celebration === 'fireworks'
        ? '🎆 番茄钟完成！夜空绽放一朵烟花 · 盲盒币 +1'
        : '🎄 番茄钟完成！圣诞树多了一颗装饰球 · 盲盒币 +1'
    )
  }, [completePomodoro, theme.celebration])

  const countdown = useCountdown(theme.duration, handleComplete)

  // 切到跨年主题时先送一朵烟花作为见面礼
  useEffect(() => {
    if (themeId !== prevThemeRef.current) {
      prevThemeRef.current = themeId
      if (theme.celebration === 'fireworks') setBurstKey((k) => k + 1)
    }
  }, [themeId, theme.celebration])

  useEffect(() => {
    if (!toast) return undefined
    const id = setTimeout(() => setToast(null), 3800)
    return () => clearTimeout(id)
  }, [toast])

  return (
    <div className="app-shell">
      <div className="flex h-full flex-col gap-4 p-4 xl:gap-5 xl:p-6">
        <TopBar />
        <main className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto lg:grid-cols-[minmax(340px,0.92fr)_minmax(420px,1.08fr)] lg:overflow-hidden xl:gap-5">
          <TimerPanel countdown={countdown} completed={completed} burstKey={burstKey} />
          <TodoPanel coins={coins} />
        </main>
      </div>

      {toast && (
        <div
          role="status"
          className="toast-in glass-panel pointer-events-none absolute left-1/2 top-[104px] z-50 flex max-w-[90vw] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-2xl"
        >
          <UiIcon name="sparkle" size={15} className="text-[var(--accent)]" />
          {toast}
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}
