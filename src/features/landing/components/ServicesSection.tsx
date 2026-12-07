import { ArrowRight } from 'lucide-react'
import { AnchorLink } from '@/components/AnchorLink'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { buttonVariants } from '@/components/ui/button'
import { careAiFeature, consultFeature, emergencyFeature, sectionIds, serviceTiles } from '../data/content'
import { ServiceTile } from './ServiceTile'

export function ServicesSection() {
  const ConsultIcon = consultFeature.icon
  const EmergencyIcon = emergencyFeature.icon
  const CareAiIcon = careAiFeature.icon

  return (
    <Section id={sectionIds.services} labelledBy="services-title">
      <SectionHeading
        id="services-title"
        eyebrow="Healthcare services"
        title="Everything your care needs, in one app"
        description="From a quick consultation to planning a surgery, Doctor Qure keeps every step of your care connected."
      />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {serviceTiles.map((tile) => (
          <ServiceTile key={tile.id} {...tile} />
        ))}
      </ul>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <article className="relative flex flex-col items-start gap-4 overflow-hidden rounded-xl bg-primary p-6 text-white sm:p-8 lg:col-span-2 lg:row-span-2 lg:justify-center lg:p-10">
          <span className="pointer-events-none absolute -top-16 -right-12 size-64 rounded-full bg-white/10" />
          <span className="pointer-events-none absolute -bottom-24 left-1/2 size-72 rounded-full bg-white/[0.07]" />
          <span className="relative flex size-12 items-center justify-center rounded-md bg-white text-primary">
            <ConsultIcon className="size-6" aria-hidden="true" />
          </span>
          <h3 className="relative max-w-md text-2xl font-bold text-white sm:text-3xl">{consultFeature.title}</h3>
          <p className="relative max-w-md text-base text-white/90">{consultFeature.description}</p>
          <AnchorLink
            sectionId={sectionIds.doctors}
            className={buttonVariants({ variant: 'white', size: 'lg', className: 'relative mt-2' })}
          >
            {consultFeature.cta}
            <ArrowRight aria-hidden="true" />
          </AnchorLink>
        </article>

        <article className="flex flex-col gap-3 rounded-xl border border-border bg-white p-6 shadow-card">
          <span className="flex size-11 items-center justify-center rounded-md bg-destructive/10 text-destructive">
            <EmergencyIcon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-heading">{emergencyFeature.title}</h3>
          <p className="text-sm leading-relaxed text-body">{emergencyFeature.description}</p>
        </article>

        <article className="flex flex-col gap-3 rounded-xl border border-aqua bg-ai-gradient p-6 text-white">
          <span className="flex size-11 items-center justify-center rounded-md bg-white/15 text-white">
            <CareAiIcon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-white">{careAiFeature.title}</h3>
          <p className="text-sm leading-relaxed text-white/90">{careAiFeature.description}</p>
        </article>
      </div>
    </Section>
  )
}
