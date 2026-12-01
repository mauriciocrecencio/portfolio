import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

interface CardProps {
  to?: string
  href?: string
  title: string
  subtitle?: string
  description?: string
  tags?: string[]
  icon?: React.ReactNode
}

export default function Card({ to, href, title, subtitle, description, tags, icon }: CardProps) {
  const content = (
    <article className="card group flex items-start gap-5">
      {icon && (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface-50 text-brand-deep transition-colors group-hover:bg-brand-tint">
          {icon}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            {subtitle && <p className="t-mono mb-1.5">{subtitle}</p>}
            <h3 className="t-card">{title}</h3>
          </div>
          {(to || href) && (
            <ArrowUpRight
              size={18}
              className="mt-0.5 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-deep"
            />
          )}
        </div>
        {description && <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{description}</p>}
        {tags && tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  )

  if (to) return <Link to={to} viewTransition>{content}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>
  return content
}
