import { apiClient } from '@/lib/api-client'
import type {
  BookingConfirmation,
  BookingRequest,
  Doctor,
  DoctorFilters,
  DoctorSlots,
  FaqItem,
  Specialty,
  Testimonial,
} from '../types'

export async function fetchSpecialties(signal?: AbortSignal): Promise<Specialty[]> {
  const { data } = await apiClient.get<Specialty[]>('/specialties', { signal })
  return data
}

export async function fetchDoctors(filters: DoctorFilters, signal?: AbortSignal): Promise<Doctor[]> {
  const { data } = await apiClient.get<Doctor[]>('/doctors', { params: filters, signal })
  return data
}

export async function fetchDoctorSlots(
  doctorId: string,
  date: string,
  signal?: AbortSignal
): Promise<DoctorSlots> {
  const { data } = await apiClient.get<DoctorSlots>(`/doctors/${doctorId}/slots`, {
    params: { date },
    signal,
  })
  return data
}

export async function fetchTestimonials(signal?: AbortSignal): Promise<Testimonial[]> {
  const { data } = await apiClient.get<Testimonial[]>('/testimonials', { signal })
  return data
}

export async function fetchFaqs(signal?: AbortSignal): Promise<FaqItem[]> {
  const { data } = await apiClient.get<FaqItem[]>('/faqs', { signal })
  return data
}

export async function createAppointment(request: BookingRequest): Promise<BookingConfirmation> {
  const { data } = await apiClient.post<BookingConfirmation>('/appointments', request)
  return data
}
