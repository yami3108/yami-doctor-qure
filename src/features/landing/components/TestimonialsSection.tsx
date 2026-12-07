import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DemoDataBadge } from '@/components/DemoDataBadge'
import { ErrorState } from '@/components/ErrorState'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { sectionIds } from '../data/content'
import { useCarouselControls } from '../hooks/useCarouselControls'
import { useTestimonials } from '../hooks/useLandingQueries'
import type { Testimonial } from '../types'
import { TestimonialCard } from './TestimonialCard'

const cardWidth = 'w-[85%] shrink-0 snap-start sm:w-[22rem]'

function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const { trackRef, canScrollPrev, canScrollNext, onScroll, scrollByPage } = useCarouselControls()

  return (
    <div className="flex flex-col gap-6">
      <div
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-label="Patient stories"
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring/40 [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className={cardWidth}>
            <TestimonialCard testimonial={testimonial} />
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous stories"
          disabled={!canScrollPrev}
          onClick={() => scrollByPage(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next stories"
          disabled={!canScrollNext}
          onClick={() => scrollByPage(1)}
        >
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  const { data, isPending, isError, error, refetch, isRefetching } = useTestimonials()

  return (
    <Section id={sectionIds.stories} labelledBy="stories-title" tone="tint">
      <SectionHeading
        id="stories-title"
        eyebrow="Patient testimonials"
        title="Patients’ stories"
        description="Real care experiences make choosing a doctor easier. Here’s what patients say after their consultations."
        action={<DemoDataBadge />}
      />

      {isError ? (
        <ErrorState
          title="We couldn’t load patient stories"
          error={error}
          onRetry={() => void refetch()}
          isRetrying={isRefetching}
        />
      ) : isPending ? (
        <div className="flex gap-4 overflow-hidden" aria-busy="true">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} className={`h-56 ${cardWidth}`} />
          ))}
        </div>
      ) : (
        <TestimonialsCarousel testimonials={data} />
      )}
    </Section>
  )
}
