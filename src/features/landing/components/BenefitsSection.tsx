import { CircleCheck, FileText } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { sectionIds, supportingBenefits, verifiedBenefit } from '../data/content'

export function BenefitsSection() {
  const [clock, appointments, records, reviews] = supportingBenefits

  return (
    <Section id={sectionIds.benefits} labelledBy="benefits-title">
      <SectionHeading
        id="benefits-title"
        eyebrow="Healthcare benefits"
        title="Why patients and doctors trust Doctor Qure"
        description="Trust is built into every step, from how doctors join to how your health information is kept."
      />

      <div className="grid gap-4 lg:grid-cols-6">
        <article className="flex flex-col gap-6 rounded-xl border border-border bg-section p-6 sm:p-8 lg:col-span-4 lg:row-span-2">
          <div className="flex max-w-xl flex-col gap-3">
            <h3 className="text-2xl font-bold text-heading">{verifiedBenefit.title}</h3>
            <p className="text-base text-body">{verifiedBenefit.description}</p>
          </div>
          <div className="overflow-hidden rounded-lg border border-border bg-white shadow-card">
            <p className="border-b border-border bg-hairline px-4 py-2.5 text-sm font-bold text-heading">
              Documents reviewed before approval
            </p>
            <ul>
              {verifiedBenefit.checks.map((check) => (
                <li
                  key={check.label}
                  className="flex items-center gap-3 border-b border-hairline px-4 py-3.5 last:border-b-0"
                >
                  <FileText className="size-6 shrink-0 text-destructive" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-heading">{check.label}</p>
                    <p className="text-xs text-secondary-text">{check.detail}</p>
                  </div>
                  <Badge variant="success" className="shrink-0">
                    <CircleCheck aria-hidden="true" />
                    Verified
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="flex flex-col gap-3 rounded-xl border border-border bg-white p-6 shadow-card lg:col-span-2">
          <span className="flex size-11 items-center justify-center rounded-md bg-primary-soft text-primary">
            <clock.icon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-heading">{clock.title}</h3>
          <p className="text-sm leading-relaxed text-body">{clock.description}</p>
        </article>

        <article className="flex flex-col gap-3 rounded-xl bg-primary p-6 text-white lg:col-span-2">
          <span className="flex size-11 items-center justify-center rounded-md bg-white text-primary">
            <appointments.icon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-white">{appointments.title}</h3>
          <p className="text-sm leading-relaxed text-white/90">{appointments.description}</p>
        </article>

        {[records, reviews].map((benefit) => (
          <article
            key={benefit.title}
            className="flex flex-col gap-3 rounded-xl border border-border bg-white p-6 shadow-card lg:col-span-3"
          >
            <span className="flex size-11 items-center justify-center rounded-md bg-primary-soft text-primary">
              <benefit.icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-heading">{benefit.title}</h3>
            <p className="text-sm leading-relaxed text-body">{benefit.description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
