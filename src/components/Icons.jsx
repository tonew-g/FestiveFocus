import { useTheme } from '../theme/ThemeContext'

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg'
}

/** 节日任务图标库：每个主题从自己的 taskIcons 里按 index 取用 */
const GLYPHS = {
  gift: (
    <>
      <rect x="3" y="9.5" width="18" height="11.5" rx="2" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2" y="6" width="20" height="4.2" rx="1.4" fill="currentColor" fillOpacity="0.34" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 6.2V21" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 6.2C8.7 6.2 7 5 7 3.7 7 2.4 8.3 1.7 9.4 2.5c1.4 1 2.6 3.7 2.6 3.7Zm0 0c3.3 0 5-1.2 5-2.5 0-1.3-1.3-2-2.4-1.2-1.4 1-2.6 3.7-2.6 3.7Z" fill="currentColor" fillOpacity="0.8" />
    </>
  ),
  card: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <path d="m3.5 7 8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 15.5h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
      <circle cx="17.5" cy="15" r="1.4" fill="currentColor" fillOpacity=".75" />
    </>
  ),
  bell: (
    <>
      <path d="M18 9a6 6 0 1 0-12 0c0 6.5-2.6 7-2.6 8.6h17.2C20.6 16 18 15.5 18 9Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 20.5c.5.9 1.2 1.3 2 1.3s1.5-.4 2-1.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 3.2V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  candy: (
    <>
      <circle cx="12" cy="12" r="4.6" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9.5 8.8c-1.2 1.9-1.2 4.5 0 6.4m5-6.4c1.2 1.9 1.2 4.5 0 6.4" stroke="currentColor" strokeWidth="1.3" opacity=".75" />
      <path d="M7.4 12H3m17.6 0H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m4.6 9.2-2.4 2.8 2.4 2.8m14.8-5.6 2.4 2.8-2.4 2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  stocking: (
    <>
      <path d="M7.5 4.5h7v9.2c0 2 1.7 3.3 3.6 3.3H20v3.4a2.6 2.6 0 0 1-2.6 2.6H8.2A4.2 4.2 0 0 1 4 18.8V9.1a4.6 4.6 0 0 1 3.5-4.6Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="5.2" y="2.6" width="11.5" height="3.3" rx="1.4" fill="currentColor" fillOpacity="0.38" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  planner: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2.4" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 3v18M4 8.5h16" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="6.2" cy="12" r=".85" fill="currentColor" />
      <circle cx="6.2" cy="16" r=".85" fill="currentColor" />
      <path d="m11 12 1.3 1.3L15.4 10m-4.4 7.2 1.3 1.3 3.1-3.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
    </>
  ),
  champagne: (
    <>
      <path d="M7 3.5h10l-1.1 7.8a3.9 3.9 0 0 1-7.8 0L7 3.5Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 15.2V20m-4 1h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="7" r=".85" fill="currentColor" fillOpacity=".8" />
      <circle cx="13.4" cy="9" r=".65" fill="currentColor" fillOpacity=".65" />
      <circle cx="14" cy="5.6" r=".55" fill="currentColor" fillOpacity=".6" />
    </>
  ),
  firework: (
    <>
      <path d="M12 2.2v3.4m0 12.8v3.4M2.2 12h3.4m12.8 0h3.4M5.1 5.1l2.4 2.4m9 9 2.4 2.4m0-13.8-2.4 2.4m-9 9-2.4 2.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" fillOpacity=".9" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.4" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10h18M8 3v4m8-4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="7" y="13" width="3" height="3" rx=".7" fill="currentColor" fillOpacity=".7" />
      <rect x="14" y="13" width="3" height="3" rx=".7" fill="currentColor" fillOpacity=".4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 6.8V12l3.6 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 2.4v1.7m0 15.8v1.7M2.4 12h1.7m15.8 0h1.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </>
  )
}

export function TaskIcon({ index = 0, size = 22, className = '' }) {
  const { theme } = useTheme()
  const name = theme.taskIcons[index % theme.taskIcons.length]
  return (
    <svg {...base} width={size} height={size} className={className} aria-hidden="true">
      {GLYPHS[name] || GLYPHS.gift}
    </svg>
  )
}

export function CoinIcon({ size = 26, className = '' }) {
  return (
    <svg {...base} width={size} height={size} className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="6.4" stroke="var(--accent)" strokeWidth="1" strokeOpacity=".55" strokeDasharray="2 2.4" />
      <path d="M9.7 9.4c.3-1 1.2-1.7 2.4-1.7 1.3 0 2.2.7 2.2 1.7 0 1.8-4.6 1.6-4.6 4.1 0 1.1 1 1.9 2.4 1.9 1.2 0 2.1-.5 2.5-1.4" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <circle cx="12" cy="17.1" r=".9" fill="var(--accent)" />
    </svg>
  )
}

const UI = {
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none" />,
  pause: <><rect x="6.5" y="5" width="4" height="14" rx="1.3" fill="currentColor" stroke="none" /><rect x="13.5" y="5" width="4" height="14" rx="1.3" fill="currentColor" stroke="none" /></>,
  reset: <><path d="M4.5 11a7.5 7.5 0 1 1 2.2 6.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><path d="M4 5.5V11h5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></>,
  plus: <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />,
  edit: <><path d="m4 16.5 10.8-10.8a2.1 2.1 0 0 1 3 3L7 19.5l-4 1 1-4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="m13.5 7 3 3" stroke="currentColor" strokeWidth="1.7" /></>,
  trash: <><path d="M4.5 7h15M9 7V4.5h6V7m-8.5 0 1 13h11l1-13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 11v5.5m4-5.5v5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  sparkle: <><path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" fill="currentColor" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" fill="currentColor" opacity=".7" /></>,
  sound: <><path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M16.5 9a4 4 0 0 1 0 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>
}

export function UiIcon({ name, size = 18, className = '' }) {
  return (
    <svg {...base} width={size} height={size} className={className} aria-hidden="true">
      {UI[name] || null}
    </svg>
  )
}
