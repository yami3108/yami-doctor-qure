import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createAppointment } from '../services/landingApi'
import {
  doctorsQuery,
  doctorSlotsQuery,
  faqsQuery,
  landingKeys,
  specialtiesQuery,
  testimonialsQuery,
} from '../services/landingQueries'
import type { DoctorFilters } from '../types'

export function useSpecialties() {
  return useQuery(specialtiesQuery())
}

export function useDoctors(filters: DoctorFilters) {
  return useQuery(doctorsQuery(filters))
}

export function useDoctorSlots(doctorId: string, date: string, enabled: boolean) {
  return useQuery({ ...doctorSlotsQuery(doctorId, date), enabled })
}

export function useTestimonials() {
  return useQuery(testimonialsQuery())
}

export function useFaqs() {
  return useQuery(faqsQuery())
}

export function useBookAppointment(doctorId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createAppointment,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [...landingKeys.all, 'slots', doctorId] }),
  })
}
