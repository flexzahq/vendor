import { cn } from '@/lib/utils'

interface QuebaLogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function QuebaLogo({ className, showText = true, size = 'md' }: QuebaLogoProps) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'
  const textSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl'

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div
        className={cn(
          iconSize,
          'grid grid-cols-2 gap-0.5 rounded-lg bg-primary p-1.5',
        )}
      >
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-sm bg-primary-foreground/90" />
        ))}
      </div>
      {showText && (
        <span className={cn('font-bold text-foreground', textSize)}>Queba</span>
      )}
    </div>
  )
}
