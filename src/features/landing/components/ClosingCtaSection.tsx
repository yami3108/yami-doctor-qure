import { ArrowRight } from 'lucide-react'
import { AnchorLink } from '@/components/AnchorLink'
import { Container } from '@/components/layout/Container'
import { buttonVariants } from '@/components/ui/button'
import { config } from '@/lib/config'
import { sectionIds } from '../data/content'

export function ClosingCtaSection() {
  return (
    <section aria-labelledby="closing-cta-title" className="bg-background pb-16 md:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-aqua bg-ai-gradient px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <span className="pointer-events-none absolute -top-20 -left-12 size-64 rounded-full bg-white/10" />
          <span className="pointer-events-none absolute -right-16 -bottom-28 size-72 rounded-full bg-white/[0.07]" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <h2 id="closing-cta-title" className="text-title text-white">
              Your next appointment is a few taps away
            </h2>
            <p className="text-base text-white/90 md:text-lg">
              Find a verified doctor, pick a time and get care your way, online or in person.
            </p>
            <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <AnchorLink sectionId={sectionIds.doctors} className={buttonVariants({ variant: 'white', size: 'lg' })}>
                Find a doctor
                <ArrowRight aria-hidden="true" />
              </AnchorLink>
              {config.patientAppUrl ? (
                <a
                  href={config.patientAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'lg',
                    className: 'border-white/60 text-white hover:bg-white/15 hover:text-white',
                  })}
                >
                  Get the app
                </a>
              ) : (
                <AnchorLink
                  sectionId={sectionIds.services}
                  className={buttonVariants({
                    variant: 'ghost',
                    size: 'lg',
                    className: 'border-white/60 text-white hover:bg-white/15 hover:text-white',
                  })}
                >
                  Explore services
                </AnchorLink>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
