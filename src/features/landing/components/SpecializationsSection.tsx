import { Skeleton } from '@/components/ui/skeleton'
import { ErrorState } from '@/components/ErrorState'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { scrollToSection } from '@/lib/scroll'
import { sectionIds } from '../data/content'
import { useLandingSearch } from '../hooks/useLandingSearch'
import { useSpecialties } from '../hooks/useLandingQueries'
import { SpecialtyIcon } from './SpecialtyIcon'

const SKELETON_COUNT = 10

export function SpecializationsSection() {
  const { data, isPending, isError, error, refetch, isRefetching } = useSpecialties()
  const { setSearch } = useLandingSearch()

  const chooseSpecialty = (slug: string) => {
    setSearch({ specialty: slug, q: undefined })
    scrollToSection(sectionIds.doctors)
  }

  return (
    <Section id={sectionIds.specializations} labelledBy="specializations-title" tone="tint">
      <SectionHeading
        id="specializations-title"
        eyebrow="Medical specializations"
        title="Find the specialist you need"
        description="Browse top specialties and jump straight to verified doctors who treat what you’re facing."
      />

      {isError ? (
        <ErrorState
          title="We couldn’t load specialties"
          error={error}
          onRetry={() => void refetch()}
          isRetrying={isRefetching}
        />
      ) : (
        <ul
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
          aria-busy={isPending}
        >
          {isPending
            ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <li key={index} className="flex flex-col gap-3 rounded-lg border border-hairline bg-white p-3">
                  <Skeleton className="aspect-[16/10] w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </li>
              ))
            : data.map((specialty) => (
                <li key={specialty.slug}>
                  <button
                    type="button"
                    onClick={() => chooseSpecialty(specialty.slug)}
                    className="group flex h-full w-full cursor-pointer flex-col gap-3 rounded-lg border border-hairline bg-white p-3 text-left shadow-card transition-all outline-none hover:-translate-y-0.5 hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/40"
                  >
                    <span className="flex aspect-[16/10] w-full items-center justify-center rounded-lg bg-section text-primary transition-colors group-hover:bg-primary-soft">
                      <SpecialtyIcon name={specialty.icon} className="size-10 sm:size-12" strokeWidth={1.6} />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-base font-bold text-heading">{specialty.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {specialty.doctorCount} {specialty.doctorCount === 1 ? 'doctor' : 'doctors'}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
        </ul>
      )}
    </Section>
  )
}
