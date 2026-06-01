import { Cross } from 'lucide-react'
import { useBusinessProfile } from '@/contexts/BusinessProfileContext'
import { cn } from '@/lib/utils'

interface ClinicBrandProps {
  className?: string
  compact?: boolean
}

export function ClinicBrand({ className, compact }: ClinicBrandProps) {
  const { business } = useBusinessProfile()

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Cross className="h-5 w-5" strokeWidth={2.5} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-bold text-foreground">{business.name}</p>
        {!compact && (
          <p className="truncate text-xs text-muted-foreground">
            {business.subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
