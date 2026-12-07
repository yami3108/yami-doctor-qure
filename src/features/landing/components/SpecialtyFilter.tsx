import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { useSpecialties } from '../hooks/useLandingQueries'

interface SpecialtyFilterProps {
  value: string | undefined
  onChange: (slug: string | undefined) => void
}

const chipClasses =
  'shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40'

export function SpecialtyFilter({ value, onChange }: SpecialtyFilterProps) {
  const { data, isPending, isError } = useSpecialties()

  if (isError) return null

  return (
    <div role="group" aria-label="Filter by specialty" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
      <button
        type="button"
        aria-pressed={value === undefined}
        onClick={() => onChange(undefined)}
        className={cn(
          chipClasses,
          value === undefined
            ? 'border-primary bg-primary text-white'
            : 'border-border bg-white text-body hover:border-primary hover:text-primary'
        )}
      >
        All
      </button>
      {isPending
        ? Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-10 w-24 rounded-full" />)
        : data.map((specialty) => (
            <button
              key={specialty.slug}
              type="button"
              aria-pressed={value === specialty.slug}
              onClick={() => onChange(specialty.slug)}
              className={cn(
                chipClasses,
                value === specialty.slug
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-white text-body hover:border-primary hover:text-primary'
              )}
            >
              {specialty.name}
            </button>
          ))}
    </div>
  )
}
