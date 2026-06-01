import { cn } from '@/lib/utils'

export type QueueTabKey = 'current' | 'skipped' | 'completed'

interface QueueTabBarProps {
  active: QueueTabKey
  onChange: (tab: QueueTabKey) => void
  counts: Record<QueueTabKey, number>
}

const tabs: { key: QueueTabKey; label: string }[] = [
  { key: 'current', label: 'Current' },
  { key: 'skipped', label: 'Skipped' },
  { key: 'completed', label: 'Completed' },
]

export function QueueTabBar({ active, onChange, counts }: QueueTabBarProps) {
  return (
    <div
      className="web-card flex overflow-hidden p-1"
      role="tablist"
      aria-label="Queue status"
    >
      {tabs.map(({ key, label }) => {
        const isActive = active === key
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className={cn(
              'relative flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-300',
              isActive
                ? 'bg-primary text-primary-foreground shadow-soft'
                : 'text-muted-foreground hover:bg-secondary/80 hover:text-foreground',
            )}
          >
            {label}
            <span
              className={cn(
                'flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold',
                isActive
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-secondary text-muted-foreground',
              )}
            >
              {counts[key]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
