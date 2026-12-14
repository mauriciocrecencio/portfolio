import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Reveal from '../components/Reveal'
import LocalTime from '../components/LocalTime'
import KineticName from '../components/KineticName'
import ProjectStack from '../components/ProjectStack'
import ProjectCarousel from '../components/ProjectCarousel'
import PrincipleDiff from '../components/PrincipleDiff'
import CopyEmail from '../components/CopyEmail'
import TechCarousel from '../components/TechCarousel'
import { projects } from '../data/projects'

const EMAIL = 'dev@mauriciotech.com.br'

/**
 * Hero choreography, played once per load:
 *   meta row (0ms) → name letters rise and settle (60ms…) → portrait unclips (620ms)
 *   → statement + side column (700ms / 780ms) → base rule draws (700ms).
 */
export default function Home() {
  const { t } = useApp()
  const h = t.home

  return (
    <div>
      {/* ───────────── Hero ───────────── */}
      <section className="hero">
        <div className="hero-meta enter" style={{ animationDelay: '0ms' }}>
          <span>{h.metaRole}</span>
          <span className="hidden sm:inline">
            Curitiba, BR · <LocalTime />
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="status-dot" aria-hidden="true" />
            {h.available}
          </span>
        </div>

        <KineticName lines={['Mauricio', 'Crecencio']} />

        <div className="hero-body">
          <figure className="hero-fig" aria-hidden="true">
            <img src="/mauricio.webp" alt="" />
            <figcaption>Fig. 01</figcaption>
          </figure>
          <p className="hero-statement enter" style={{ animationDelay: '700ms' }}>
            {h.title1} <span className="hero-accent">{h.titleAccent}</span> {h.title2}
          </p>
          <div className="hero-side enter" style={{ animationDelay: '780ms' }}>
            <p>{h.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                {h.viewProjects}
                <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
              </a>
              <Link to="/about" viewTransition className="btn btn-ghost">
                {h.aboutMe}
              </Link>
            </div>
          </div>
        </div>
        <span className="hero-rule" aria-hidden="true" />
      </section>

      {/* ───────────── 01 · Work ───────────── */}
      <section id="work" className="section scroll-mt-20">
        <Reveal className="section-head">
          <span className="section-num">(01)</span>
          <div>
            <p className="t-mono-muted mb-3">{h.workEyebrow}</p>
            <h2 className="t-section">{h.recent}</h2>
          </div>
          <Link to="/projects" viewTransition className="link-underline hidden sm:inline-flex">
            {h.allProjects} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
        <ProjectCarousel items={projects} />
        <div className="hidden md:block">
          <ProjectStack items={projects} />
        </div>
      </section>

      {/* ───────────── 02 · Principle ───────────── */}
      <section className="section">
        <Reveal className="section-head">
          <span className="section-num">(02)</span>
          <p className="t-mono-muted">{h.principleEyebrow}</p>
        </Reveal>
        <PrincipleDiff />
        <dl className="stats">
          {h.stats.map((s, i) => (
            <Reveal key={s.label} delay={120 + i * 70} variant="line" className="stat">
              <dt className="stat-value">{s.value}</dt>
              <dd className="stat-label">{s.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ───────────── 03 · Capabilities ───────────── */}
      <section className="section">
        <Reveal className="section-head">
          <span className="section-num">(03)</span>
          <div>
            <p className="t-mono-muted mb-3">{h.capsEyebrow}</p>
            <h2 className="t-section">{h.capsTitle}</h2>
          </div>
        </Reveal>
        <div className="caps">
          {h.caps.map((c, i) => (
            <Reveal key={c.title} delay={i * 80} variant="line" className="cap">
              <h3 className="cap-title">
                <span className="t-mono">0{i + 1}</span>
                {c.title}
              </h3>
              <ul className="cap-list">
                {c.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── 04 · Stack ───────────── */}
      <section className="section">
        <Reveal className="section-head">
          <span className="section-num">(04)</span>
          <div>
            <p className="t-mono-muted mb-3">{h.stackLabel}</p>
            <h2 className="t-section">{h.stackTitle}</h2>
          </div>
          <Link to="/stack" viewTransition className="link-underline hidden sm:inline-flex">
            Stack <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={100}>
          <TechCarousel />
        </Reveal>
      </section>

      {/* ───────────── 05 · CTA ───────────── */}
      <section className="section cta">
        <Reveal className="section-head">
          <span className="section-num">(05)</span>
          <p className="t-mono-muted">{h.ctaEyebrow}</p>
        </Reveal>
        <Reveal delay={60}>
          <Link to="/contact" viewTransition className="cta-link group">
            <span>{h.ctaTitle}</span>
            <ArrowUpRight className="cta-arrow" aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={140} className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-[17px] leading-relaxed text-ink-700">{h.ctaSub}</p>
          <CopyEmail email={EMAIL} />
        </Reveal>
      </section>
    </div>
  )
}
