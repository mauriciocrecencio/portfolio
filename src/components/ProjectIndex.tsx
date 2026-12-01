import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import ProjectCover from './ProjectCover'
import Reveal from './Reveal'
import { useApp } from '../context/AppContext'
import type { Project } from '../data/projects'

const PREVIEW_W = 360
const PREVIEW_H = 225

/**
 * Editorial project list. On fine pointers a floating preview follows the
 * cursor on a spring (decorative, so the lag reads as weight, not latency).
 * The covers sit in a vertical strip that slides to the hovered row, so
 * moving between rows feels like one object travelling, not a swap.
 */
export default function ProjectIndex({ items }: { items: Project[] }) {
  const { lang } = useApp()
  const listRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const reduce = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 260, damping: 30, mass: 0.6 }
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const rect = listRef.current?.getBoundingClientRect()
    if (!rect) return
    x.set(e.clientX - rect.left - PREVIEW_W / 2)
    y.set(e.clientY - rect.top - PREVIEW_H / 2)
  }

  return (
    <div
      ref={listRef}
      className="project-index relative"
      onPointerMove={onMove}
      onPointerLeave={() => setActive(null)}
    >
      {items.map((p, i) => (
        <Reveal key={p.slug} delay={i * 70} variant="line">
          <Link
            to={`/projects/${p.slug}`}
            viewTransition
            className="project-row group"
            onPointerEnter={e => {
              if (e.pointerType !== 'mouse') return
              // first hover: place the preview under the cursor without sliding in from (0,0)
              if (active === null) {
                const rect = listRef.current?.getBoundingClientRect()
                if (rect) {
                  sx.jump(e.clientX - rect.left - PREVIEW_W / 2)
                  sy.jump(e.clientY - rect.top - PREVIEW_H / 2)
                }
              }
              setActive(i)
            }}
          >
            <ProjectCover project={p} className="project-row-cover" />
            <span className="project-row-index t-mono-muted">{p.index}</span>
            <span className="project-row-title">{p.title}</span>
            <span className="project-row-summary">{p.summary[lang]}</span>
            <span className="project-row-tags t-mono-muted">
              {p.tags.slice(0, 3).join(' · ')}
            </span>
            <ArrowUpRight size={20} className="project-row-arrow" aria-hidden="true" />
          </Link>
        </Reveal>
      ))}

      {!reduce && (
        <motion.div
          className="project-preview"
          style={{ x: sx, y: sy, width: PREVIEW_W, height: PREVIEW_H }}
          initial={false}
          animate={{
            opacity: active === null ? 0 : 1,
            scale: active === null ? 0.92 : 1,
          }}
          transition={{ duration: active === null ? 0.18 : 0.28, ease: [0.23, 1, 0.32, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="project-preview-strip"
            initial={false}
            animate={{ y: -(active ?? 0) * PREVIEW_H }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0 }}
          >
            {items.map(p => (
              <ProjectCover key={p.slug} project={p} className="h-full w-full shrink-0" />
            ))}
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
