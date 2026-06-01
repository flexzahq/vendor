import {
  ChevronRight,
  Headphones,
  LogOut,
  Store,
  User,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useVendorProfile } from '@/contexts/VendorProfileContext'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { useState } from 'react'

interface ProfileDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const menuItems = [
  {
    to: '/profile/edit',
    icon: User,
    title: 'Edit Profile',
    subtitle: 'Manage personal details.',
  },
  {
    to: '/business-profile',
    icon: Store,
    title: 'Edit Business Profile',
    subtitle: 'Clinic name, hours & about.',
  },
  {
    to: '/help',
    icon: Headphones,
    title: 'Get Help',
    subtitle: 'Get quick support.',
  },
]

export function ProfileDrawer({ open, onOpenChange }: ProfileDrawerProps) {
  const { profile, initials } = useVendorProfile()
  const [canBook, setCanBook] = useState(true)

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-50 bg-black/40 backdrop-blur-md transition-all duration-500 ease-smooth',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => onOpenChange(false)}
        aria-hidden={!open}
      />
      <div
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-500 ease-smooth md:max-w-md',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Profile menu"
      >
        <div className="relative bg-gradient-to-b from-mint to-background px-6 pb-12 pt-6">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm transition-transform hover:scale-105"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="absolute bottom-0 left-0 right-0 h-4 bg-background"
            style={{
              clipPath:
                'polygon(0% 0%, 5% 100%, 10% 0%, 15% 100%, 20% 0%, 25% 100%, 30% 0%, 35% 100%, 40% 0%, 45% 100%, 50% 0%, 55% 100%, 60% 0%, 65% 100%, 70% 0%, 75% 100%, 80% 0%, 85% 100%, 90% 0%, 95% 100%, 100% 0%)',
            }}
          />
          <div className="flex flex-col items-center pt-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground shadow-glow ring-4 ring-white">
              {initials}
            </div>
            <h2 className="mt-4 text-lg font-bold">{profile.name}</h2>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="space-y-2">
            {menuItems.map(({ to, icon: Icon, title, subtitle }, i) => (
              <Link
                key={to}
                to={to}
                onClick={() => onOpenChange(false)}
                className={cn(
                  'web-card-interactive flex items-center gap-4 p-4 animate-fade-up',
                )}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{subtitle}</p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => onOpenChange(false)}
              className="flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-destructive/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10">
                <LogOut className="h-5 w-5 text-destructive" />
              </div>
              <p className="font-semibold text-destructive">Logout</p>
            </Link>
          </div>

          <div className="web-card mt-6 p-4">
            <p className="mb-3 font-semibold">Can book new token?</p>
            <SegmentedControl
              options={[
                { value: 'yes' as const, label: 'Yes' },
                { value: 'no' as const, label: 'No' },
              ]}
              value={canBook ? 'yes' : 'no'}
              onChange={(v) => setCanBook(v === 'yes')}
            />
          </div>
        </div>

        <p className="pb-6 text-center text-sm text-muted-foreground">
          Version 0.1
        </p>
      </div>
    </>
  )
}
