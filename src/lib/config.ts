const env = import.meta.env

function toNumber(value: string | undefined, fallback: number): number {
  const parsed = Number(value)
  return value !== undefined && Number.isFinite(parsed) ? parsed : fallback
}

export const config = {
  useMockApi: env.VITE_USE_MOCK_API !== 'false',
  apiBaseUrl: env.VITE_API_BASE_URL ?? '/api',
  mockLatencyMs: toNumber(env.VITE_MOCK_API_LATENCY_MS, 700),
  mockErrorRate: toNumber(env.VITE_MOCK_API_ERROR_RATE, 0),
  patientAppUrl: env.VITE_PATIENT_APP_URL || undefined,
  doctorAppUrl: env.VITE_DOCTOR_APP_URL || undefined,
} as const
