import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'

/**
 * Cover art for a project: its first desktop screenshot, else its phone screens,
 * else a typographic poster built from its hue + motif.
 * Colors live in CSS (.cover*) so both themes stay in sync.
 */
export default function ProjectCover({ project, className = '' }: { project: Project; className?: string }) {
  const shot = project.gallery?.find(s => s.kind === 'desktop')
  if (shot) {
    return (
      <div className={`cover-shot ${className}`.trim()} aria-hidden="true">
        <img src={shot.src} alt="" loading="lazy" decoding="async" draggable={false} />
      </div>
    )
  }
  // app-only projects: their phone screens, fanned out on the project's colour
  const phones = project.gallery?.filter(s => s.kind === 'mobile').slice(0, 3) ?? []
  if (phones.length) {
    return (
      <div
        className={`cover cover-phones ${className}`.trim()}
        style={{ '--h': project.hue } as CSSProperties}
        aria-hidden="true"
      >
        <div className="cover-phones-row">
          {phones.map(s => (
            <img key={s.src} src={s.src} alt="" loading="lazy" decoding="async" draggable={false} />
          ))}
        </div>
      </div>
    )
  }
  return (
    <div
      className={`cover ${className}`.trim()}
      style={{ '--h': project.hue } as CSSProperties}
      aria-hidden="true"
    >
      <svg className="cover-motif" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
        {project.motif === 'molecule' && <Molecule />}
        {project.motif === 'waves' && <Waves />}
        {project.motif === 'brackets' && <Brackets />}
      </svg>
      <div className="cover-meta">
        <span>{project.index}</span>
        <span>{project.tags.slice(0, 2).join(' / ')}</span>
      </div>
      <p className="cover-title">{project.title}</p>
    </div>
  )
}

function Molecule() {
  // a hexagonal ring with two branches — reads as "chemistry" without clip art
  const r = 46
  const cx = 290
  const cy = 104
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const
  })
  const ring = pts.map(p => p.join(',')).join(' ')
  return (
    <g fill="none" strokeWidth="1.5" className="cover-stroke">
      <polygon points={ring} />
      <polygon points={pts.map(([x, y]) => `${cx + (x - cx) * 0.72},${cy + (y - cy) * 0.72}`).join(' ')} opacity="0.4" />
      <line x1={pts[1][0]} y1={pts[1][1]} x2={pts[1][0] + 52} y2={pts[1][1] - 30} />
      <line x1={pts[4][0]} y1={pts[4][1]} x2={pts[4][0] - 52} y2={pts[4][1] + 30} />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" className="cover-fill" />)}
      <circle cx={pts[1][0] + 52} cy={pts[1][1] - 30} r="7" className="cover-fill" />
      <circle cx={pts[4][0] - 52} cy={pts[4][1] + 30} r="7" className="cover-fill" />
    </g>
  )
}

function Waves() {
  return (
    <g fill="none" strokeWidth="1.5" className="cover-stroke">
      {Array.from({ length: 9 }, (_, i) => {
        const y = 40 + i * 18
        const amp = 10 + i * 1.5
        return (
          <path
            key={i}
            opacity={1 - i * 0.08}
            d={`M 150 ${y} C 200 ${y - amp}, 240 ${y + amp}, 290 ${y} S 380 ${y - amp}, 430 ${y}`}
          />
        )
      })}
    </g>
  )
}

function Brackets() {
  return (
    <g className="cover-stroke" fill="none" strokeWidth="1.5">
      <path d="M 250 50 Q 225 50 225 75 L 225 105 Q 225 125 205 125 Q 225 125 225 145 L 225 175 Q 225 200 250 200" />
      <path d="M 340 50 Q 365 50 365 75 L 365 105 Q 365 125 385 125 Q 365 125 365 145 L 365 175 Q 365 200 340 200" />
      <line x1="262" y1="100" x2="328" y2="100" opacity="0.5" />
      <line x1="262" y1="125" x2="312" y2="125" opacity="0.5" />
      <line x1="262" y1="150" x2="320" y2="150" opacity="0.5" />
    </g>
  )
}
