import { useEffect, useState } from 'react'
import { CoinIcon } from './Icons'

export default function BlindBoxCoin({ coins }) {
  const [pop, setPop] = useState(false)

  useEffect(() => {
    if (coins <= 0) return undefined
    setPop(true)
    const id = setTimeout(() => setPop(false), 650)
    return () => clearTimeout(id)
  }, [coins])

  return (
    <div
      className="flex shrink-0 items-center gap-3 rounded-2xl border border-[var(--border)] px-3.5 py-2"
      style={{ background: 'var(--accent-soft)' }}
      aria-label={`盲盒币 ${coins} 枚`}
    >
      <div className={pop ? 'coin-pop coin-float' : 'coin-float'}>
        <CoinIcon size={34} />
      </div>
      <div className="leading-tight">
        <div className="text-[10px] tracking-[0.18em] text-[var(--text-muted)]">盲盒币</div>
        <div className="timer-digit text-xl font-black text-[var(--accent)]">{coins}</div>
      </div>
    </div>
  )
}
