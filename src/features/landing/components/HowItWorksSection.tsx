import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { cn } from '@/lib/utils'
import { howItWorksSteps, sectionIds } from '../data/content'

export function HowItWorksSection() {
  return (
    <Section id={sectionIds.howItWorks} labelledBy="how-it-works-title" tone="tint">
      <SectionHeading
        id="how-it-works-title"
        eyebrow="How it works"
        title="From symptom to prescription in four steps"
        description="Getting care should feel simple. Here’s the path most patients take."
      />

      <ol className="grid gap-0 lg:grid-cols-4 lg:gap-6">
        {howItWorksSteps.map((step, index) => {
          const isLast = index === howItWorksSteps.length - 1
          const Icon = step.icon
          return (
            <li key={step.title} className="flex gap-4 lg:flex-col lg:gap-5">
              <div className="flex flex-col items-center lg:w-full lg:flex-row">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {index + 1}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'my-2 w-px flex-1 bg-border lg:mx-3 lg:my-0 lg:h-px lg:w-auto',
                    isLast && 'invisible lg:hidden'
                  )}
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 pb-8 lg:pb-0">
                <div className="flex flex-col gap-3 rounded-lg border border-hairline bg-white p-5 shadow-card lg:h-full">
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-heading">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-body">{step.description}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
