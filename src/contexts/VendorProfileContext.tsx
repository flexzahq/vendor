import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { VendorProfile } from '@/types'
import {
  loadVendorProfile,
  profileInitials,
  saveVendorProfile,
} from '@/lib/vendor-profile-storage'

interface VendorProfileContextValue {
  profile: VendorProfile
  initials: string
  updateProfile: (patch: Partial<VendorProfile>) => void
  saveProfile: (profile: VendorProfile) => void
}

const VendorProfileContext = createContext<VendorProfileContextValue | null>(
  null,
)

export function VendorProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<VendorProfile>(loadVendorProfile)

  const saveProfile = useCallback((next: VendorProfile) => {
    setProfile(next)
    saveVendorProfile(next)
  }, [])

  const updateProfile = useCallback((patch: Partial<VendorProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch }
      saveVendorProfile(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      profile,
      initials: profileInitials(profile),
      updateProfile,
      saveProfile,
    }),
    [profile, saveProfile, updateProfile],
  )

  return (
    <VendorProfileContext.Provider value={value}>
      {children}
    </VendorProfileContext.Provider>
  )
}

export function useVendorProfile() {
  const ctx = useContext(VendorProfileContext)
  if (!ctx) {
    throw new Error('useVendorProfile must be used within VendorProfileProvider')
  }
  return ctx
}
