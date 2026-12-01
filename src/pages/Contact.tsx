import { Mail, Phone, Link2, Code2, ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { useApp } from '../context/AppContext'

const contacts = [
  { icon: Mail, label: 'Email', value: 'dev@mauriciotech.com.br', href: 'mailto:dev@mauriciotech.com.br' },
  { icon: Phone, label: 'WhatsApp', value: '+55 41 98797-9449', href: 'https://wa.me/5541987979449' },
  { icon: Link2, label: 'LinkedIn', value: 'mauricio-crecencio', href: 'https://linkedin.com/in/mauricio-crecencio/' },
  { icon: Code2, label: 'GitHub', value: 'mauriciocrecencio', href: 'https://github.com/mauriciocrecencio' },
]

export default function Contact() {
  const { t } = useApp()
  return (
    <div className="space-y-16 pt-8">
      <section className="relative overflow-hidden rounded-[32px] border border-line bg-surface p-10 sm:p-16">
        <div className="hero-gradient" />
        <div className="relative max-w-2xl">
          <p className="t-mono mb-4">{t.contact.eyebrow}</p>
          <h1 className="t-section">
            {t.contact.title1}
            <br />
            <span className="text-brand-deep">{t.contact.title2}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-700">{t.contact.intro}</p>
          <a href="mailto:dev@mauriciotech.com.br" className="btn btn-primary mt-7">
            dev@mauriciotech.com.br
          </a>
        </div>
      </section>

      <section>
        <SectionTitle eyebrow={t.contact.channelsEyebrow}>{t.contact.channelsTitle}</SectionTitle>
        <div className="grid gap-5 sm:grid-cols-2">
          {contacts.map(({ icon: Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 80}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-center gap-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-deep/30 bg-brand-tint text-brand-deep transition-colors group-hover:bg-brand group-hover:text-canvas">
                <Icon size={19} />
              </div>
              <div className="flex-1">
                <p className="t-mono !text-ink-400">{label}</p>
                <p className="mt-0.5 text-[16px] font-medium tracking-tight text-ink group-hover:text-brand-deep transition-colors">{value}</p>
              </div>
              <ArrowUpRight size={17} className="text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-deep" />
            </a>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
