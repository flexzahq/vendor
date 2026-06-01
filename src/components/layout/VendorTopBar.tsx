import { Bell, Search } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { AvatarButton } from '@/components/AvatarButton'
import { useProfileMenu } from '@/contexts/ProfileMenuContext'
import { cn } from '@/lib/utils'
import { notifications } from '@/mocks/data'

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  '/clinic': {
    title: 'Dashboard',
    subtitle: 'Overview of your clinic performance today',
  },
  '/token': {
    title: 'Queue Management',
    subtitle: 'Manage tokens, skip, and complete patients in real time',
  },
  '/notifications': {
    title: 'Notifications',
    subtitle: 'Recent token bookings and clinic activity',
  },
  '/patients': {
    title: 'Patients',
    subtitle: 'Directory of all registered patients',
  },
}

export function VendorTopBar() {
  const { pathname } = useLocation()
  const { openProfile } = useProfileMenu()
  const meta = pageMeta[pathname] ?? { title: 'Queba', subtitle: 'Clinic portal' }

  return (
    <header className="sticky top-0 z-30 hidden border-b border-border/60 bg-white/75 backdrop-blur-xl md:block">
      <div className="flex h-16 items-center justify-between gap-6 px-8">
        <div className="min-w-0 animate-fade-up">
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            {meta.title}
          </h1>
          <p className="truncate text-sm text-muted-foreground">{meta.subtitle}</p>
        </div>

        <div className="flex max-w-xl flex-1 items-center justify-end gap-3">
          <div className="relative hidden flex-1 lg:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search patients, tokens…"
              className="input-web w-full pl-10"
            />
          </div>

          <Link
            to="/notifications"
            className={cn(
              'relative flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-white/90 text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:text-primary hover:shadow-soft',
            )}
          >
            <Bell className="h-5 w-5" />
            {notifications.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                {notifications.length}
              </span>
            )}
          </Link>

          <AvatarButton
            onClick={openProfile}
            className="h-10 w-10 cursor-pointer ring-2 ring-white shadow-soft transition-transform hover:scale-105"
          />
        </div>
      </div>
    </header>
  )
}
