import { CalendarX2, CircleCheck, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ErrorState } from '@/components/ErrorState'
import { EmptyState } from '@/components/EmptyState'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { getErrorMessage } from '@/lib/api-client'
import { config } from '@/lib/config'
import { formatAppointment, formatMonthYear, formatTime, getUpcomingDays, toDateKey } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useBookAppointment, useDoctorSlots } from '../hooks/useLandingQueries'
import type { Doctor, SlotPeriod, TimeSlot } from '../types'
import { DateStrip } from './DateStrip'

const DAYS_AHEAD = 7
const periodLabels: Record<SlotPeriod, string> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
}
const periods: SlotPeriod[] = ['morning', 'afternoon', 'evening']

interface SlotPickerDialogProps {
  doctor: Doctor | null
  onClose: () => void
}

export function SlotPickerDialog({ doctor, onClose }: SlotPickerDialogProps) {
  return (
    <Dialog open={doctor !== null} onOpenChange={(open) => (open ? undefined : onClose())}>
      <DialogContent showCloseButton={false} className="sm:max-w-lg">
        {doctor ? <SlotPickerContent key={doctor.id} doctor={doctor} onClose={onClose} /> : null}
      </DialogContent>
    </Dialog>
  )
}

interface SlotPickerContentProps {
  doctor: Doctor
  onClose: () => void
}

function SlotPickerContent({ doctor, onClose }: SlotPickerContentProps) {
  const days = useMemo(() => getUpcomingDays(DAYS_AHEAD), [])
  const [dateKey, setDateKey] = useState(() => toDateKey(days[0]))
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)

  const slotsQuery = useDoctorSlots(doctor.id, dateKey, true)
  const booking = useBookAppointment(doctor.id)

  const availableSlots = useMemo(
    () => slotsQuery.data?.slots.filter((slot) => slot.available) ?? [],
    [slotsQuery.data]
  )

  const selectDate = (key: string) => {
    setDateKey(key)
    setSelectedSlot(null)
    booking.reset()
  }

  const confirm = () => {
    if (!selectedSlot) return
    booking.mutate({ doctorId: doctor.id, startsAt: selectedSlot.startsAt })
  }

  if (booking.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-success-soft text-success">
          <CircleCheck className="size-8" aria-hidden="true" />
        </span>
        <DialogTitle>Appointment request ready</DialogTitle>
        <DialogDescription className="max-w-xs">
          {doctor.name} · {formatAppointment(booking.data.startsAt)}
        </DialogDescription>
        <p className="rounded-md bg-section px-3 py-2 text-sm font-semibold text-primary">
          Reference {booking.data.reference}
        </p>
        {config.useMockApi ? (
          <p className="max-w-xs text-xs text-muted-foreground">
            Demo only: no real appointment was created because the production API isn’t connected yet.
          </p>
        ) : null}
        <Button onClick={onClose} className="mt-2 min-w-32">
          Done
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      <div className="rounded-t-2xl bg-primary px-5 pt-5 pb-4 text-white">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <DialogTitle className="text-white">Book an appointment</DialogTitle>
            <DialogDescription className="text-white/90">
              {doctor.name} · {doctor.specialtyName}
            </DialogDescription>
          </div>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Close"
                className="text-white hover:bg-white/15 hover:text-white"
              />
            }
          >
            <X aria-hidden="true" />
          </DialogClose>
        </div>
        <p className="mt-4 mb-2 text-sm text-white/90">{formatMonthYear(days[0])}</p>
        <DateStrip days={days} selectedKey={dateKey} onSelect={selectDate} />
      </div>

      <div className="flex flex-col gap-5 p-5" aria-live="polite">
        {slotsQuery.isPending ? (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-busy="true">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="h-10" />
            ))}
          </div>
        ) : slotsQuery.isError ? (
          <ErrorState
            title="We couldn’t load time slots"
            error={slotsQuery.error}
            onRetry={() => void slotsQuery.refetch()}
            isRetrying={slotsQuery.isRefetching}
          />
        ) : availableSlots.length === 0 ? (
          <EmptyState
            icon={CalendarX2}
            title="No slots left on this day"
            description="Try another date from the calendar above."
          />
        ) : (
          periods.map((period) => {
            const slots = availableSlots.filter((slot) => slot.period === period)
            if (slots.length === 0) return null
            return (
              <fieldset key={period} className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-bold text-heading">{periodLabels[period]}</legend>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((slot) => {
                    const selected = selectedSlot?.id === slot.id
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedSlot(slot)}
                        className={cn(
                          'h-10 cursor-pointer rounded-md border text-sm font-semibold transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
                          selected
                            ? 'border-primary bg-primary text-white'
                            : 'border-border bg-white text-body hover:border-primary hover:text-primary'
                        )}
                      >
                        {formatTime(slot.startsAt)}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            )
          })
        )}

        {booking.isError ? (
          <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {getErrorMessage(booking.error)}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-border bg-section/60 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-body">
          {selectedSlot ? (
            <>
              <span className="font-semibold text-heading">Selected:</span> {formatAppointment(selectedSlot.startsAt)}
            </>
          ) : (
            'Choose a time to continue'
          )}
        </p>
        <Button onClick={confirm} disabled={!selectedSlot || booking.isPending}>
          {booking.isPending ? 'Confirming…' : 'Confirm appointment'}
        </Button>
      </div>
    </div>
  )
}
