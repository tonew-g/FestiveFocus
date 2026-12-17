const STARS = Array.from({ length: 20 }, (_, i) => ({
  x: 12 + ((i * 53 + 7) % 296),
  y: 8 + ((i * 29 + 13) % 120),
  r: 0.8 + ((i * 5) % 3) * 0.5,
  delay: (i * 0.27) % 3
}))

/** 跨年钟楼：指针随番茄钟进度转动，烟花由上层 Canvas 叠加 */
export default function ClockTower({ progress = 0 }) {
  const angle = progress * 360

  return (
    <svg
      viewBox="0 0 320 285"
      className="relative h-full w-full drop-shadow-[0_16px_30px_rgba(0,0,0,0.5)]"
      role="img"
      aria-label={`跨年钟楼，本轮进度 ${Math.round(progress * 100)}%`}
    >
      <defs>
        <linearGradient id="towerGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2b3468" />
          <stop offset="60%" stopColor="#1b214c" />
          <stop offset="100%" stopColor="#111637" />
        </linearGradient>
        <radialGradient id="moonGlow">
          <stop offset="0%" stopColor="#fff6d8" stopOpacity=".75" />
          <stop offset="100%" stopColor="#fff6d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4b3d86" />
          <stop offset="100%" stopColor="#221b4a" />
        </linearGradient>
      </defs>

      {/* 星空 */}
      {STARS.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#fff"
          className="twinkle"
          style={{ animationDelay: `${s.delay}s` }}
        />
      ))}

      {/* 月亮 */}
      <circle cx="60" cy="52" r="30" fill="url(#moonGlow)" />
      <circle cx="60" cy="52" r="13" fill="#fff6d8" opacity=".9" />
      <circle cx="66" cy="48" r="12" fill="#101539" />

      {/* 远处城市剪影 */}
      <g fill="#0b1030" opacity=".95">
        <rect x="0" y="218" width="46" height="67" />
        <rect x="44" y="236" width="34" height="49" />
        <rect x="242" y="228" width="40" height="57" />
        <rect x="280" y="210" width="40" height="75" />
        <path d="M0 218h46l-8-12h-30l-8 12Zm280-8h40l-9-14h-22l-9 14Z" />
      </g>
      {/* 城市窗户 */}
      {[16, 32, 56, 254, 270, 292, 308].map((x, i) => (
        <rect key={x} x={x} y={240 + (i % 3) * 8} width="4" height="5" rx="1" fill="#ffcf5c" opacity={0.35 + (i % 3) * 0.2} />
      ))}

      {/* 钟楼塔身 */}
      <rect x="118" y="96" width="84" height="189" rx="4" fill="url(#towerGrad)" stroke="#3b4786" strokeWidth="1.5" />
      <rect x="112" y="86" width="96" height="16" rx="3" fill="#2d376f" stroke="#3b4786" strokeWidth="1.2" />
      <path d="M160 18 216 88H104L160 18Z" fill="url(#roofGrad)" stroke="#6b5bb0" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M160 18v70" stroke="#8a79cc" strokeWidth="1" opacity=".5" />
      <circle cx="160" cy="14" r="4" fill="#ffcf5c" className="twinkle" />
      <path d="m160 2 2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4L160 2Z" fill="#fff0b8" className="twinkle" />

      {/* 砖缝纹理 */}
      {[112, 128, 144, 160, 176, 192, 208, 224, 240, 256, 272].map((y) => (
        <line key={y} x1="120" y1={y} x2="200" y2={y} stroke="#0f1538" strokeWidth="1" opacity=".55" />
      ))}

      {/* 钟面 */}
      <circle cx="160" cy="152" r="46" fill="#0d1230" stroke="#ffcf5c" strokeWidth="2.4" />
      <circle cx="160" cy="152" r="40" fill="none" stroke="#ffcf5c" strokeWidth=".8" opacity=".45" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2
        const x1 = 160 + Math.cos(a) * 35
        const y1 = 152 + Math.sin(a) * 35
        const x2 = 160 + Math.cos(a) * 40
        const y2 = 152 + Math.sin(a) * 40
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffcf5c" strokeWidth={i % 3 === 0 ? 2 : 1} opacity=".85" />
      })}
      {/* 指针：随进度旋转 */}
      <g transform={`rotate(${angle} 160 152)`}>
        <line x1="160" y1="158" x2="160" y2="122" stroke="#fff0b8" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform={`rotate(${angle / 12} 160 152)`}>
        <line x1="160" y1="156" x2="160" y2="132" stroke="#ff9a6b" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <circle cx="160" cy="152" r="3.4" fill="#ffcf5c" />

      {/* 底部拱门与窗 */}
      <path d="M142 285v-38a18 18 0 0 1 36 0v38" fill="#090d26" stroke="#3b4786" strokeWidth="1.2" />
      <rect x="125" y="232" width="9" height="16" rx="4.5" fill="#ffcf5c" opacity=".45" />
      <rect x="186" y="232" width="9" height="16" rx="4.5" fill="#ffcf5c" opacity=".45" />
    </svg>
  )
}
