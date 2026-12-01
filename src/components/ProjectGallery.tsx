import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Pause } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useApp } from '../context/AppContext'
import type { ProjectShot } from '../data/projects'

const INTERVAL = 3000

/**
 * Screenshot viewer that advances on its own.
 * - The timer IS the progress bar on the active thumbnail: when its CSS
 *   animation ends we advance. Pausing just pauses that animation, so the
 *   bar and the slide can never drift apart.
 * - Holds on hover or keyboard focus (and when scrolled out of view). A hold
 *   is announced loudly: a centre pause flash, a brand ring and a chip.
 *   Reduced motion → no autoplay.
 * - Slides are direction-aware: next enters from the right, previous from the left.
 * - Arrow keys when focused; a flick on touch (distance OR velocity).
 */
export default function ProjectGallery({ shots, aspect }: { shots: ProjectShot[]; aspect?: string }) {
  const { lang, t } = useApp()
  const reduce = useReducedMotion()
  const n = shots.length
  const [{ active, prev, dir }, setNav] = useState({ active: 0, prev: -1, dir: 1 })
  const [cycle, setCycle] = useState(0)
  const [holds, setHolds] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const rootRef = useRef<HTMLElement>(null)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; t: number } | null>(null)

  const autoplay = n > 1 && !reduce
  // pointer or keyboard focus on the gallery holds the slideshow
  const held = autoplay && (hovered || focused)
  const running = autoplay && !held && inView

  // each new hold replays the centre pause flash
  useEffect(() => { if (held) setHolds(h => h + 1) }, [held])

  const go = (i: number, d: number) => {
    const next = ((i % n) + n) % n
    setNav(s => (next === s.active ? s : { active: next, prev: s.active, dir: d }))
    setCycle(c => c + 1) // restart the timer after any change
  }

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // keep the active thumbnail visible without scrolling the page
  useEffect(() => {
    const row = thumbsRef.current
    const thumb = row?.children[active] as HTMLElement | undefined
    if (!row || !thumb) return
    const left = thumb.offsetLeft - row.offsetLeft
    if (left < row.scrollLeft || left + thumb.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: left - 8, behavior: reduce ? 'auto' : 'smooth' })
    }
  }, [active, reduce])

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' || drag.current) return // ignore extra fingers
    drag.current = { x: e.clientX, t: performance.now() }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const dx = e.clientX - d.x
    const v = Math.abs(dx) / (performance.now() - d.t)
    if (Math.abs(dx) > 60 || (Math.abs(dx) > 12 && v > 0.11)) {
      const step = dx < 0 ? 1 : -1
      go(active + step, step)
    }
  }

  if (n === 0) return null
  const shot = shots[Math.min(active, n - 1)] // the list can shrink under us (hot reload)

  const pos = (i: number) => {
    if (i === active) return 'active'
    if (i === prev) return dir > 0 ? 'before' : 'after' // leaves the way it's pushed
    return dir > 0 ? 'after' : 'before' // waits on the side it will enter from
  }

  return (
    <section
      ref={rootRef}
      className="gallery"
      data-running={running}
      data-held={held}
      aria-roledescription="carousel"
      aria-label={t.projects.screens}
      tabIndex={0}
      style={{ '--interval': `${INTERVAL}ms`, ...(aspect && { '--stage-aspect': aspect }) } as CSSProperties}
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onFocus={e => { if (e.target.matches(':focus-visible')) setFocused(true) }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false) }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1, 1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1, -1) }
      }}
    >
      {n > 1 && (
        <button type="button" className="gallery-btn gallery-prev" onClick={() => go(active - 1, -1)} aria-label={t.projects.prev}>
          <ArrowLeft size={16} aria-hidden="true" />
        </button>
      )}

      <div
        className="gallery-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null }}
      >
        {shots.map((s, i) => (
          <figure key={s.src} className="gallery-shot" data-kind={s.kind} data-pos={pos(i)} aria-hidden={i !== active}>
            <img
              src={s.src}
              alt={s.alt[lang]}
              loading={i < 2 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
            />
          </figure>
        ))}
        {autoplay && (
          <>
            {held && (
              <span key={holds} className="gallery-flash" aria-hidden="true">
                <Pause size={30} fill="currentColor" strokeWidth={0} />
              </span>
            )}
            <span className="gallery-paused" data-show={held} aria-hidden="true">
              <Pause size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              {t.projects.paused}
            </span>
          </>
        )}
      </div>

      {n > 1 && (
        <button type="button" className="gallery-btn gallery-next" onClick={() => go(active + 1, 1)} aria-label={t.projects.next}>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}

      <div className="gallery-meta">
        <span className="t-mono">{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <p className="gallery-caption" aria-live={running ? 'off' : 'polite'}>{shot.caption[lang]}</p>
      </div>

      {n > 1 && (
        <div ref={thumbsRef} className="gallery-thumbs">
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className="gallery-thumb"
              data-kind={s.kind}
              aria-current={i === active}
              aria-label={s.caption[lang]}
              onClick={() => go(i, i >= active ? 1 : -1)}
            >
              <img src={s.src} alt="" loading="lazy" decoding="async" />
              {autoplay && i === active && (
                <span
                  key={cycle}
                  className="gallery-progress"
                  aria-hidden="true"
                  onAnimationEnd={() => go(active + 1, 1)}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
