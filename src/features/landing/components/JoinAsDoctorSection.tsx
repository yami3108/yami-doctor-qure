import { Check, Upload } from 'lucide-react'
import { AnchorLink } from '@/components/AnchorLink'
import { Container } from '@/components/layout/Container'
import { buttonVariants } from '@/components/ui/button'
import { config } from '@/lib/config'
import { cn } from '@/lib/utils'
import { doctorHighlights, doctorProfileSteps, sectionIds } from '../data/content'

const CURRENT_STEP_INDEX = 2

export function JoinAsDoctorSection() {
  return (
    <section
      id={sectionIds.forDoctors}
      aria-labelledby="for-doctors-title"
      className="bg-background pb-16 md:pb-24"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
          <span className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-white/10" />
          <span className="pointer-events-none absolute -right-20 -bottom-32 size-80 rounded-full bg-white/[0.07]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col items-start gap-6">
              <p className="text-eyebrow text-white/80">For doctors</p>
              <h2 id="for-doctors-title" className="text-title text-white">
                Are you a doctor? Grow your practice with Doctor Qure.
              </h2>
              <p className="max-w-lg text-base text-white/90 md:text-lg">
                Reach patients who are looking for verified care, and manage your consultations in one place.
              </p>
              <ul className="flex flex-col gap-3">
                {doctorHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-base text-white">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <AnchorLink
                  sectionId={sectionIds.benefits}
                  className={buttonVariants({ variant: 'white', size: 'lg' })}
                >
                  How verification works
                </AnchorLink>
                {config.doctorAppUrl ? (
                  <a
                    href={config.doctorAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      variant: 'ghost',
                      size: 'lg',
                      className: 'border-white/60 text-white hover:bg-white/15 hover:text-white',
                    })}
                  >
                    Create doctor profile
                  </a>
                ) : null}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none flex flex-col gap-5 rounded-xl bg-white p-5 text-body shadow-float select-none sm:p-6"
            >
              <p className="text-lg font-bold text-heading">Profile Setup</p>
              <ol className="grid grid-cols-4 gap-1">
                {doctorProfileSteps.map((step, index) => {
                  const done = index < CURRENT_STEP_INDEX
                  const current = index === CURRENT_STEP_INDEX
                  return (
                    <li key={step} className="relative flex flex-col items-center gap-2 text-center">
                      {index > 0 ? (
                        <span
                          className={cn(
                            'absolute top-3 right-1/2 h-px w-full',
                            index <= CURRENT_STEP_INDEX ? 'bg-success' : 'bg-border'
                          )}
                        />
                      ) : null}
                      <span
                        className={cn(
                          'relative flex size-6 items-center justify-center rounded-full text-xs font-bold',
                          done && 'bg-success text-white',
                          current && 'bg-primary text-white',
                          !done && !current && 'bg-neutral-chip text-muted-foreground'
                        )}
                      >
                        {done ? <Check className="size-3.5" strokeWidth={3} /> : index + 1}
                      </span>
                      <span className="text-[0.6875rem] leading-tight text-secondary-text">{step}</span>
                    </li>
                  )
                })}
              </ol>
              <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
                <p className="text-sm font-bold text-heading">Upload proof of qualification</p>
                <div className="flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed border-border py-6 text-center">
                  <Upload className="size-5 text-body" />
                  <p className="text-sm text-heading">Click to upload or drag and drop</p>
                  <p className="text-xs text-secondary-text">JPG, PNG, PDF format</p>
                </div>
              </div>
              <div className="flex h-11 items-center justify-center rounded-md bg-primary text-sm font-semibold text-white">
                Save &amp; Next
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
