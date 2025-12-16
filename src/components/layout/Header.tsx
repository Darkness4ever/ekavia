import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '../ui/Button'
import { cn } from '../../utils'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/visit', label: 'Visit' },
  { to: '/gallery', label: 'Gallery' },
]

interface HeaderProps {
  onEnquire: () => void
}

export function Header({ onEnquire }: HeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/30 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link to="/" className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-charcoal">
          <img
            src="/brand/logo.png"
            alt="Ekaiva Bakehouse"
            className="h-9 w-auto object-contain"
            loading="lazy"
          />
          <span className="sr-only">Ekaiva Bakehouse</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium text-muted transition hover:text-charcoal',
                  isActive && 'text-charcoal underline underline-offset-8',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button size="sm" onClick={onEnquire}>
            Pre-order / Enquire
          </Button>
        </nav>

        <button
          className="focus-ring rounded-full border border-charcoal/10 p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/30 bg-surface px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-3 py-2 text-sm font-medium text-charcoal hover:bg-primary/10',
                    isActive && 'bg-primary/20',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button full size="md" onClick={onEnquire} className="mt-1">
              Pre-order / Enquire
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}

