import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { theme, lang, toggleTheme, toggleLang, t } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      // small dead zone so trackpad jitter doesn't flicker the bar
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240)
        last = y
      }
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/about', label: t.nav.about },
    { to: '/projects', label: t.nav.projects },
    { to: '/stack', label: t.nav.stack },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <header
      className="site-header"
      data-scrolled={scrolled}
      data-hidden={hidden}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-[var(--gutter)] py-4">
        <Link to="/" viewTransition className="flex items-center gap-2.5" aria-label="Mauricio Crecencio — Home">
          <span className="logo-mark">
            MC
          </span>
          <span className="hidden text-[15px] font-medium tracking-tight text-ink sm:inline">
            Mauricio Crecencio
          </span>
        </Link>

        <nav className="hidden items-center md:flex" aria-label="Main">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} viewTransition className="nav-link">
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="lang-toggle"
            aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
          >
            {lang === 'pt' ? 'PT' : 'EN'}
          </button>
          <button
            type="button"
            onClick={e => toggleTheme(e)}
            className="btn-icon"
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link to="/contact" viewTransition className="btn btn-primary !py-2 !px-4 !text-[14px] hidden sm:inline-flex">
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  )
}
