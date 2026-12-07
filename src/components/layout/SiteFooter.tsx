import { AnchorLink } from '@/components/AnchorLink'
import { Container } from '@/components/layout/Container'
import { Logo } from '@/components/Logo'
import { footerColumns } from '@/features/landing/data/content'

export function SiteFooter() {
  return (
    <footer className="rounded-t-3xl bg-primary text-white">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_2fr]">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo tone="light" />
            <p className="text-sm leading-relaxed text-white/85">
              Verified doctors, online and in person. Book appointments, consult from anywhere and keep your health
              records in one place.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <h2 className="text-sm font-bold text-white">{column.title}</h2>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <AnchorLink
                        sectionId={link.sectionId}
                        className="rounded-sm text-sm text-white/85 underline-offset-4 outline-none transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white"
                      >
                        {link.label}
                      </AnchorLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs text-white/80 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Doctor Qure. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Doctor Qure is not a substitute for emergency services. In an emergency, call your local emergency number.
          </p>
        </div>
      </Container>
    </footer>
  )
}
