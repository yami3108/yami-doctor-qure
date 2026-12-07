import { RotateCcw, Search, SearchX, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { DemoDataBadge } from '@/components/DemoDataBadge'
import { EmptyState } from '@/components/EmptyState'
import { ErrorState } from '@/components/ErrorState'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { cn } from '@/lib/utils'
import { sectionIds } from '../data/content'
import { useDoctors } from '../hooks/useLandingQueries'
import { useLandingSearch } from '../hooks/useLandingSearch'
import type { Doctor } from '../types'
import { DoctorCard, DoctorCardSkeleton } from './DoctorCard'
import { SlotPickerDialog } from './SlotPickerDialog'
import { SpecialtyFilter } from './SpecialtyFilter'

const PAGE_SIZE = 6
const SEARCH_DEBOUNCE_MS = 300

export function DoctorDiscoverySection() {
  const { search, setSearch } = useLandingSearch()
  const urlQuery = search.q ?? ''
  const [query, setQuery] = useState(urlQuery)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null)
  const syncedQuery = useRef(urlQuery)
  const debouncedQuery = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS)

  useEffect(() => {
    if (urlQuery !== syncedQuery.current) {
      syncedQuery.current = urlQuery
      setQuery(urlQuery)
    }
  }, [urlQuery])

  useEffect(() => {
    if (debouncedQuery !== syncedQuery.current) {
      syncedQuery.current = debouncedQuery
      setSearch({ q: debouncedQuery || undefined })
    }
  }, [debouncedQuery, setSearch])

  const doctorsQuery = useDoctors({ q: search.q, specialty: search.specialty })
  const { data, isPending, isError, error, refetch, isRefetching, isPlaceholderData } = doctorsQuery

  const hasFilters = Boolean(search.q || search.specialty)
  const visibleDoctors = data?.slice(0, visibleCount) ?? []

  const changeSpecialty = (slug: string | undefined) => {
    setVisibleCount(PAGE_SIZE)
    setSearch({ specialty: slug })
  }

  const clearFilters = () => {
    setQuery('')
    setVisibleCount(PAGE_SIZE)
    setSearch({ q: undefined, specialty: undefined })
  }

  return (
    <Section id={sectionIds.doctors} labelledBy="doctors-title">
      <SectionHeading
        id="doctors-title"
        eyebrow="Doctor discovery"
        title="Find and book a verified doctor"
        description="Search by name, specialty or symptom, then pick a time that works for you."
        action={<DemoDataBadge />}
      />

      <div className="flex flex-col gap-5">
        <div role="search" className="relative max-w-2xl">
          <label htmlFor="doctor-search" className="sr-only">
            Search doctors
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="doctor-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            placeholder="Doctor, specialty or symptom"
            autoComplete="off"
            maxLength={80}
            className="h-12 rounded-full pr-12 pl-12 text-base"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-primary-soft hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <SpecialtyFilter value={search.specialty} onChange={changeSpecialty} />
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          {data ? `${data.length} ${data.length === 1 ? 'doctor' : 'doctors'} found` : 'Finding doctors…'}
        </p>
        {hasFilters ? (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <RotateCcw aria-hidden="true" />
            Clear filters
          </Button>
        ) : null}
      </div>

      <div className="mt-4">
        {isError ? (
          <ErrorState
            title="We couldn’t load doctors"
            error={error}
            onRetry={() => void refetch()}
            isRetrying={isRefetching}
          />
        ) : isPending ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-busy="true">
            {Array.from({ length: PAGE_SIZE }, (_, index) => (
              <DoctorCardSkeleton key={index} />
            ))}
          </div>
        ) : data.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No doctors match your search"
            description="Try a different name, a symptom such as “headache”, or clear the filters to see everyone."
            action={
              <Button variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <ul
              className={cn(
                'grid gap-4 transition-opacity md:grid-cols-2 xl:grid-cols-3',
                isPlaceholderData && 'opacity-60'
              )}
            >
              {visibleDoctors.map((doctor) => (
                <li key={doctor.id}>
                  <DoctorCard doctor={doctor} onBook={setBookingDoctor} />
                </li>
              ))}
            </ul>
            {data.length > visibleCount ? (
              <div className="mt-8 flex justify-center">
                <Button variant="outline" size="lg" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                  Show more doctors
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>

      <SlotPickerDialog doctor={bookingDoctor} onClose={() => setBookingDoctor(null)} />
    </Section>
  )
}
