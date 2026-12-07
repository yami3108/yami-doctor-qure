import { Container } from '@/components/layout/Container'
import { buttonVariants } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-24 text-center">
      <p className="text-eyebrow">Error 404</p>
      <h1 className="text-title">We couldn’t find that page</h1>
      <p className="max-w-md text-muted-foreground">
        The page you are looking for may have moved. Head back home to find a doctor or explore our services.
      </p>
      <a href="/" className={buttonVariants({ size: 'lg' })}>
        Back to home
      </a>
    </Container>
  )
}
