import { AxiosError, type AxiosAdapter, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { config } from '@/lib/config'
import { toDateKey } from '@/lib/format'
import { doctorsMock, type DoctorMock } from '../data/mock/doctors.mock'
import { faqsMock } from '../data/mock/faqs.mock'
import { specialtiesMock } from '../data/mock/specialties.mock'
import { testimonialsMock } from '../data/mock/testimonials.mock'
import type {
  BookingConfirmation,
  BookingRequest,
  Doctor,
  DoctorSlots,
  SlotPeriod,
  Specialty,
  TimeSlot,
} from '../types'

/**
 * Mock API layer. It stands in for the production API until one exists.
 * Set VITE_USE_MOCK_API=false to send real requests to VITE_API_BASE_URL.
 */

const SLOT_STEP_MINUTES = 30
const FIRST_SLOT_HOUR = 9
const LAST_SLOT_HOUR = 19

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function hash(value: string): number {
  let result = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }
  return result >>> 0
}

function roundUpToStep(date: Date): Date {
  const stepMs = SLOT_STEP_MINUTES * 60_000
  return new Date(Math.ceil(date.getTime() / stepMs) * stepMs)
}

function periodFor(hour: number): SlotPeriod {
  if (hour < 12) return 'morning'
  if (hour < 17) return 'afternoon'
  return 'evening'
}

function toSpecialty(specialty: (typeof specialtiesMock)[number]): Specialty {
  return {
    slug: specialty.slug,
    name: specialty.name,
    description: specialty.description,
    icon: specialty.icon,
    doctorCount: doctorsMock.filter((doctor) => doctor.specialtySlug === specialty.slug).length,
  }
}

function toDoctor(doctor: DoctorMock, now: Date): Doctor {
  const specialty = specialtiesMock.find((item) => item.slug === doctor.specialtySlug)
  const { nextSlotOffsetMinutes, ...rest } = doctor
  return {
    ...rest,
    specialtyName: specialty?.name ?? 'General Medicine',
    verified: true,
    nextAvailableAt: roundUpToStep(new Date(now.getTime() + nextSlotOffsetMinutes * 60_000)).toISOString(),
  }
}

function searchDoctors(q: string | undefined, specialty: string | undefined): Doctor[] {
  const now = new Date()
  const tokens = (q ?? '').toLowerCase().split(/\s+/).filter(Boolean)
  return doctorsMock
    .filter((doctor) => !specialty || doctor.specialtySlug === specialty)
    .filter((doctor) => {
      if (tokens.length === 0) return true
      const specialtyMock = specialtiesMock.find((item) => item.slug === doctor.specialtySlug)
      const haystack = [
        doctor.name,
        doctor.clinic,
        specialtyMock?.name ?? '',
        ...(specialtyMock?.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase()
      return tokens.every((token) => haystack.includes(token))
    })
    .map((doctor) => toDoctor(doctor, now))
}

function buildSlots(doctorId: string, dateKey: string): TimeSlot[] {
  const [year, month, day] = dateKey.split('-').map(Number)
  const now = new Date()
  const slots: TimeSlot[] = []
  for (let hour = FIRST_SLOT_HOUR; hour < LAST_SLOT_HOUR; hour += 1) {
    for (let minute = 0; minute < 60; minute += SLOT_STEP_MINUTES) {
      const startsAt = new Date(year, month - 1, day, hour, minute)
      const isPast = startsAt.getTime() <= now.getTime() + 30 * 60_000
      const isBooked = hash(`${doctorId}|${dateKey}|${hour}:${minute}`) % 100 < 35
      slots.push({
        id: `${dateKey}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
        startsAt: startsAt.toISOString(),
        period: periodFor(hour),
        available: !isPast && !isBooked,
      })
    }
  }
  return slots
}

class MockHttpError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

function parseBookingRequest(data: unknown): BookingRequest {
  const body: unknown = typeof data === 'string' ? JSON.parse(data) : data
  if (
    typeof body === 'object' &&
    body !== null &&
    'doctorId' in body &&
    'startsAt' in body &&
    typeof body.doctorId === 'string' &&
    typeof body.startsAt === 'string'
  ) {
    return { doctorId: body.doctorId, startsAt: body.startsAt }
  }
  throw new MockHttpError(400, 'The appointment request is incomplete.')
}

function param(request: InternalAxiosRequestConfig, key: string): string | undefined {
  const value: unknown = request.params?.[key]
  return typeof value === 'string' && value.length > 0 ? value : undefined
}

function route(request: InternalAxiosRequestConfig): unknown {
  const method = (request.method ?? 'get').toLowerCase()
  const url = (request.url ?? '').split('?')[0]

  if (method === 'get' && url === '/specialties') return specialtiesMock.map(toSpecialty)
  if (method === 'get' && url === '/doctors') {
    return searchDoctors(param(request, 'q'), param(request, 'specialty'))
  }
  const slotsMatch = url.match(/^\/doctors\/([^/]+)\/slots$/)
  if (method === 'get' && slotsMatch) {
    const doctorId = slotsMatch[1]
    const date = param(request, 'date') ?? toDateKey(new Date())
    if (!doctorsMock.some((doctor) => doctor.id === doctorId)) {
      throw new MockHttpError(404, 'We could not find that doctor.')
    }
    const payload: DoctorSlots = { doctorId, date, slots: buildSlots(doctorId, date) }
    return payload
  }
  if (method === 'get' && url === '/testimonials') return testimonialsMock
  if (method === 'get' && url === '/faqs') return faqsMock
  if (method === 'post' && url === '/appointments') {
    const body = parseBookingRequest(request.data)
    if (!doctorsMock.some((doctor) => doctor.id === body.doctorId)) {
      throw new MockHttpError(404, 'We could not find that doctor.')
    }
    const confirmation: BookingConfirmation = {
      reference: `DQ-${hash(`${body.doctorId}${body.startsAt}`).toString(36).toUpperCase().slice(0, 6)}`,
      doctorId: body.doctorId,
      startsAt: body.startsAt,
    }
    return confirmation
  }
  throw new MockHttpError(404, 'Endpoint not found.')
}

export const mockAdapter: AxiosAdapter = async (request) => {
  await sleep(config.mockLatencyMs)

  if (Math.random() < config.mockErrorRate) {
    throw new AxiosError('Network Error', AxiosError.ERR_NETWORK, request)
  }

  try {
    const data = route(request)
    const response: AxiosResponse = {
      data,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: request,
    }
    return response
  } catch (error) {
    if (error instanceof MockHttpError) {
      const response: AxiosResponse = {
        data: { message: error.message },
        status: error.status,
        statusText: error.message,
        headers: {},
        config: request,
      }
      throw new AxiosError(error.message, AxiosError.ERR_BAD_REQUEST, request, undefined, response)
    }
    throw error
  }
}
