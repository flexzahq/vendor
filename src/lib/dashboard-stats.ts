import type { DashboardPeriod } from '@/types'

export interface PeriodStats {
  label: string
  totalTokens: number
  newPatients: number
  newPatientsPercent: number
  oldPatients: number
  oldPatientsPercent: number
  queueCount: number
  estimatedTime: string
  totalToday: number
  chartPoints: number[]
  chartLabels: string[]
  trend: string
}

const periodData: Record<DashboardPeriod, PeriodStats> = {
  today: {
    label: 'Today',
    totalTokens: 48,
    newPatients: 12,
    newPatientsPercent: 25,
    oldPatients: 36,
    oldPatientsPercent: 75,
    queueCount: 25,
    estimatedTime: '1h 50m',
    totalToday: 48,
    chartPoints: [4, 8, 12, 18, 22, 28, 35, 42, 48],
    chartLabels: ['9 AM', '10', '11', '12', '1 PM', '2', '3', '4', '5'],
    trend: '+8%',
  },
  week: {
    label: 'This Week',
    totalTokens: 312,
    newPatients: 68,
    newPatientsPercent: 22,
    oldPatients: 244,
    oldPatientsPercent: 78,
    queueCount: 25,
    estimatedTime: '1h 50m',
    totalToday: 50,
    chartPoints: [32, 45, 38, 52, 48, 61, 72],
    chartLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    trend: '+15%',
  },
  month: {
    label: 'This Month',
    totalTokens: 1000,
    newPatients: 200,
    newPatientsPercent: 20,
    oldPatients: 800,
    oldPatientsPercent: 80,
    queueCount: 25,
    estimatedTime: '1h 50m',
    totalToday: 50,
    chartPoints: [120, 280, 350, 420, 380, 550, 620, 780, 890, 1000],
    chartLabels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10'],
    trend: '+12%',
  },
  year: {
    label: 'This Year',
    totalTokens: 12400,
    newPatients: 2480,
    newPatientsPercent: 20,
    oldPatients: 9920,
    oldPatientsPercent: 80,
    queueCount: 25,
    estimatedTime: '1h 50m',
    totalToday: 50,
    chartPoints: [620, 980, 1450, 2100, 3200, 4800, 6200, 7800, 9200, 10500, 11800, 12400],
    chartLabels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    trend: '+24%',
  },
}

export function getStatsForPeriod(period: DashboardPeriod): PeriodStats {
  return periodData[period]
}

export const periodOptions: { value: DashboardPeriod; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'year', label: 'This Year' },
]
