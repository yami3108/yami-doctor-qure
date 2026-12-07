import { DemoDataBadge } from '@/components/DemoDataBadge'
import { ErrorState } from '@/components/ErrorState'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Skeleton } from '@/components/ui/skeleton'
import { sectionIds } from '../data/content'
import { useFaqs } from '../hooks/useLandingQueries'

export function FaqSection() {
  const { data, isPending, isError, error, refetch, isRefetching } = useFaqs()

  return (
    <Section id={sectionIds.faqs} labelledBy="faqs-title" containerClassName="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <SectionHeading
        id="faqs-title"
        eyebrow="FAQs"
        title="Questions, answered"
        description="Can’t find what you’re looking for? Ask our team once you’re in the app."
        action={<DemoDataBadge />}
        className="mb-0 md:mb-0 md:flex-col md:items-start md:justify-start"
      />

      <div>
        {isError ? (
          <ErrorState
            title="We couldn’t load the FAQs"
            error={error}
            onRetry={() => void refetch()}
            isRetrying={isRefetching}
          />
        ) : isPending ? (
          <div className="flex flex-col gap-4" aria-busy="true">
            {Array.from({ length: 5 }, (_, index) => (
              <Skeleton key={index} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <Accordion defaultValue={[data[0]?.id]}>
            {data.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </Section>
  )
}
