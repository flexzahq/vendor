import { staff, clinicHours } from '@/mocks/data'
import type { VendorProfile } from '@/types'
import { getInitials } from '@/lib/utils'

const STORAGE_KEY = 'queba_vendor_profile'

export const defaultVendorProfile = (): VendorProfile => ({
  name: staff.name,
  email: staff.email,
  phone: '9876543210',
  address: '12, Ring Road, Near City Mall',
  city: 'Ahmedabad',
  avgCheckupMinutes: 15,
  maxDailyTokens: 50,
  availability: clinicHours.map(({ day, start, end }) => ({
    day,
    enabled: day !== 'Sun',
    start: start === '00:00' ? '10:00 AM' : start,
    end: end === '00:00' ? '06:00 PM' : end,
  })),
})

export function loadVendorProfile(): VendorProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultVendorProfile()
    const parsed = JSON.parse(raw) as VendorProfile
    return { ...defaultVendorProfile(), ...parsed }
  } catch {
    return defaultVendorProfile()
  }
}

export function saveVendorProfile(profile: VendorProfile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}

export function profileInitials(profile: VendorProfile): string {
  return getInitials(profile.name)
}
