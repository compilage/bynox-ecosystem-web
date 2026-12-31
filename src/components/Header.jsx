import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { NAV, PLAY_URL } from '../lib/links.js'
import { BrandMark, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx'

const currentTheme = () =>
  document.documentElement.dataset.theme ??
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme)

  // Follow the system until the visitor chooses a theme.
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const update = () => setTheme(currentTheme())
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const next = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked. The choice still applies to this visit.
    }
    setTheme(next)
  }

  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={`Use ${next} theme`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -40 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 40 }}
          transition={{ duration: 0.12 }}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)
  const menuButton = useRef(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    // The menu button is hidden on wide screens, so the menu must not stay open there.
    const wide = matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKeyDown)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      wide.removeEventListener('change', onWide)
    }
  }, [menuOpen])

  return (
    <header className="site-header" data-solid={scrolled || menuOpen}>
      <div className="shell header-row">
        <a className="brand" href="#top">
          <BrandMark />
          Bynox
        </a>
        <nav className="header-nav" aria-label="Main">
          {NAV.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a className="button button-small header-cta" href={PLAY_URL}>
            Google Play
          </a>
          <button
            ref={menuButton}
            type="button"
            className="icon-button menu-button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {[...NAV, { href: PLAY_URL, label: 'Get it on Google Play' }].map(({ href, label }) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
