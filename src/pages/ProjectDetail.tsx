import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProjectCover from '../components/ProjectCover'
import ProjectGallery from '../components/ProjectGallery'
import { projectBySlug } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, lang } = useApp()
  const project = projectBySlug(slug)

  if (!project) {
    return (
      <div className="space-y-5 pt-16">
        <p className="text-ink-700">404</p>
        <Link to="/projects" viewTransition className="link-underline">
          <ArrowLeft size={14} aria-hidden="true" /> {t.projects.back}
        </Link>
      </div>
    )
  }

  const shots = project.gallery ?? []
  const highlights = project.highlights?.[lang] ?? []
  const engineering = project.engineering?.[lang] ?? []

  return (
    <div className="space-y-14 pt-10">
      <Link to="/projects" viewTransition className="link-underline">
        <ArrowLeft size={14} aria-hidden="true" />
        {t.projects.back}
      </Link>

      <header className="animate-fade-up grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          {project.year && <p className="project-year">{project.year}</p>}
          <h1 className="t-display !text-[clamp(48px,8vw,120px)] !leading-[0.92]">{project.title}</h1>
        </div>
        <div className="max-w-xl">
          <p className="text-[18px] leading-relaxed text-ink-700">{project.description[lang]}</p>
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">
              {t.projects.visit}
              <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="animate-fade-up" style={{ animationDelay: '80ms' }}>
        {shots.length > 0 ? (
          <ProjectGallery shots={shots} aspect={project.galleryAspect} />
        ) : (
          <ProjectCover project={project} className="aspect-[16/9] w-full rounded-3xl" />
        )}
      </div>

      {highlights.length > 0 && (
        <section className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="t-mono mb-2">{t.projects.highlights}</p>
          </div>
          <ul className="highlights">
            {highlights.map(h => <li key={h}>{h}</li>)}
          </ul>
        </section>
      )}

      {engineering.length > 0 && (
        <section className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="t-mono mb-2">{t.projects.engineering}</p>
          </div>
          <ul className="highlights">
            {engineering.map(h => <li key={h}>{h}</li>)}
          </ul>
        </section>
      )}

      <section className="grid gap-8 border-t border-line pt-10 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="t-mono mb-2">{t.projects.techStack}</p>
          <h2 className="text-[22px] font-semibold tracking-tight text-ink">{t.projects.builtWith}</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="tag !text-[13px] !py-1.5 !px-3.5">{tag}</span>
          ))}
        </div>
      </section>

      <div className="border-t border-line pt-10">
        <Link to="/contact" viewTransition className="link-underline !text-[17px]">
          {t.projects.cta}
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
