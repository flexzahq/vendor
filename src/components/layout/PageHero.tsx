import { cn } from '@/lib/utils'

interface PageHeroProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  className?: string
}

export function PageHero({ title, subtitle, action, className }: PageHeroProps) {
  return (
    <div
      className={cn(
        'mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:hidden animate-fade-up',
        className,
      )}
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-1 text-sm text-muted-foreground text-balance">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  )
}
