import { useInitialHashScroll } from '../hooks/useInitialHashScroll'
import { BenefitsSection } from './BenefitsSection'
import { ClosingCtaSection } from './ClosingCtaSection'
import { DoctorDiscoverySection } from './DoctorDiscoverySection'
import { FaqSection } from './FaqSection'
import { HeroSection } from './HeroSection'
import { HowItWorksSection } from './HowItWorksSection'
import { JoinAsDoctorSection } from './JoinAsDoctorSection'
import { ServicesSection } from './ServicesSection'
import { SpecializationsSection } from './SpecializationsSection'
import { TestimonialsSection } from './TestimonialsSection'

export function LandingPage() {
  useInitialHashScroll()

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <SpecializationsSection />
      <DoctorDiscoverySection />
      <HowItWorksSection />
      <BenefitsSection />
      <JoinAsDoctorSection />
      <TestimonialsSection />
      <FaqSection />
      <ClosingCtaSection />
    </>
  )
}
