export type SpecialtyIconKey =
  | 'heart-pulse'
  | 'smile'
  | 'wind'
  | 'brain'
  | 'bone'
  | 'baby'
  | 'eye'
  | 'ear'
  | 'droplets'
  | 'flower'

export interface Specialty {
  slug: string
  name: string
  description: string
  icon: SpecialtyIconKey
  doctorCount: number
}

export interface Doctor {
  id: string
  name: string
  specialtySlug: string
  specialtyName: string
  experienceYears: number
  rating: number
  reviewCount: number
  distanceMiles: number
  clinic: string
  languages: string[]
  verified: boolean
  nextAvailableAt: string
  avatarTone: number
}

export interface DoctorFilters {
  q?: string
  specialty?: string
}

export type SlotPeriod = 'morning' | 'afternoon' | 'evening'

export interface TimeSlot {
  id: string
  startsAt: string
  period: SlotPeriod
  available: boolean
}

export interface DoctorSlots {
  doctorId: string
  date: string
  slots: TimeSlot[]
}

export interface BookingRequest {
  doctorId: string
  startsAt: string
}

export interface BookingConfirmation {
  reference: string
  doctorId: string
  startsAt: string
}

export interface Testimonial {
  id: string
  patientName: string
  postedAt: string
  rating: number
  message: string
  doctorName: string
  doctorSpecialty: string
  avatarTone: number
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface LandingSearch {
  q?: string
  specialty?: string
}
