import { Menu } from 'lucide-react'
import { useState } from 'react'
import { AnchorLink } from '@/components/AnchorLink'
import { Logo } from '@/components/Logo'
import { Button, buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { navLinks, sectionIds } from '@/features/landing/data/content'
import { scrollToSection } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const SHEET_CLOSE_DELAY_MS = 260

interface MobileNavProps {
  activeId: string | null
}

export function MobileNav({ activeId }: MobileNavProps) {
  const [open, setOpen] = useState(false)

  const goTo = (sectionId: string) => {
    setOpen(false)
    window.setTimeout(() => scrollToSection(sectionId), SHEET_CLOSE_DELAY_MS)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" />}>
        <Menu className="size-6" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right" className="w-[min(20rem,88vw)] gap-0 p-0 sm:max-w-xs">
        <SheetHeader className="border-b border-border p-4">
          <SheetTitle>
            <Logo />
            <span className="sr-only">Menu</span>
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-y-auto px-4 py-2">
          {navLinks.map((link) => (
            <AnchorLink
              key={link.sectionId}
              sectionId={link.sectionId}
              onClick={(event) => {
                event.preventDefault()
                goTo(link.sectionId)
              }}
              aria-current={activeId === link.sectionId ? 'location' : undefined}
              className={cn(
                'border-b border-hairline py-4 text-base font-semibold text-heading transition-colors hover:text-primary',
                activeId === link.sectionId && 'text-primary'
              )}
            >
              {link.label}
            </AnchorLink>
          ))}
        </nav>
        <div className="flex flex-col gap-3 border-t border-border p-4">
          <AnchorLink
            sectionId={sectionIds.doctors}
            onClick={(event) => {
              event.preventDefault()
              goTo(sectionIds.doctors)
            }}
            className={buttonVariants({ size: 'lg' })}
          >
            Book a consult
          </AnchorLink>
          <AnchorLink
            sectionId={sectionIds.forDoctors}
            onClick={(event) => {
              event.preventDefault()
              goTo(sectionIds.forDoctors)
            }}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            For doctors
          </AnchorLink>
        </div>
      </SheetContent>
    </Sheet>
  )
}
