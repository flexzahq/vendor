import type {
  ClinicInfo,
  DayHours,
  NotificationItem,
  Patient,
  QueueToken,
  StaffUser,
} from '@/types'

export const clinic: ClinicInfo = {
  name: 'Svedna Clinic',
  subtitle: 'Skin & Wellness Center',
  about:
    'Providing holistic ayurvedic treatments with modern comfort.',
}

export const staff: StaffUser = {
  name: 'Dr. Nikul Agrawat',
  email: 'nikulagrawat@gmail.com',
  initials: 'NA',
}

export const patients: Patient[] = [
  {
    id: '1',
    name: 'Hardik Kareliya',
    phone: '8866388440',
    initials: 'HK',
  },
  {
    id: '2',
    name: 'Aryan Chavada',
    phone: '9876543210',
    initials: 'AC',
  },
  {
    id: '3',
    name: 'Priya Shah',
    phone: '9123456789',
    initials: 'PS',
  },
]

export const currentToken: QueueToken = {
  id: 't12',
  number: 12,
  patientName: 'Hardik Kareliya',
  patientInitials: 'HK',
  status: 'serving',
  dateLabel: '12 Aug 2025 | 08:00 PM',
  doctorName: 'Dr. Nikul Agrawat',
}

export const queueTokens: QueueToken[] = [
  {
    id: 't13',
    number: 13,
    patientName: 'Hardik Kareliya',
    patientInitials: 'HK',
    status: 'waiting',
    dateLabel: '12 Aug 2025 | 08:15 PM',
  },
  {
    id: 't14',
    number: 14,
    patientName: 'Aryan Chavada',
    patientInitials: 'AC',
    status: 'waiting',
    dateLabel: '12 Aug 2025 | 08:30 PM',
  },
  {
    id: 't15',
    number: 15,
    patientName: 'Priya Shah',
    patientInitials: 'PS',
    status: 'waiting',
    dateLabel: '12 Aug 2025 | 08:45 PM',
  },
]

export const skippedTokens: QueueToken[] = [
  {
    id: 's10',
    number: 10,
    patientName: 'Rahul Mehta',
    patientInitials: 'RM',
    status: 'skipped',
    dateLabel: '12 Aug 2025 | 07:30 PM',
  },
  {
    id: 's9',
    number: 9,
    patientName: 'Neha Patel',
    patientInitials: 'NP',
    status: 'skipped',
    dateLabel: '12 Aug 2025 | 07:00 PM',
  },
]

export const completedTokens: QueueToken[] = [
  {
    id: 'c11',
    number: 11,
    patientName: 'Aryan Chavada',
    patientInitials: 'AC',
    status: 'completed',
    dateLabel: '12 Aug 2025 | 07:45 PM',
  },
  {
    id: 'c8',
    number: 8,
    patientName: 'Priya Shah',
    patientInitials: 'PS',
    status: 'completed',
    dateLabel: '12 Aug 2025 | 06:30 PM',
  },
  {
    id: 'c7',
    number: 7,
    patientName: 'Hardik Kareliya',
    patientInitials: 'HK',
    status: 'completed',
    dateLabel: '12 Aug 2025 | 06:00 PM',
  },
]

export const allQueueTokens: QueueToken[] = [
  ...queueTokens,
  ...skippedTokens,
  ...completedTokens,
]

export const patientHistory: QueueToken[] = [
  {
    id: 'h1',
    number: 2,
    patientName: 'Hardik Kareliya',
    patientInitials: 'HK',
    status: 'completed',
    dateLabel: 'Tue, 12 Aug 2025 | 08:00 PM',
    doctorName: 'Dr. Nikul Agrawat',
  },
  {
    id: 'h2',
    number: 5,
    patientName: 'Hardik Kareliya',
    patientInitials: 'HK',
    status: 'completed',
    dateLabel: 'Mon, 4 Aug 2025 | 10:00 AM',
    doctorName: 'Dr. Nikul Agrawat',
  },
  {
    id: 'h3',
    number: 8,
    patientName: 'Hardik Kareliya',
    patientInitials: 'HK',
    status: 'completed',
    dateLabel: 'Fri, 25 Jul 2025 | 06:30 PM',
    doctorName: 'Dr. Nikul Agrawat',
  },
]

export const notifications: NotificationItem[] = [
  {
    id: 'n1',
    tokenNumber: 12,
    patientName: 'Aryan Chavada',
    timestamp: 'Tue, 15 Oct 2025 | 01:00PM',
  },
  {
    id: 'n2',
    tokenNumber: 11,
    patientName: 'Hardik Kareliya',
    timestamp: 'Tue, 15 Oct 2025 | 12:30PM',
  },
  {
    id: 'n3',
    tokenNumber: 10,
    patientName: 'Priya Shah',
    timestamp: 'Mon, 14 Oct 2025 | 05:00PM',
  },
]

export const clinicHours: DayHours[] = [
  { day: 'Mon', start: '10:00 AM', end: '08:00 PM' },
  { day: 'Tue', start: '10:00 AM', end: '08:00 PM' },
  { day: 'Wed', start: '10:00 AM', end: '08:00 PM' },
  { day: 'Thu', start: '10:00 AM', end: '08:00 PM' },
  { day: 'Fri', start: '10:00 AM', end: '08:00 PM' },
  { day: 'Sat', start: '10:00 AM', end: '08:00 PM' },
  { day: 'Sun', start: '00:00', end: '00:00' },
]

export const dashboardStats = {
  totalTokens: 1000,
  newPatients: 200,
  newPatientsPercent: 20,
  oldPatients: 800,
  oldPatientsPercent: 80,
  queueCount: 25,
  estimatedTime: '1h 50m',
  totalToday: 50,
}
