import { useTheme } from '../theme/ThemeContext'
import { formatTime } from '../hooks/useCountdown'
import { UiIcon } from './Icons'
import ChristmasTree from './ChristmasTree'
import ClockTower from './ClockTower'
import Fireworks from './Fireworks'

export default function TimerPanel({ countdown, completed, burstKey }) {
  const { theme } = useTheme()
  const isFireworks = theme.celebration === 'fireworks'
  const { remaining, running, toggle, reset, progress } = countdown

  return (
    <section className="glass-panel flex min-h-[540px] flex-col rounded-3xl p-5 lg:min-h-0 xl:p-6" aria-label="计时器区">
      <div className="flex shrink-0 items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold tracking-wide text-[var(--text-primary)]">专注计时</h2>
          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {isFireworks ? '钟声响起，烟火为你绽放' : '安静地，把这一棵树立起来'}
          </p>
        </div>
        <span className="chip">{Math.round(theme.duration / 60)} 分钟</span>
      </div>

      {/* 主题视觉区 */}
      <div className="relative mt-4 min-h-[190px] flex-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[rgba(0,0,0,0.22)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
        {isFireworks ? (
          <>
            <ClockTower progress={progress} />
            <Fireworks burstKey={burstKey} />
          </>
        ) : (
          <ChristmasTree count={completed} />
        )}
        <span className="absolute left-3 top-3 chip !py-1 !text-[10px]">
          {isFireworks ? '🎆 夜空烟花' : '🎄 圣诞树'}
        </span>
      </div>

      {/* 倒计时数字与进度 */}
      <div className="shrink-0 pt-5 text-center">
        <div className="timer-digit text-[clamp(42px,5vw,74px)] font-bold leading-none text-[var(--text-primary)]">
          {formatTime(remaining)}
        </div>
        <div className="mx-auto mt-4 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-[var(--bg-elevated)]">
          <div
            className="h-full rounded-full transition-[width] duration-500 ease-linear"
            style={{
              width: `${Math.min(100, progress * 100)}%`,
              background: 'linear-gradient(90deg, var(--accent), var(--ornament-1))',
              boxShadow: '0 0 12px var(--timer-glow)'
            }}
          />
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="mt-5 flex shrink-0 items-center justify-center gap-3">
        <button type="button" className="primary-btn min-w-[150px]" onClick={toggle}>
          <UiIcon name={running ? 'pause' : 'play'} size={17} />
          {running ? '暂停' : remaining === theme.duration ? '开始专注' : '继续专注'}
        </button>
        <button type="button" className="ghost-btn" onClick={reset}>
          <UiIcon name="reset" size={16} />
          重置
        </button>
      </div>

      <p className="mt-4 shrink-0 text-center text-[11px] text-[var(--text-muted)]">
        {isFireworks
          ? `已绽放 ${completed} 朵烟花 · 每个番茄钟 +1 朵`
          : `树上已挂 ${completed} 颗装饰球 · 每个番茄钟 +1 颗`}
      </p>
    </section>
  )
}
