import { Home, Bell, Users, Hash, LogOut, Plus } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { QuebaLogo } from '@/components/QuebaLogo'
import { ClinicBrand } from '@/components/ClinicBrand'
import { notifications } from '@/mocks/data'
import { useVendorProfile } from '@/contexts/VendorProfileContext'
import { useProfileMenu } from '@/contexts/ProfileMenuContext'
import { Button } from '@/components/ui/button'

const navItems = [
  { to: '/clinic', label: 'Dashboard', icon: Home },
  { to: '/token', label: 'Queue', icon: Hash },
  { to: '/notifications', label: 'Notifications', icon: Bell, badge: notifications.length },
  { to: '/patients', label: 'Patients', icon: Users },
]

export function VendorSidebar() {
  const navigate = useNavigate()
  const { profile, initials } = useVendorProfile()
  const { openProfile } = useProfileMenu()

  return (
    <aside className="hidden w-[17.5rem] shrink-0 flex-col border-r border-border/60 bg-sidebar md:flex">
      <div className="border-b border-border/50 p-6">
        <QuebaLogo size="sm" />
        <div className="mt-5 rounded-2xl border border-border/50 bg-white/60 p-3 shadow-sm">
          <ClinicBrand compact />
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-4">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Menu
        </p>
        {navItems.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300',
                isActive
                  ? 'nav-pill-active shadow-soft'
                  : 'text-muted-foreground hover:bg-white/80 hover:text-foreground hover:shadow-sm',
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
            <span className="flex-1">{label}</span>
            {badge !== undefined && badge > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive/90 px-1.5 text-[10px] font-bold text-destructive-foreground">
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-3 border-t border-border/50 p-4">
        <Button
          className="w-full gap-2 rounded-xl shadow-soft"
          onClick={() => navigate('/token')}
        >
          <Plus className="h-4 w-4" />
          Book new token
        </Button>

        <button
          type="button"
          onClick={openProfile}
          className="flex w-full items-center gap-3 rounded-2xl border border-border/50 bg-white/50 p-3 text-left transition-all hover:border-primary/30 hover:shadow-soft"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{profile.name}</p>
            <p className="truncate text-xs text-muted-foreground">{profile.email}</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  )
}
