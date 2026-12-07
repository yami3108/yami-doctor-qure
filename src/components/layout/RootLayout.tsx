import { Outlet } from '@tanstack/react-router'
import { AnchorLink } from '@/components/AnchorLink'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'

export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <AnchorLink
        sectionId="main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </AnchorLink>
      <SiteHeader />
      <main id="main" className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
