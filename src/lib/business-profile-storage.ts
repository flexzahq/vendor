import { clinic, clinicHours } from '@/mocks/data'
import type { BusinessClinicProfile } from '@/types'

const STORAGE_KEY = 'queba_business_profile'

export function defaultBusinessProfile(): BusinessClinicProfile {
  return {
    name: clinic.name,
    subtitle: clinic.subtitle,
    about: clinic.about,
    hours: clinicHours.map(({ day, start, end }) => ({
      day,
      enabled: day !== 'Sun',
      start: start === '00:00' ? '10:00 AM' : start,
      end: end === '00:00' ? '06:00 PM' : end,
    })),
  }
}

export function loadBusinessProfile(): BusinessClinicProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultBusinessProfile()
    const parsed = JSON.parse(raw) as BusinessClinicProfile
    return { ...defaultBusinessProfile(), ...parsed }
  } catch {
    return defaultBusinessProfile()
  }
}

export function saveBusinessProfile(profile: BusinessClinicProfile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}
