import { useEffect } from 'react'
import { Link, Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import LocalTime from './LocalTime'
import { useApp } from '../context/AppContext'

const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/mauricio-crecencio/' },
  { label: 'GitHub', href: 'https://github.com/mauriciocrecencio' },
  { label: 'WhatsApp', href: 'https://wa.me/5541987979449' },
  { label: 'Email', href: 'mailto:dev@mauriciotech.com.br' },
]

export default function Layout() {
  const { t } = useApp()

  // track cursor position inside .card elements for the spotlight glow (inner pages)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: MouseEvent) => {
      const card = (e.target as Element | null)?.closest?.('.card')
      if (!(card instanceof HTMLElement)) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    document.addEventListener('mousemove', move)
    return () => document.removeEventListener('mousemove', move)
  }, [])

  // G toggles the blueprint grid. Keyboard action → instant, no animation.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'g' || e.metaKey || e.ctrlKey || e.altKey) return
      const el = e.target as HTMLElement | null
      if (el?.closest('input, textarea, select, [contenteditable="true"]')) return
      const root = document.documentElement
      root.dataset.grid = root.dataset.grid === 'on' ? 'off' : 'on'
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const nav = [
    { to: '/', label: 'Home' },
    { to: '/about', label: t.nav.about },
    { to: '/projects', label: t.nav.projects },
    { to: '/stack', label: t.nav.stack },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="grid-overlay" aria-hidden="true">
        <div className="grid-overlay-inner">
          {Array.from({ length: 12 }, (_, i) => <span key={i}>{String(i + 1).padStart(2, '0')}</span>)}
        </div>
      </div>
      <Navbar />
      <main className="mx-auto w-full max-w-[1320px] px-[var(--gutter)] pb-32">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-[var(--gutter)] pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[24px] font-bold [font-stretch:115%] tracking-[-0.035em] text-ink">Mauricio Crecencio</p>
            <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink-500">{t.footer.rights}</p>
          </div>
          <div>
            <p className="t-mono-muted footer-col-title">Index</p>
            <ul>
              {nav.map(l => (
                <li key={l.to}>
                  <Link to={l.to} viewTransition className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-mono-muted footer-col-title">Social</p>
            <ul>
              {socials.map(s => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="footer-link">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-mono-muted footer-col-title">{t.footer.location}</p>
            <p className="footer-link"><LocalTime /></p>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 border-t border-line px-[var(--gutter)] py-6">
          <span className="t-mono-muted">© {new Date().getFullYear()} Mauricio Crecencio</span>
          <span className="t-mono-muted grid-hint hidden md:inline-flex items-center"><kbd>G</kbd>{t.home.gridHint}</span>
          <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0 }) }} className="t-mono-muted footer-link !text-[11.5px]">
            ↑ Top
          </a>
        </div>
      </footer>
    </div>
  )
}
