export type TokenStatus = 'waiting' | 'serving' | 'completed' | 'skipped'

export type DashboardPeriod = 'today' | 'week' | 'month' | 'year'

export interface ClinicInfo {
  name: string
  subtitle: string
  about: string
}

export interface BusinessClinicProfile {
  name: string
  subtitle: string
  about: string
  hours: DayAvailability[]
}

export interface StaffUser {
  name: string
  email: string
  initials: string
}

export interface DayAvailability {
  day: string
  enabled: boolean
  start: string
  end: string
}

export interface VendorProfile {
  name: string
  email: string
  phone: string
  address: string
  city: string
  avgCheckupMinutes: number
  maxDailyTokens: number
  availability: DayAvailability[]
}

export interface Patient {
  id: string
  name: string
  phone: string
  initials: string
}

export interface QueueToken {
  id: string
  number: number
  patientName: string
  patientPhone?: string
  patientInitials: string
  status: TokenStatus
  dateLabel: string
  doctorName?: string
}

export interface NotificationItem {
  id: string
  tokenNumber: number
  patientName: string
  timestamp: string
}

export interface DayHours {
  day: string
  start: string
  end: string
}
