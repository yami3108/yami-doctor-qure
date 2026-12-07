import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type { DoctorFilters } from '../types'
import {
  fetchDoctors,
  fetchDoctorSlots,
  fetchFaqs,
  fetchSpecialties,
  fetchTestimonials,
} from './landingApi'

export const landingKeys = {
  all: ['landing'] as const,
  specialties: () => [...landingKeys.all, 'specialties'] as const,
  doctors: (filters: DoctorFilters) =>
    [...landingKeys.all, 'doctors', { q: filters.q ?? '', specialty: filters.specialty ?? '' }] as const,
  slots: (doctorId: string, date: string) => [...landingKeys.all, 'slots', doctorId, date] as const,
  testimonials: () => [...landingKeys.all, 'testimonials'] as const,
  faqs: () => [...landingKeys.all, 'faqs'] as const,
}

export const specialtiesQuery = () =>
  queryOptions({
    queryKey: landingKeys.specialties(),
    queryFn: ({ signal }) => fetchSpecialties(signal),
  })

export const doctorsQuery = (filters: DoctorFilters) =>
  queryOptions({
    queryKey: landingKeys.doctors(filters),
    queryFn: ({ signal }) => fetchDoctors(filters, signal),
    placeholderData: keepPreviousData,
  })

export const doctorSlotsQuery = (doctorId: string, date: string) =>
  queryOptions({
    queryKey: landingKeys.slots(doctorId, date),
    queryFn: ({ signal }) => fetchDoctorSlots(doctorId, date, signal),
    staleTime: 60_000,
  })

export const testimonialsQuery = () =>
  queryOptions({
    queryKey: landingKeys.testimonials(),
    queryFn: ({ signal }) => fetchTestimonials(signal),
  })

export const faqsQuery = () =>
  queryOptions({
    queryKey: landingKeys.faqs(),
    queryFn: ({ signal }) => fetchFaqs(signal),
  })
