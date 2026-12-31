import { motion } from 'motion/react'

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const SHIELD =
  'M512 118C430 172 330 202 196 212V468C196 680 328 812 512 904C696 812 828 680 828 468V212C694 202 594 172 512 118Z'

/** The Bynox shield and lock, small. */
export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="150 70 724 880" aria-hidden="true">
      <path d={SHIELD} fill="none" stroke="currentColor" strokeWidth="64" strokeLinejoin="round" />
      <path d="M428 446V372A84 84 0 0 1 596 372V446" {...line} strokeWidth="60" />
      <rect x="336" y="430" width="352" height="272" rx="60" fill="currentColor" />
    </svg>
  )
}

/** The large shield behind the hero record. It draws itself once on load. */
export function ShieldOutline() {
  return (
    <svg className="shield-outline" viewBox="150 70 724 880" aria-hidden="true">
      <path d={SHIELD} fill="var(--hero-raised)" fillOpacity="0.45" />
      <motion.path
        d={SHIELD}
        fill="none"
        stroke="var(--hero-accent)"
        strokeWidth="10"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
    </svg>
  )
}

/** A padlock whose shackle lifts when `open`. The right leg is longer, so it stays in the body. */
export function Padlock({ open }) {
  return (
    <svg viewBox="0 0 48 48" width="28" height="28" aria-hidden="true">
      <motion.path
        d="M15 21V16a9 9 0 0 1 18 0V28"
        {...line}
        strokeWidth="4"
        initial={false}
        animate={{ y: open ? -7 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
      <rect x="9" y="22" width="30" height="21" rx="6" fill="currentColor" />
    </svg>
  )
}

export function MenuIcon({ open }) {
  const transition = { duration: 0.2, ease: 'easeOut' }
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <motion.path d="M4 8H20" {...line} initial={false} animate={{ y: open ? 4 : 0, rotate: open ? 45 : 0 }} transition={transition} />
      <motion.path d="M4 16H20" {...line} initial={false} animate={{ y: open ? -4 : 0, rotate: open ? -45 : 0 }} transition={transition} />
    </svg>
  )
}

export function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle cx="12" cy="12" r="4" {...line} />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" {...line} />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" {...line} />
    </svg>
  )
}

/** A tick that draws itself when a parent reaches its "shown" variant. */
export function DrawnCheck() {
  return (
    <svg className="mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <motion.path
        d="M5 12.5l4.5 4.5L19 7.5"
        {...line}
        strokeWidth="2.5"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </svg>
  )
}

export function Check() {
  return (
    <svg className="mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" {...line} strokeWidth="2.5" />
    </svg>
  )
}

export function Cross() {
  return (
    <svg className="mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M7 7l10 10M17 7L7 17" {...line} strokeWidth="2.5" />
    </svg>
  )
}

export function Pending() {
  return (
    <svg className="mark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle cx="12" cy="12" r="7" {...line} strokeDasharray="3 4" />
    </svg>
  )
}
