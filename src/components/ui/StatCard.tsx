import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string
  trend?: string
  className?: string
  delay?: string
}

export function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  className,
  delay = '',
}: StatCardProps) {
  return (
    <div
      className={cn(
        'web-card-interactive animate-fade-up p-5',
        delay,
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </div>
        {trend && (
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
            {trend}
          </span>
        )}
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">{value}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
