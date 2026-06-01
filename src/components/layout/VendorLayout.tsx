import { Outlet, useLocation } from 'react-router-dom'
import { VendorSidebar } from './VendorSidebar'
import { VendorBottomNav } from './VendorBottomNav'
import { VendorTopBar } from './VendorTopBar'
import { ProfileDrawer } from '@/components/ProfileDrawer'
import { ProfileMenuProvider, useProfileMenu } from '@/contexts/ProfileMenuContext'
import { cn } from '@/lib/utils'

function VendorLayoutInner() {
  const { pathname } = useLocation()
  const { profileOpen, setProfileOpen } = useProfileMenu()

  return (
    <div className="flex min-h-svh">
      <VendorSidebar />
      <div className="flex min-h-svh flex-1 flex-col">
        <VendorTopBar />
        <main
          key={pathname}
          className={cn(
            'flex-1 overflow-y-auto pb-24 md:pb-8',
            'animate-fade-in',
          )}
        >
          <Outlet />
        </main>
        <VendorBottomNav />
      </div>
      <ProfileDrawer open={profileOpen} onOpenChange={setProfileOpen} />
    </div>
  )
}

export function VendorLayout() {
  return (
    <ProfileMenuProvider>
      <VendorLayoutInner />
    </ProfileMenuProvider>
  )
}
