import { ClinicBrand } from '@/components/ClinicBrand'
import { AvatarButton } from '@/components/AvatarButton'
import { useProfileMenu } from '@/contexts/ProfileMenuContext'

interface VendorPageHeaderProps {
  showClinicBrand?: boolean
  rightAction?: React.ReactNode
}

export function VendorPageHeader({
  showClinicBrand = true,
  rightAction,
}: VendorPageHeaderProps) {
  const { openProfile } = useProfileMenu()

  if (!showClinicBrand) {
    return (
      <header className="flex items-center justify-end gap-2 border-b border-border/40 bg-gradient-header px-4 py-3 md:hidden">
        <AvatarButton onClick={openProfile} className="shadow-soft" />
      </header>
    )
  }

  return (
    <header className="border-b border-border/40 bg-gradient-header px-4 py-4 md:hidden">
      <div className="flex items-center justify-between gap-3">
        <ClinicBrand />
        <div className="flex items-center gap-2">
          {rightAction}
          <AvatarButton onClick={openProfile} className="shadow-soft" />
        </div>
      </div>
    </header>
  )
}
