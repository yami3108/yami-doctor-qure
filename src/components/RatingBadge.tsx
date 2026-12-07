import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingBadgeProps {
  rating: number
  reviewCount?: number
  className?: string
}

export function RatingBadge({ rating, reviewCount, className }: RatingBadgeProps) {
  return (
    <span
      className={cn('inline-flex items-center gap-1 text-sm font-bold text-body', className)}
      aria-label={`Rated ${rating.toFixed(1)} out of 5${reviewCount ? ` from ${reviewCount} reviews` : ''}`}
    >
      <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
      {rating.toFixed(1)}
      {reviewCount ? (
        <span className="font-normal text-muted-foreground" aria-hidden="true">
          ({reviewCount})
        </span>
      ) : null}
    </span>
  )
}
