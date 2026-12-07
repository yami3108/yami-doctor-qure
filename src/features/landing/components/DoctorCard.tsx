import { BadgeCheck, CalendarCheck, Clock } from 'lucide-react'
import { DoctorAvatar } from '@/components/DoctorAvatar'
import { RatingBadge } from '@/components/RatingBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { formatNextAvailable } from '@/lib/format'
import type { Doctor } from '../types'

interface DoctorCardProps {
  doctor: Doctor
  onBook: (doctor: Doctor) => void
}

export function DoctorCard({ doctor, onBook }: DoctorCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-lg border border-border bg-white p-4 shadow-card transition-shadow hover:shadow-float">
      <div className="flex gap-4">
        <div className="h-[5.2rem] w-[4.75rem] shrink-0 overflow-hidden rounded-md">
          <DoctorAvatar tone={doctor.avatarTone} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h3 className="text-base leading-snug font-bold text-heading">{doctor.name}</h3>
          <p className="text-sm text-secondary-text">
            {doctor.specialtyName}, {doctor.distanceMiles} {doctor.distanceMiles === 1 ? 'mile' : 'miles'}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <RatingBadge rating={doctor.rating} reviewCount={doctor.reviewCount} />
            <span className="text-xs text-secondary-text">{doctor.experienceYears} yrs experience</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {doctor.verified ? (
          <Badge variant="success">
            <BadgeCheck aria-hidden="true" />
            Verified
          </Badge>
        ) : null}
        <span className="truncate text-xs text-secondary-text">{doctor.clinic}</span>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-hairline pt-4">
        <p className="flex items-center gap-1.5 text-sm text-body">
          <Clock className="size-4 text-primary" aria-hidden="true" />
          <span>
            <span className="sr-only">Next available: </span>
            {formatNextAvailable(doctor.nextAvailableAt)}
          </span>
        </p>
        <Button size="sm" onClick={() => onBook(doctor)} aria-label={`Book an appointment with ${doctor.name}`}>
          <CalendarCheck aria-hidden="true" />
          Book
        </Button>
      </div>
    </article>
  )
}

export function DoctorCardSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-white p-4">
      <div className="flex gap-4">
        <Skeleton className="h-[5.2rem] w-[4.75rem] shrink-0" />
        <div className="flex flex-1 flex-col gap-2.5 pt-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3.5 w-1/2" />
          <Skeleton className="h-3.5 w-2/3" />
        </div>
      </div>
      <Skeleton className="h-6 w-24 rounded-full" />
      <div className="flex items-center justify-between gap-3 border-t border-hairline pt-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-20" />
      </div>
    </div>
  )
}
