import { createRoute } from '@tanstack/react-router'
import { LandingPage } from '@/features/landing/components/LandingPage'
import {
  doctorsQuery,
  faqsQuery,
  specialtiesQuery,
  testimonialsQuery,
} from '@/features/landing/services/landingQueries'
import type { LandingSearch } from '@/features/landing/types'
import { rootRoute } from '@/routes/__root'

const MAX_QUERY_LENGTH = 80
const SLUG_PATTERN = /^[a-z0-9-]{1,40}$/

export function validateLandingSearch(search: Record<string, unknown>): LandingSearch {
  const q = typeof search.q === 'string' ? search.q.trim().slice(0, MAX_QUERY_LENGTH) : ''
  const specialty =
    typeof search.specialty === 'string' && SLUG_PATTERN.test(search.specialty) ? search.specialty : undefined
  return { q: q || undefined, specialty }
}

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  validateSearch: validateLandingSearch,
  loaderDeps: ({ search }) => ({ q: search.q, specialty: search.specialty }),
  loader: ({ context: { queryClient }, deps }) => {
    void queryClient.prefetchQuery(specialtiesQuery())
    void queryClient.prefetchQuery(doctorsQuery(deps))
    void queryClient.prefetchQuery(testimonialsQuery())
    void queryClient.prefetchQuery(faqsQuery())
  },
  component: LandingPage,
})
