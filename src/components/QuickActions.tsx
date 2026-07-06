import { Hash, Users, Settings2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const actions = [
  { to: '/token', icon: Hash, label: 'Manage queue', desc: 'Skip & complete tokens' },
  { to: '/patients', icon: Users, label: 'Patients', desc: 'View directory' },
  { to: '/settings', icon: Settings2, label: 'Settings', desc: 'Queue, profile & support' },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {actions.map(({ to, icon: Icon, label, desc }, i) => (
        <Link
          key={to}
          to={to}
          className={cn(
            'web-card-interactive group flex flex-col gap-3 p-4 animate-fade-up',
            `stagger-${i + 1}`,
            to === '/settings' &&
              'border-2 border-primary/20 bg-primary/5 ring-1 ring-primary/10',
          )}
        >
          <div
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 group-hover:shadow-soft',
              to === '/settings'
                ? 'bg-primary text-primary-foreground group-hover:bg-primary/90'
                : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground',
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold">{label}</p>
            <p className="text-xs text-muted-foreground">{desc}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
