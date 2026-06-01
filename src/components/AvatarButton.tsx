import { cn } from '@/lib/utils'
import { useVendorProfile } from '@/contexts/VendorProfileContext'

interface AvatarButtonProps {
  onClick?: () => void
  className?: string
}

export function AvatarButton({ onClick, className }: AvatarButtonProps) {
  const { initials } = useVendorProfile()

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90',
        className,
      )}
      aria-label="Open profile menu"
    >
      {initials}
    </button>
  )
}
