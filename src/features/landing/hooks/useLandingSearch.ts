import { getRouteApi } from '@tanstack/react-router'
import { useCallback } from 'react'
import type { LandingSearch } from '../types'

const indexRoute = getRouteApi('/')

export function useLandingSearch() {
  const search = indexRoute.useSearch()
  const navigate = indexRoute.useNavigate()

  const setSearch = useCallback(
    (next: Partial<LandingSearch>) => {
      void navigate({
        search: (previous) => ({ ...previous, ...next }),
        replace: true,
        resetScroll: false,
      })
    },
    [navigate]
  )

  return { search, setSearch }
}
