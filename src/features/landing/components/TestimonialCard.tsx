import { Star } from 'lucide-react'
import { DoctorAvatar } from '@/components/DoctorAvatar'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { formatShortDate } from '@/lib/format'
import type { Testimonial } from '../types'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col gap-4 rounded-lg border border-border bg-white p-5 shadow-soft">
      <figcaption className="flex items-center gap-3">
        <Avatar size="lg">
          <AvatarFallback className="bg-primary-soft font-semibold text-primary">
            {initials(testimonial.patientName)}
          </AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-bold text-heading">{testimonial.patientName}</span>
          <span className="text-xs text-secondary-text">{formatShortDate(testimonial.postedAt)}</span>
        </div>
        <span
          className="inline-flex items-center gap-1 text-sm font-bold text-heading"
          aria-label={`Rated ${testimonial.rating.toFixed(1)} out of 5`}
        >
          <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
          {testimonial.rating.toFixed(1)}
        </span>
      </figcaption>
      <blockquote className="flex-1 text-sm leading-relaxed text-body">{testimonial.message}</blockquote>
      <div className="flex items-center justify-end gap-3 border-t border-hairline pt-4">
        <div className="flex flex-col text-right">
          <span className="text-sm font-bold text-heading">{testimonial.doctorName}</span>
          <span className="text-xs text-secondary-text">{testimonial.doctorSpecialty}</span>
        </div>
        <div className="size-9 shrink-0 overflow-hidden rounded-full">
          <DoctorAvatar tone={testimonial.avatarTone} />
        </div>
      </div>
    </figure>
  )
}
