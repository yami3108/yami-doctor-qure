import { ArrowRight } from 'lucide-react'
import { AnchorLink } from '@/components/AnchorLink'
import { Container } from '@/components/layout/Container'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { heroQuickSpecialties, heroTrustPoints, sectionIds } from '../data/content'
import { useLandingSearch } from '../hooks/useLandingSearch'
import { scrollToSection } from '@/lib/scroll'
import { HeroCollage } from './HeroCollage'
import { HeroSearchForm } from './HeroSearchForm'
import { ShieldCheck } from 'lucide-react'

export function HeroSection() {
  const { setSearch } = useLandingSearch()

  const filterBySpecialty = (slug: string) => {
    setSearch({ specialty: slug, q: undefined })
    scrollToSection(sectionIds.doctors)
  }

  return (
    <section id={sectionIds.hero} aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_85%_0%,rgb(1_129_124/0.10),transparent_70%)]"
      />
      <Container className="relative grid items-center gap-12 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <Badge variant="success" className="h-8 gap-1.5 px-3 text-sm">
            <ShieldCheck aria-hidden="true" />
            Verified doctors, online 24/7
          </Badge>
          <h1 id="hero-title" className="text-display">
            See a <span className="text-primary">verified</span> doctor, wherever you are.
          </h1>
          <p className="max-w-xl text-base text-body md:text-lg">
            Consult top doctors online or book a visit near you. Every doctor’s credentials are reviewed by our admin
            team, and your prescriptions and records stay in one place.
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <AnchorLink sectionId={sectionIds.doctors} className={buttonVariants({ size: 'lg' })}>
              Consult Now
              <ArrowRight aria-hidden="true" />
            </AnchorLink>
            <AnchorLink
              sectionId={sectionIds.howItWorks}
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              See how it works
            </AnchorLink>
          </div>

          <HeroSearchForm />

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Popular:</span>
            {heroQuickSpecialties.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => filterBySpecialty(item.slug)}
                className="cursor-pointer rounded-full border border-border bg-white px-3 py-1.5 text-sm font-medium text-body transition-colors outline-none hover:border-primary hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/40"
              >
                {item.label}
              </button>
            ))}
          </div>

          <ul className="mt-2 grid gap-3 text-sm text-body sm:grid-cols-1">
            {heroTrustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <HeroCollage />
      </Container>
    </section>
  )
}
