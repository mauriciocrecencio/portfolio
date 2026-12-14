import { useSyncExternalStore, type CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import FlexCarousel, { type FlexCarouselItem } from './FlexCarousel'
import { useApp } from '../context/AppContext'
import type { Project } from '../data/projects'

const MOBILE = '(max-width: 767px)'

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/**
 * Home projects on phones: a WebGL carousel (React Bits' FlexCarousel) of each
 * project's first screenshot. Tapping the centred card opens the case.
 * Renders nothing on wider screens, so the WebGL context only exists on mobile.
 */
export default function ProjectCarousel({ items }: { items: Project[] }) {
  const isMobile = useMedia(MOBILE)
  const navigate = useNavigate()
  const { lang } = useApp()
  if (!isMobile) return null

  const withShot = items.flatMap((p) => (p.gallery?.[0] ? [{ project: p, shot: p.gallery[0] }] : []))
  const slides: FlexCarouselItem[] = withShot.map(({ project: p, shot }) => ({
    src: shot.src,
    alt: shot.alt[lang],
    title: p.title,
    subtitle: p.role,
  }))

  return (
    <div className="h-[540px] text-ink">
      <FlexCarousel
        items={slides}
        preset="liquid"
        fit="portrait"
        cardHeight={0.5}
        focusOnClick={false}
        // the liquid lens stretches cards below their box: push the caption clear of it
        style={{ '--flex-carousel-lift': 1.4 } as CSSProperties}
        ariaLabel={lang === 'pt' ? 'Projetos' : 'Projects'}
        onSelect={(i) => navigate(`/projects/${withShot[i].project.slug}`, { viewTransition: true })}
      />
    </div>
  )
}
