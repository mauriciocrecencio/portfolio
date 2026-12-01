import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { dictionary, type Lang, type Dict } from '../i18n'

type Theme = 'light' | 'dark'

interface AppContextValue {
  theme: Theme
  lang: Lang
  toggleTheme: (origin?: { clientX: number; clientY: number }) => void
  toggleLang: () => void
  t: Dict
}

const AppContext = createContext<AppContextValue | null>(null)

const THEME_KEY = 'mc:theme'
const LANG_KEY = 'mc:lang'

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    return (localStorage.getItem(THEME_KEY) as Theme) || 'dark'
  })
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'pt'
    return (localStorage.getItem(LANG_KEY) as Lang) || 'pt'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem(LANG_KEY, lang)
  }, [lang])

  const toggleTheme = (origin?: { clientX: number; clientY: number }) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      setTheme(next)
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduceMotion) {
      apply()
      return
    }

    // circular reveal expanding from the toggle button
    const x = origin?.clientX ?? window.innerWidth
    const y = origin?.clientY ?? 0
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    document.documentElement.classList.add('theme-vt')
    const transition = document.startViewTransition(() => flushSync(apply))
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      )
    })
    transition.finished.finally(() => {
      document.documentElement.classList.remove('theme-vt')
    })
  }

  const value = useMemo<AppContextValue>(() => ({
    theme,
    lang,
    toggleTheme,
    toggleLang: () => setLang(l => (l === 'pt' ? 'en' : 'pt')),
    t: dictionary[lang],
  }), [theme, lang])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
