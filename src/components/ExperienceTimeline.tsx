import { ArrowUpRight, Briefcase } from 'lucide-react'
import Reveal from './Reveal'
import { useApp } from '../context/AppContext'

type Lang = 'pt' | 'en'
type Text = Record<Lang, string>

interface Experience {
  role: Text
  company: string
  url?: string
  logo?: string
  /** Extra classes to crop or zoom a logo that ships with padding or text */
  logoClass?: string
  /** YYYY-MM */
  start: string
  /** YYYY-MM; omit for the current role */
  end?: string
  kind: Text
  place: Text
  summary: Text
  stack: string[]
}

const FULL_TIME: Text = { pt: 'Tempo integral', en: 'Full-time' }

// Newest first, ordered by start date.
const experience: Experience[] = [
  {
    role: { pt: 'Engenheiro de Software Sênior', en: 'Senior Software Engineer' },
    company: 'Ademicon',
    url: 'https://www.ademicon.com.br',
    logo: '/companies/ademicon.webp',
    start: '2026-06',
    kind: FULL_TIME,
    place: { pt: 'Curitiba · Remoto', en: 'Curitiba · Remote' },
    summary: {
      pt: 'Central de atendimento com mensageria e telefonia via Twilio (WhatsApp) e SendGrid, um servidor MCP para o time de produto operar a central por IA e rotas críticas de 2,3s para 180ms no p95.',
      en: 'Customer-service hub with messaging and telephony over Twilio (WhatsApp) and SendGrid, an MCP server that lets the product team run it through AI assistants, and critical routes cut from 2.3s to 180ms at p95.',
    },
    stack: ['Twilio', 'SendGrid', 'MCP', 'Datadog', 'AI agents'],
  },
  {
    role: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
    company: 'EBANX',
    url: 'https://www.ebanx.com',
    logo: '/companies/ebanx.webp',
    start: '2024-10',
    end: '2026-03',
    kind: FULL_TIME,
    place: { pt: 'Curitiba · Híbrido', en: 'Curitiba · Hybrid' },
    summary: {
      pt: 'Checkouts em React/TypeScript e APIs em PHP para grandes merchants internacionais. Modernizei um checkout legado e migrei o reCAPTCHA v2 para v3, bloqueando 7x mais requisições maliciosas.',
      en: 'React/TypeScript checkouts and PHP APIs for large international merchants. Modernized a legacy checkout and moved reCAPTCHA v2 to v3, blocking 7x more malicious requests.',
    },
    stack: ['React', 'TypeScript', 'PHP', 'Node.js', 'Kibana'],
  },
  {
    role: { pt: 'Desenvolvedor Back-end', en: 'Back-end Developer' },
    company: 'Halogenn Química',
    url: 'https://halogenn.com.br',
    logo: '/companies/halogenn.png',
    start: '2024-01',
    end: '2024-04',
    kind: { pt: 'Freelance', en: 'Freelance' },
    place: { pt: 'Remoto', en: 'Remote' },
    summary: {
      pt: 'Catálogo de produtos com variações e imagens, autenticação JWT, modelagem em MongoDB e busca fuzzy por nome e código.',
      en: 'Product catalog with variants and images, JWT authentication, MongoDB modeling and fuzzy search by name and code.',
    },
    stack: ['MongoDB', 'JWT', 'React'],
  },
  {
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    company: 'Aquatechy',
    logo: '/companies/aquatechy.png',
    logoClass: 'object-cover scale-[1.12]',
    start: '2023-08',
    end: '2024-07',
    kind: { pt: 'Autônomo', en: 'Contractor' },
    place: { pt: 'Orlando, EUA · Remoto', en: 'Orlando, USA · Remote' },
    summary: {
      pt: 'Dashboard para técnicos de piscina nos EUA: clientes, serviços, lucros e rotas no Google Maps, com paradas reordenadas em tempo real e trajeto otimizado.',
      en: 'Dashboard for pool technicians in the US: clients, services, profits and routes on Google Maps, with stops reordered in real time and optimized paths.',
    },
    stack: ['Next.js', 'TypeScript', 'React Query', 'Zod', 'Google Maps'],
  },
  {
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    company: 'Riachuelo',
    url: 'https://www.riachuelo.com.br',
    logo: '/companies/riachuelo.webp',
    start: '2021-06',
    end: '2022-12',
    kind: FULL_TIME,
    place: { pt: 'São Paulo · Remoto', en: 'São Paulo · Remote' },
    summary: {
      pt: 'Sacola, pagamento e confirmação do checkout do e-commerce, com Pix por QR Code dinâmico atualizado via WebSockets e a integração do Cartão Riachuelo.',
      en: 'Bag, payment and confirmation steps of the e-commerce checkout, with dynamic-QR Pix updated over WebSockets and the Riachuelo card integration.',
    },
    stack: ['Next.js', 'TypeScript', 'Redux-Saga', 'Material UI', 'WebSockets'],
  },
  {
    role: { pt: 'Desenvolvedor React Native', en: 'React Native Developer' },
    company: 'BNE',
    url: 'https://www.bne.com.br',
    logo: '/companies/bne.svg',
    start: '2021-03',
    end: '2021-05',
    kind: FULL_TIME,
    place: { pt: 'Curitiba', en: 'Curitiba' },
    summary: {
      pt: 'Formulários de colaboradores e captura, edição e processamento de fotos nativos em um app corporativo.',
      en: 'Employee forms and native photo capture, editing and processing in a corporate app.',
    },
    stack: ['React Native', 'iOS', 'Android'],
  },
  {
    role: { pt: 'Estagiário de Desenvolvimento', en: 'Software Development Intern' },
    company: 'Esparta Tecnologia',
    logo: '/companies/esparta.webp',
    logoClass: 'origin-[50%_38%] scale-[1.3]',
    start: '2020-08',
    end: '2020-11',
    kind: { pt: 'Estágio', en: 'Internship' },
    place: { pt: 'Curitiba', en: 'Curitiba' },
    summary: {
      pt: 'Front-end de um sistema de transporte corporativo, com rotas, paradas e trajetos interativos em mapas Leaflet.',
      en: 'Front-end for a corporate transport system, with routes, stops and interactive paths on Leaflet maps.',
    },
    stack: ['React', 'Leaflet.js'],
  },
  {
    role: { pt: 'Monitor de Programação', en: 'Programming Teaching Assistant' },
    company: 'Kenzie Academy Brasil',
    logo: '/companies/kenzie.jpg',
    start: '2020-04',
    end: '2020-08',
    kind: FULL_TIME,
    place: { pt: 'Curitiba', en: 'Curitiba' },
    summary: {
      pt: 'Suporte em aulas, correção de projetos e mentoria individual para alunos da formação em programação.',
      en: 'Class support, project reviews and one-on-one mentoring for students of the programming course.',
    },
    stack: ['React', 'Next.js'],
  },
]

const MONTHS: Record<Lang, string[]> = {
  pt: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

function parse(ym: string) {
  const [y, m] = ym.split('-').map(Number)
  return { y, m }
}

function nowYm() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

function formatMonth(ym: string, lang: Lang) {
  const { y, m } = parse(ym)
  return `${MONTHS[lang][m - 1]}/${y}`
}

/** Months between start and end, counting both ends, as LinkedIn does. */
function monthsBetween(start: string, end: string) {
  const a = parse(start)
  const b = parse(end)
  return (b.y - a.y) * 12 + (b.m - a.m) + 1
}

function formatDuration(months: number, lang: Lang) {
  const y = Math.floor(months / 12)
  const m = months % 12
  const parts: string[] = []
  if (lang === 'pt') {
    if (y) parts.push(`${y} ${y === 1 ? 'ano' : 'anos'}`)
    if (m) parts.push(`${m} ${m === 1 ? 'mês' : 'meses'}`)
    return parts.join(' e ')
  }
  if (y) parts.push(`${y} ${y === 1 ? 'yr' : 'yrs'}`)
  if (m) parts.push(`${m} ${m === 1 ? 'mo' : 'mos'}`)
  return parts.join(' ')
}

export default function ExperienceTimeline() {
  const { t, lang } = useApp()
  const today = nowYm()
  const firstYear = parse(experience[experience.length - 1].start).y
  const years = parse(today).y - firstYear

  return (
    <div>
      {/* Span headline: 2020 → TODAY */}
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-line pb-8">
        <p className="t-display uppercase !leading-[0.9]" aria-label={`${firstYear} – ${t.about.timelineNow}`}>
          <span>{firstYear}</span>
          <span className="mx-[0.18em] text-brand" aria-hidden>→</span>
          <span>{t.about.timelineNow}</span>
        </p>
        <p className="t-mono-muted pb-2">
          {years}+ {lang === 'pt' ? 'anos' : 'years'} · {experience.length} {lang === 'pt' ? 'experiências' : 'roles'}
        </p>
      </Reveal>

      <ol className="relative">
        {/* Rail */}
        <span
          aria-hidden
          className="absolute bottom-3 left-[11px] top-3 w-px bg-gradient-to-b from-brand via-line-strong to-line md:left-[163px]"
        />

        {/* Today marker */}
        <li className="relative grid grid-cols-[24px_1fr] gap-x-5 pb-8 md:grid-cols-[132px_24px_1fr]">
          <span className="hidden md:block" />
          <span className="relative mt-1 flex h-[22px] w-[22px] items-center justify-center">
            <span className="absolute h-full w-full rounded-full bg-brand/30 motion-safe:animate-ping" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-brand" />
          </span>
          <p className="t-mono pt-1.5">{t.about.timelineNow}</p>
        </li>

        {experience.map((exp, i) => {
          const year = parse(exp.start).y
          const showYear = i === 0 || parse(experience[i - 1].start).y !== year
          const end = exp.end ?? today
          const current = !exp.end
          return (
            <li
              key={`${exp.company}-${exp.start}`}
              className="relative grid grid-cols-[24px_1fr] gap-x-5 pb-6 md:grid-cols-[132px_24px_1fr]"
            >
              {/* Year (desktop) */}
              <div className="hidden text-right md:block">
                {showYear && (
                  <span className="mt-[19px] block text-[40px] font-[650] leading-none tracking-[-0.04em] text-ink [font-stretch:112%]">
                    {year}
                  </span>
                )}
              </div>

              {/* Node */}
              <span className="relative mt-7 flex h-[22px] w-[22px] items-center justify-center rounded-full border border-line-strong bg-canvas">
                <span className={`h-2 w-2 rounded-full ${current ? 'bg-brand' : 'bg-ink-400'}`} />
              </span>

              <div>
                {showYear && (
                  <p className="mb-3 text-[28px] font-[650] leading-none tracking-[-0.04em] text-ink [font-stretch:112%] md:hidden">
                    {year}
                  </p>
                )}
                <Reveal delay={60} className="card card-lg">
                  <div className="flex items-start gap-4">
                    {exp.logo ? (
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-line bg-white">
                        <img
                          src={exp.logo}
                          alt={`Logo ${exp.company}`}
                          width={48}
                          height={48}
                          loading="lazy"
                          className={`h-full w-full object-contain ${exp.logoClass ?? ''}`}
                        />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-50 text-ink-500">
                        <Briefcase size={18} />
                      </div>
                    )}
                    <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div className="min-w-0">
                        <h3 className="text-[18px] font-semibold tracking-tight text-ink">{exp.role[lang]}</h3>
                        {exp.url ? (
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-0.5 inline-flex items-center gap-1 text-[15px] text-brand-deep hover:underline"
                          >
                            {exp.company}
                            <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <p className="mt-0.5 text-[15px] text-brand-deep">{exp.company}</p>
                        )}
                      </div>
                      <div className="flex flex-col items-start gap-1 sm:items-end">
                        <span className="tag whitespace-nowrap">
                          {current && <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-brand" />}
                          {formatMonth(exp.start, lang)} — {current ? t.about.timelineNow : formatMonth(end, lang)}
                        </span>
                        <span className="t-mono-muted">{formatDuration(monthsBetween(exp.start, end), lang)}</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 t-mono-muted">
                    {exp.kind[lang]} · {exp.place[lang]}
                  </p>
                  <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink-700">{exp.summary[lang]}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {exp.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-500">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </li>
          )
        })}

        {/* Start marker */}
        <li className="relative grid grid-cols-[24px_1fr] gap-x-5 md:grid-cols-[132px_24px_1fr]">
          <span className="hidden md:block" />
          <span className="relative mt-1 flex h-[22px] w-[22px] items-center justify-center rounded-full border border-line-strong bg-canvas">
            <span className="h-2 w-2 rounded-full border border-ink-400" />
          </span>
          <p className="t-mono-muted pt-1.5">
            {t.about.timelineStart} · {formatMonth(experience[experience.length - 1].start, lang)}
          </p>
        </li>
      </ol>
    </div>
  )
}
