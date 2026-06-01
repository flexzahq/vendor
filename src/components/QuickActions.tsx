import { Hash, Users, Store, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const actions = [
  { to: '/token', icon: Hash, label: 'Manage queue', desc: 'Skip & complete tokens' },
  { to: '/patients', icon: Users, label: 'Patients', desc: 'View directory' },
  { to: '/business-profile', icon: Store, label: 'Clinic profile', desc: 'Hours & details' },
  { to: '/help', icon: Headphones, label: 'Support', desc: 'Contact team' },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {actions.map(({ to, icon: Icon, label, desc }, i) => (
        <Link
          key={to}
          to={to}
          className={cn(
            'web-card-interactive group flex flex-col gap-3 p-4 animate-fade-up',
            `stagger-${i + 1}`,
          )}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-soft">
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
