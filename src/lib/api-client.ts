import axios, { isAxiosError } from 'axios'
import { config } from '@/lib/config'
import { mockAdapter } from '@/features/landing/services/mockAdapter'

export const apiClient = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 10_000,
  headers: { Accept: 'application/json' },
  ...(config.useMockApi ? { adapter: mockAdapter } : {}),
})

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED') {
      return 'We could not reach the server. Check your connection and try again.'
    }
    const serverMessage: unknown = error.response?.data?.message
    if (typeof serverMessage === 'string') return serverMessage
  }
  return 'Something went wrong. Please try again.'
}
