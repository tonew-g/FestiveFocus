import { useMemo } from 'react'

const ORNAMENT_SPOTS = [
  [160, 60], [141, 88], [180, 90], [124, 112], [160, 116], [197, 112],
  [110, 143], [144, 149], [178, 149], [212, 144], [96, 176], [129, 184],
  [162, 184], [195, 184], [228, 176], [88, 210], [123, 218], [160, 218],
  [198, 218], [232, 210]
]

const LIGHTS = [
  [128, 96], [192, 96], [110, 130], [210, 130], [94, 166], [226, 166],
  [82, 198], [238, 198], [145, 72], [175, 72]
]

export default function ChristmasTree({ count = 0 }) {
  const visible = Math.min(count, ORNAMENT_SPOTS.length)
  const snow = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 100}%`,
        size: 2 + ((i * 7) % 4),
        delay: `${-((i * 13) % 90) / 10}s`,
        duration: `${9 + ((i * 11) % 8)}s`,
        opacity: 0.3 + ((i * 3) % 5) / 10
      })),
    []
  )

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* 雪花层 */}
      <div className="pointer-events-none absolute inset-0">
        {snow.map((f) => (
          <span
            key={f.id}
            className="snowflake absolute top-0 rounded-full bg-white"
            style={{
              left: f.left,
              width: f.size,
              height: f.size,
              animationDelay: f.delay,
              animationDuration: f.duration,
              opacity: f.opacity
            }}
          />
        ))}
      </div>

      {/* 地面光晕 */}
      <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-16 w-3/4 -translate-x-1/2 rounded-[100%] bg-[var(--accent)] opacity-10 blur-2xl" />

      <svg
        viewBox="0 0 320 285"
        className="relative h-full w-full drop-shadow-[0_16px_30px_rgba(0,0,0,0.45)]"
        role="img"
        aria-label={`圣诞树，已挂 ${count} 颗装饰球`}
      >
        <defs>
          <linearGradient id="treeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2f8f63" />
            <stop offset="55%" stopColor="#1b6b48" />
            <stop offset="100%" stopColor="#0f4a33" />
          </linearGradient>
          <radialGradient id="starGlow">
            <stop offset="0%" stopColor="#fff4b8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 树干 */}
        <rect x="147" y="226" width="26" height="36" rx="5" fill="#5b3a21" />
        <rect x="152" y="230" width="7" height="30" rx="3" fill="#7a5230" opacity=".75" />

        {/* 三层树冠 */}
        <path d="M160 24 L208 108 H112 Z" fill="url(#treeGrad)" />
        <path d="M160 76 L230 180 H90 Z" fill="url(#treeGrad)" />
        <path d="M160 128 L250 242 H70 Z" fill="url(#treeGrad)" />
        {/* 层叠阴影，增加体积感 */}
        <path d="M160 24 L208 108 H160 Z" fill="#0a3b28" opacity=".35" />
        <path d="M160 76 L230 180 H160 Z" fill="#0a3b28" opacity=".3" />
        <path d="M160 128 L250 242 H160 Z" fill="#0a3b28" opacity=".28" />

        {/* 星星 */}
        <circle cx="160" cy="20" r="26" fill="url(#starGlow)" className="twinkle" />
        <path
          d="m160 4 4.8 11.2L176 16l-11.2 4.8L160 32l-4.8-11.2L144 16l11.2-.8L160 4Z"
          fill="#ffe9a3"
          stroke="#f5c518"
          strokeWidth="1"
          className="twinkle"
        />

        {/* 彩灯（装饰球之外的小灯串） */}
        {LIGHTS.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.6"
            fill={i % 2 ? '#fff3c4' : '#ff8a80'}
            className="twinkle"
            style={{ animationDelay: `${(i * 0.31) % 3}s` }}
          />
        ))}

        {/* 装饰球：每完成一个番茄钟增加一颗 */}
        {Array.from({ length: visible }, (_, i) => {
          const [x, y] = ORNAMENT_SPOTS[i]
          const color = `var(--ornament-${(i % 4) + 1})`
          return (
            <g
              key={i}
              className="ornament-sway"
              style={{ animationDelay: `${(i % 6) * 0.42}s`, animationDuration: `${3.4 + (i % 4) * 0.5}s` }}
            >
              <line x1={x} y1={y - 8} x2={x} y2={y - 3} stroke="rgba(255,255,255,.45)" strokeWidth="1" />
              <circle cx={x} cy={y} r="7.4" fill={color} stroke="rgba(255,255,255,.55)" strokeWidth="1.1" />
              <circle cx={x - 2.3} cy={y - 2.6} r="1.9" fill="#fff" opacity=".75" />
            </g>
          )
        })}
      </svg>

      {count > ORNAMENT_SPOTS.length && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 chip">+{count - ORNAMENT_SPOTS.length} 颗星光</div>
      )}
    </div>
  )
}
