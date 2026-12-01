import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import ProjectCover from './ProjectCover'
import { useApp } from '../context/AppContext'
import type { Project } from '../data/projects'

/**
 * Projects as a stack of pinned sheets. Each sheet sticks a little lower than
 * the previous one (so their edges read like tabs) and, as the stack scrolls
 * past, the sheets underneath recede — scale only, so it stays on the compositor.
 */
export default function ProjectStack({ items }: { items: Project[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <div ref={ref} className="pstack">
      {items.map((p, i) => (
        <Sheet key={p.slug} project={p} i={i} n={items.length} progress={scrollYProgress} />
      ))}
    </div>
  )
}

function Sheet({ project: p, i, n, progress }: { project: Project; i: number; n: number; progress: MotionValue<number> }) {
  const { lang, t } = useApp()
  const reduce = useReducedMotion()
  const end = 1 - (n - 1 - i) * 0.045
  const scale = useTransform(progress, [i / n, 1], [1, reduce ? 1 : end])

  return (
    <div className="pstack-slot" style={{ '--i': i } as CSSProperties}>
      <motion.div style={{ scale }} className="h-full">
        <Link to={`/projects/${p.slug}`} viewTransition className="pstack-card">
          <div className="pstack-info">
            <div className="pstack-top">
              <span className="t-mono">{p.index} / {String(n).padStart(2, '0')}</span>
              <span className="t-mono-muted">{p.role}</span>
            </div>
            <h3 className="pstack-title">{p.title}</h3>
            <p className="pstack-summary">{p.summary[lang]}</p>
            <div className="pstack-tags">
              {p.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}
            </div>
            <span className="pstack-cta">
              {t.home.caseLink} <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
          <ProjectCover project={p} className="pstack-cover" />
        </Link>
      </motion.div>
    </div>
  )
}
