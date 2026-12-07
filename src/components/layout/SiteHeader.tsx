import { AnchorLink } from '@/components/AnchorLink'
import { Container } from '@/components/layout/Container'
import { MobileNav } from '@/components/layout/MobileNav'
import { Logo } from '@/components/Logo'
import { buttonVariants } from '@/components/ui/button'
import { navLinks, sectionIds } from '@/features/landing/data/content'
import { useActiveSection } from '@/features/landing/hooks/useActiveSection'
import { cn } from '@/lib/utils'

const observedSections = navLinks.map((link) => link.sectionId).concat(sectionIds.forDoctors, sectionIds.stories)

export function SiteHeader() {
  const activeId = useActiveSection(observedSections)

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <Container className="flex h-(--header-height) items-center justify-between gap-4">
        <AnchorLink
          sectionId={sectionIds.hero}
          aria-label="Doctor Qure, back to top"
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <Logo />
        </AnchorLink>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <AnchorLink
              key={link.sectionId}
              sectionId={link.sectionId}
              aria-current={activeId === link.sectionId ? 'location' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-primary-soft hover:text-primary',
                activeId === link.sectionId && 'bg-primary-soft text-primary'
              )}
            >
              {link.label}
            </AnchorLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AnchorLink
            sectionId={sectionIds.forDoctors}
            className={buttonVariants({ variant: 'outline', className: 'hidden xl:inline-flex' })}
          >
            For doctors
          </AnchorLink>
          <AnchorLink
            sectionId={sectionIds.doctors}
            className={buttonVariants({ className: 'hidden sm:inline-flex' })}
          >
            Book a consult
          </AnchorLink>
          <MobileNav activeId={activeId} />
        </div>
      </Container>
    </header>
  )
}
