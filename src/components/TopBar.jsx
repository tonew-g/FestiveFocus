import { useEffect, useState } from 'react'
import { useTheme } from '../theme/ThemeContext'
import { UiIcon } from './Icons'
import { useAppStore } from '../store/useAppStore'

export default function TopBar() {
  const { theme, themeId, themeList, setTheme } = useTheme()
  const completed = useAppStore((s) => s.completedPomodoros)
  const resetAll = useAppStore((s) => s.resetAll)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    if (!confirmReset) return undefined
    const id = setTimeout(() => setConfirmReset(false), 3500)
    return () => clearTimeout(id)
  }, [confirmReset])

  return (
    <header className="glass-panel flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5">
      {/* 品牌 */}
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="glow-breathe flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--border)' }}
        >
          <UiIcon name="sparkle" size={22} />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-[17px] font-extrabold tracking-wide text-[var(--text-primary)]">
            Festive Focus
          </h1>
          <p className="max-w-[260px] truncate text-[11px] text-[var(--text-muted)]">
            {theme.emoji} {theme.tagline}
          </p>
        </div>
      </div>

      {/* 主题切换：集中式配置驱动，新增主题自动出现 */}
      <nav className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1" aria-label="主题切换">
        {themeList.map((t) => {
          const active = t.id === themeId
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              aria-pressed={active}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                active
                  ? 'text-[var(--accent-contrast)] shadow-md'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
              style={active ? { background: 'var(--accent)' } : undefined}
            >
              <span aria-hidden="true">{t.emoji}</span>
              {t.name}
            </button>
          )
        })}
      </nav>

      {/* 统计与重置 */}
      <div className="flex items-center gap-2">
        <span className="chip">
          <UiIcon name="sparkle" size={13} />
          已完成 <b className="text-[var(--accent)]">{completed}</b> 个番茄钟
        </span>
        <button
          type="button"
          className={`icon-btn ${confirmReset ? 'danger' : ''}`}
          title={confirmReset ? '再次点击确认清空所有本地数据' : '重置全部本地数据'}
          aria-label={confirmReset ? '确认重置' : '重置全部本地数据'}
          onClick={() => {
            if (confirmReset) {
              resetAll()
              setConfirmReset(false)
            } else {
              setConfirmReset(true)
            }
          }}
        >
          <UiIcon name={confirmReset ? 'close' : 'reset'} size={17} />
        </button>
      </div>

    </header>
  )
}
