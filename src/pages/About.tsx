import { Briefcase, GraduationCap } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import TechCarousel from '../components/TechCarousel'
import { useApp } from '../context/AppContext'

const experience = [
  { role: { pt: 'Engenheiro de Software Pleno', en: 'Mid Software Engineer' }, company: 'EBANX', period: { pt: 'Out/2024 — Presente', en: 'Oct/2024 — Present' }, current: true },
  { role: { pt: 'Analista de Sistemas Pleno', en: 'Mid Systems Analyst' }, company: 'Fábrica do Livro', period: { pt: 'Jan/2024 — Jun/2024', en: 'Jan/2024 — Jun/2024' }, current: false },
  { role: { pt: 'Desenvolvedor Ruby on Rails', en: 'Ruby on Rails Developer' }, company: 'VMTecnologia', period: { pt: 'Set/2023 — Dez/2023', en: 'Sep/2023 — Dec/2023' }, current: false },
  { role: { pt: 'Desenvolvedor Front-end', en: 'Front-end Developer' }, company: 'Riachuelo', period: { pt: 'Jun/2021 — Dez/2022', en: 'Jun/2021 — Dec/2022' }, current: false },
]

const education = [
  { degree: { pt: 'Bacharelado em Ciência da Computação', en: 'Bachelor in Computer Science' }, school: 'Universidade Positivo', year: '2028' },
  { degree: { pt: 'Certificação Desenvolvedor Fullstack', en: 'Fullstack Developer Certification' }, school: 'Kenzie Academy', year: '2021' },
]

export default function About() {
  const { t, lang } = useApp()

  return (
    <div className="space-y-28 pt-8">
      {/* Bio */}
      <section className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="t-mono mb-4">{t.about.eyebrow}</p>
          <h1 className="t-section">{t.about.title}</h1>
        </div>
        <div className="space-y-5 text-[17px] leading-relaxed text-ink-700">
          <Reveal><p>{t.about.p1}</p></Reveal>
          <Reveal delay={80}><p>{t.about.p2}</p></Reveal>
          <Reveal delay={160}><p>{t.about.p3}</p></Reveal>
        </div>
      </section>

      {/* Experience */}
      <section>
        <SectionTitle eyebrow={t.about.experienceEyebrow}>{t.about.experienceTitle}</SectionTitle>
        <div className="card card-lg !p-0 divide-y divide-line">
          {experience.map((exp, i) => (
            <Reveal
              key={exp.company}
              delay={i * 80}
              className="flex items-start gap-5 p-7"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface-50 text-ink-500">
                <Briefcase size={17} />
              </div>
              <div className="flex flex-1 flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[17px] font-semibold tracking-tight text-ink">{exp.role[lang]}</h3>
                  <p className="mt-0.5 text-[15px] text-brand-deep">{exp.company}</p>
                </div>
                <span className="tag">
                  {exp.current && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-brand" />}
                  {exp.period[lang]}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <SectionTitle eyebrow={t.about.educationEyebrow}>{t.about.educationTitle}</SectionTitle>
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((edu, i) => (
            <Reveal key={edu.school} delay={i * 80} className="card flex gap-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-deep/30 bg-brand-tint text-brand-deep">
                <GraduationCap size={19} />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold tracking-tight text-ink">{edu.degree[lang]}</h3>
                <p className="mt-0.5 text-[14px] text-brand-deep">{edu.school}</p>
                <p className="mt-1 t-mono !text-ink-400">{edu.year}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Technologies marquee */}
      <section>
        <SectionTitle eyebrow={t.about.stackEyebrow}>{t.about.stackTitle}</SectionTitle>
        <Reveal>
          <TechCarousel />
        </Reveal>
      </section>
    </div>
  )
}
