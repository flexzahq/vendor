import { Home, Users, Hash, Settings2 } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/clinic', label: 'Home', icon: Home },
  { to: '/token', label: 'Token', icon: Hash },
  { to: '/patients', label: 'Patients', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings2 },
]

export function VendorBottomNav() {
  const { pathname } = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/60 bg-white/90 pb-safe backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => {
              const active =
                isActive || (to === '/settings' && pathname.startsWith('/settings'))
              return cn(
                'flex min-w-[64px] flex-col items-center gap-0.5 rounded-2xl px-3 py-2 text-[11px] font-semibold transition-all duration-300',
                active ? 'text-primary' : 'text-muted-foreground',
              )
            }}
          >
            {({ isActive }) => {
              const active =
                isActive || (to === '/settings' && pathname.startsWith('/settings'))
              return (
              <>
                <span
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-300',
                    active && 'bg-primary text-primary-foreground shadow-soft scale-105',
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} />
                </span>
                {label}
              </>
            )}}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
