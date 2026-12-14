import { ArrowUpRight, Award, Briefcase, GraduationCap } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import TechCarousel from '../components/TechCarousel'
import { useApp } from '../context/AppContext'

const experience = [
  { role: { pt: 'Desenvolvedor Full Stack Sênior', en: 'Senior Full Stack Developer' }, company: 'Ademicon', url: 'https://www.ademicon.com.br', logo: '/companies/ademicon.webp', period: { pt: 'Jun/2026 — Presente', en: 'Jun/2026 — Present' }, current: true },
  { role: { pt: 'Engenheiro de Software Pleno', en: 'Mid Software Engineer' }, company: 'EBANX', url: 'https://www.ebanx.com', logo: '/companies/ebanx.webp', period: { pt: 'Out/2024 — Abr/2026', en: 'Oct/2024 — Apr/2026' }, current: false },
  { role: { pt: 'Analista de Sistemas Pleno', en: 'Mid Systems Analyst' }, company: 'Fábrica do Livro', url: 'https://www.fabricadolivro.com.br', logo: '/companies/fabrica-do-livro.webp', period: { pt: 'Jan/2024 — Jun/2024', en: 'Jan/2024 — Jun/2024' }, current: false },
  { role: { pt: 'Desenvolvedor Ruby on Rails', en: 'Ruby on Rails Developer' }, company: 'Nayax', url: 'https://www.nayax.com', logo: '/companies/nayax.webp', period: { pt: 'Set/2023 — Dez/2023', en: 'Sep/2023 — Dec/2023' }, current: false },
  { role: { pt: 'Desenvolvedor Front-end', en: 'Front-end Developer' }, company: 'Riachuelo', url: 'https://www.riachuelo.com.br', logo: '/companies/riachuelo.webp', period: { pt: 'Jun/2021 — Dez/2022', en: 'Jun/2021 — Dec/2022' }, current: false },
]

const education = [
  { degree: { pt: 'Bacharelado em Ciência da Computação', en: 'Bachelor in Computer Science' }, school: 'Universidade Positivo', year: '2028' },
  { degree: { pt: 'Certificação Desenvolvedor Fullstack', en: 'Fullstack Developer Certification' }, school: 'Kenzie Academy', year: '2021' },
]

const certificates = [
  { name: 'IBM AI Developer', issuer: 'IBM · Coursera', courses: 10, date: { pt: 'Abr/2026', en: 'Apr/2026' }, url: 'https://coursera.org/verify/professional-cert/9JP32PJT6MRB' },
  { name: 'AWS Cloud Solutions Architect', issuer: 'AWS · Coursera', courses: 4, date: { pt: 'Abr/2026', en: 'Apr/2026' }, url: 'https://coursera.org/verify/professional-cert/49RP2TS6SD0W' },
  { name: 'Google Cybersecurity', issuer: 'Google · Coursera', courses: 9, date: { pt: 'Abr/2026', en: 'Apr/2026' }, url: 'https://coursera.org/verify/professional-cert/4EXASS3I7CVD' },
]

const aiPractices = [
  {
    title: { pt: 'Domínio, orquestração e IA como camadas separadas', en: 'Domain, orchestration and AI as separate layers' },
    body: {
      pt: 'A regra de negócio fica em código determinístico e testado; a orquestração decide o fluxo, as chamadas e as novas tentativas; o modelo é uma camada própria, que dá para trocar sem mexer no resto.',
      en: 'Business rules live in deterministic, tested code; orchestration decides the flow, the calls and the retries; the model is a layer of its own that can be swapped without touching the rest.',
    },
  },
  {
    title: { pt: 'RAG', en: 'RAG' },
    body: {
      pt: 'Buscar os documentos certos e entregá-los ao modelo, para a resposta se apoiar em fontes do próprio produto e não só no que o modelo aprendeu.',
      en: 'Retrieving the right documents and handing them to the model, so answers rest on the product\'s own sources rather than only on what the model learned.',
    },
  },
  {
    title: { pt: 'Contexto', en: 'Context' },
    body: {
      pt: 'Escolher o que entra na janela de contexto — instruções, exemplos, dados — e o que fica de fora. Contexto enxuto e relevante rende mais do que prompt longo.',
      en: 'Choosing what goes into the context window — instructions, examples, data — and what stays out. Lean, relevant context beats a long prompt.',
    },
  },
  {
    title: { pt: 'Harness', en: 'Harness' },
    body: {
      pt: 'O ambiente em volta do modelo: ferramentas, permissões, hooks e memória. É ele que transforma um modelo em um agente que trabalha de forma segura e previsível.',
      en: 'The environment around the model: tools, permissions, hooks and memory. It is what turns a model into an agent that works safely and predictably.',
    },
  },
  {
    title: { pt: 'Evals', en: 'Evals' },
    body: {
      pt: 'Casos com resultado esperado para medir se uma mudança de prompt, contexto ou modelo melhorou ou piorou — antes de chegar em produção.',
      en: 'Cases with an expected outcome that measure whether a change of prompt, context or model made things better or worse — before it reaches production.',
    },
  },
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
              {exp.logo ? (
                <img src={exp.logo} alt={`Logo ${exp.company}`} width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-xl border border-line bg-white object-contain" />
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-50 text-ink-500">
                  <Briefcase size={17} />
                </div>
              )}
              <div className="flex flex-1 flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[17px] font-semibold tracking-tight text-ink">{exp.role[lang]}</h3>
                  {exp.url ? (
                    <a href={exp.url} target="_blank" rel="noreferrer" className="mt-0.5 inline-flex items-center gap-1 text-[15px] text-brand-deep hover:underline">
                      {exp.company}
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <p className="mt-0.5 text-[15px] text-brand-deep">{exp.company}</p>
                  )}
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

      {/* Certificates */}
      <section>
        <SectionTitle eyebrow={t.about.certsEyebrow}>{t.about.certsTitle}</SectionTitle>
        <div className="grid gap-5 md:grid-cols-3">
          {certificates.map((cert, i) => (
            <Reveal key={cert.url} delay={i * 80} className="card flex flex-col gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-deep/30 bg-brand-tint text-brand-deep">
                <Award size={19} />
              </div>
              <div className="flex-1">
                <h3 className="text-[16px] font-semibold tracking-tight text-ink">{cert.name}</h3>
                <p className="mt-0.5 text-[14px] text-brand-deep">{cert.issuer}</p>
                <p className="mt-1 t-mono !text-ink-400">
                  {cert.date[lang]} · {cert.courses} {t.about.certsCourses}
                </p>
              </div>
              <a
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 self-start text-[14px] font-medium text-ink underline-offset-4 hover:underline"
              >
                {t.about.certsVerify}
                <ArrowUpRight size={15} />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AI */}
      <section>
        <SectionTitle eyebrow={t.about.aiEyebrow} description={t.about.aiIntro}>
          {t.about.aiTitle}
        </SectionTitle>
        <div className="card card-lg !p-0 divide-y divide-line">
          {aiPractices.map((item, i) => (
            <Reveal key={item.title.en} delay={i * 60} className="flex items-start gap-5 p-7">
              <span className="t-mono w-7 shrink-0 pt-0.5">0{i + 1}</span>
              <div>
                <h3 className="text-[17px] font-semibold tracking-tight text-ink">{item.title[lang]}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">{item.body[lang]}</p>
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
