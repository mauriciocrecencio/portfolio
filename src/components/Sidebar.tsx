import { NavLink } from 'react-router-dom'
import { Home, User, FolderOpen, Layers, Mail } from 'lucide-react'

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/about', label: 'Sobre mim', icon: User },
  { to: '/projects', label: 'Projetos', icon: FolderOpen },
  { to: '/stack', label: 'Tecnologias', icon: Layers },
  { to: '/contact', label: 'Contato', icon: Mail },
]

export default function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-72 shrink-0 flex-col border-r border-border bg-bg-sidebar px-8 py-10">
      {/* Profile */}
      <div className="mb-3 flex flex-col items-center">
        <div className="relative">
          <div className="h-28 w-28 overflow-hidden rounded-full ring-2 ring-accent/20 ring-offset-2 ring-offset-bg-sidebar">
            <img
              src="https://github.com/mauriciocrecencio.png"
              alt="Mauricio Crecencio"
              className="h-full w-full object-cover"
            />
          </div>
          {/* Online indicator */}
          <span
            className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-bg-sidebar bg-accent"
            style={{ animation: 'pulse-ring 2s ease-in-out infinite' }}
          />
        </div>
      </div>

      {/* Name + title */}
      <div className="mb-6 text-center">
        <h2 className="font-display text-lg font-bold tracking-tight text-text-primary">
          Mauricio Crecencio
        </h2>
        <p className="mt-0.5 text-xs tracking-widest uppercase text-text-muted">
          Full-Stack Developer
        </p>
      </div>

      {/* Available badge */}
      <div className="mb-8 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-glow px-4 py-1.5 text-xs font-medium tracking-wide text-accent-light">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-light animate-pulse" />
          Disponivel para projetos
        </span>
      </div>

      {/* Divider */}
      <div className="mb-6 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Navigation */}
      <nav className="flex flex-col gap-0.5">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-all duration-200 ${
                isActive
                  ? 'bg-accent/8 text-accent-light font-medium'
                  : 'text-text-secondary hover:bg-bg-card-hover hover:text-text-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={17}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  className="transition-colors"
                />
                <span className="tracking-wide">{label}</span>
                {isActive && (
                  <span className="ml-auto h-1 w-1 rounded-full bg-accent-light" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom accent line */}
      <div className="mt-auto pt-6">
        <div className="h-px bg-gradient-to-r from-accent/30 via-accent/10 to-transparent" />
        <p className="mt-4 text-center text-[10px] tracking-[0.2em] uppercase text-text-muted">
          Curitiba, BR
        </p>
      </div>
    </aside>
  )
}
