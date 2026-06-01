import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { BusinessClinicProfile } from '@/types'
import {
  loadBusinessProfile,
  saveBusinessProfile,
} from '@/lib/business-profile-storage'

interface BusinessProfileContextValue {
  business: BusinessClinicProfile
  saveBusiness: (profile: BusinessClinicProfile) => void
  updateBusiness: (patch: Partial<BusinessClinicProfile>) => void
}

const BusinessProfileContext = createContext<BusinessProfileContextValue | null>(
  null,
)

export function BusinessProfileProvider({ children }: { children: ReactNode }) {
  const [business, setBusiness] = useState<BusinessClinicProfile>(
    loadBusinessProfile,
  )

  const saveBusiness = useCallback((next: BusinessClinicProfile) => {
    setBusiness(next)
    saveBusinessProfile(next)
  }, [])

  const updateBusiness = useCallback((patch: Partial<BusinessClinicProfile>) => {
    setBusiness((prev) => {
      const next = { ...prev, ...patch }
      saveBusinessProfile(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ business, saveBusiness, updateBusiness }),
    [business, saveBusiness, updateBusiness],
  )

  return (
    <BusinessProfileContext.Provider value={value}>
      {children}
    </BusinessProfileContext.Provider>
  )
}

export function useBusinessProfile() {
  const ctx = useContext(BusinessProfileContext)
  if (!ctx) {
    throw new Error(
      'useBusinessProfile must be used within BusinessProfileProvider',
    )
  }
  return ctx
}
