import { RefreshCw, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getErrorMessage } from '@/lib/api-client'

interface ErrorStateProps {
  title?: string
  error: unknown
  onRetry: () => void
  isRetrying?: boolean
}

export function ErrorState({
  title = 'We couldn’t load this right now',
  error,
  onRetry,
  isRetrying = false,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-lg border border-destructive/30 bg-white px-6 py-12 text-center"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlert className="size-6" aria-hidden="true" />
      </span>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="max-w-sm text-sm text-muted-foreground">{getErrorMessage(error)}</p>
      <Button variant="outline" onClick={onRetry} disabled={isRetrying}>
        <RefreshCw className={isRetrying ? 'animate-spin' : undefined} aria-hidden="true" />
        Try again
      </Button>
    </div>
  )
}
