import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { useApp } from '../context/AppContext'

const stack = [
  { name: 'React', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', description: { pt: 'Mais de 4 anos utilizando React como minha principal biblioteca no Front-End. Conhecimentos avançados com hooks, suspense, performance e composição.', en: '4+ years using React as my main Front-End library. Advanced knowledge of hooks, suspense, performance and composition.' } },
  { name: 'TypeScript', category: 'Language', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', description: { pt: 'Utilizo TypeScript em todos os projetos — front-end, back-end ou mobile. Detecta erros antecipadamente e melhora a manutenção do código.', en: 'I use TypeScript in every project — front-end, back-end or mobile. Catches errors early and improves maintainability.' } },
  { name: 'Tailwind CSS', category: 'Styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', description: { pt: 'Adoção total do Tailwind para novos projetos. Consistência e velocidade ao mesmo tempo.', en: 'Full Tailwind adoption for new projects. Consistency and speed at the same time.' } },
  { name: 'React Query', category: 'State', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', description: { pt: 'Biblioteca poderosa para gerenciamento de estado de dados assíncronos no React. Cache, revalidação e DX excelentes.', en: 'Powerful library for async state management in React. Great caching, revalidation and DX.' } },
  { name: 'Redux', category: 'State', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg', description: { pt: 'Gerenciamento de estado previsível baseado em Store, Actions e Reducers. Ideal para aplicações grandes.', en: 'Predictable state management built on Store, Actions and Reducers. Great for large apps.' } },
  { name: 'Ruby on Rails', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg', description: { pt: 'Linguagem dinâmica focada em simplicidade e produtividade. Convention over configuration.', en: 'Dynamic language focused on simplicity and productivity. Convention over configuration.' } },
  { name: 'Express.js', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', description: { pt: 'Framework web minimalista para Node.js. APIs e servidores robustos com pouquíssimo overhead.', en: 'Minimalist web framework for Node.js. Robust APIs and servers with very little overhead.' } },
  { name: 'Prisma ORM', category: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg', description: { pt: 'ORM moderno que simplifica a interação com bancos de dados em Node.js e TypeScript com tipagem ponta-a-ponta.', en: 'Modern ORM that simplifies database access in Node.js and TypeScript with end-to-end type safety.' } },
  { name: 'Docker', category: 'DevOps', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', description: { pt: 'Containers para empacotar e isolar aplicações junto com suas dependências. Portabilidade total.', en: 'Containers to package and isolate apps with their dependencies. Total portability.' } },
]

export default function Stack() {
  const { t, lang } = useApp()
  return (
    <div className="space-y-12 pt-8">
      <SectionTitle eyebrow={t.stack.eyebrow} description={t.stack.description}>
        {t.stack.title}
      </SectionTitle>

      <div className="grid gap-5 md:grid-cols-2">
        {stack.map((tech, i) => (
          <Reveal key={tech.name} delay={(i % 2) * 80} className="card group">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface-50 p-2.5">
                <img src={tech.icon} alt={tech.name} className="h-full w-full object-contain" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[17px] font-semibold tracking-tight text-ink">{tech.name}</h3>
                  <span className="tag">{tech.category}</span>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{tech.description[lang]}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
