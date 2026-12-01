import { useEffect, useRef } from 'react'

const BASE = { wght: 800, wdth: 100 }
const MIN = { wght: 260, wdth: 78 }
const RADIUS = 240
/** letters enter one after another; gaps shrink so the line reads as one gesture */
const letterDelay = (i: number) => Math.round(60 + 34 * i - 0.7 * i * i)

/**
 * The name, set to fill the measure. On load each letter rises and its weight
 * "settles" from thin/condensed to heavy. Afterwards, on fine pointers, letters
 * near the cursor thin out — decorative, so it eases toward the target each
 * frame (feels like weight, not latency) and the loop stops once at rest.
 */
export default function KineticName({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>('[data-l]'))
    const state = letters.map(() => ({ t: 0, target: 0, cx: 0, cy: 0 }))
    let raf = 0
    let ready = false

    const measure = () => {
      letters.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        state[i].cx = r.left + r.width / 2
        state[i].cy = r.top + r.height / 2
      })
    }

    const tick = () => {
      let moving = false
      letters.forEach((el, i) => {
        const s = state[i]
        const next = s.t + (s.target - s.t) * 0.14
        s.t = Math.abs(s.target - next) < 0.002 ? s.target : next
        if (s.t !== s.target) moving = true
        const wght = BASE.wght - (BASE.wght - MIN.wght) * s.t
        const wdth = BASE.wdth - (BASE.wdth - MIN.wdth) * s.t
        el.style.fontVariationSettings = `"wght" ${wght.toFixed(0)}, "wdth" ${wdth.toFixed(1)}`
      })
      raf = moving ? requestAnimationFrame(tick) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const onMove = (e: PointerEvent) => {
      if (!ready || e.pointerType !== 'mouse') return
      // letter centres only drift a little as widths change; re-measuring on
      // every move would force layout, so measure once per entry instead
      state.forEach(s => {
        const d = Math.hypot(e.clientX - s.cx, (e.clientY - s.cy) * 1.4)
        const k = Math.max(0, 1 - d / RADIUS)
        s.target = k * k * (3 - 2 * k) // smoothstep
      })
      kick()
    }
    const onEnter = () => { if (ready) measure() }
    const onLeave = () => {
      state.forEach(s => { s.target = 0 })
      kick()
    }

    // wait for the entrance to finish so we don't fight the CSS animation
    const lastDelay = letterDelay(letters.length - 1) + 1100
    const timer = window.setTimeout(() => { ready = true; measure() }, lastDelay)

    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, { passive: true })
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
    }
  }, [])

  let n = 0
  return (
    <h1 ref={ref} className="hero-name" aria-label={lines.join(' ')}>
      {lines.map(line => (
        <span key={line} className="hero-name-line" aria-hidden="true">
          {Array.from(line).map((ch, ci) => (
            <span key={ci} data-l style={{ animationDelay: `${letterDelay(n++)}ms` }}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}
