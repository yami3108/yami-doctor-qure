const timeFormatter = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })
const weekdayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'long' })
const dayMonthFormatter = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short' })
const longDateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
const monthYearFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' })
const shortDateFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatTime(iso: string): string {
  return timeFormatter.format(new Date(iso)).toLowerCase()
}

export function formatLongDate(date: Date): string {
  return longDateFormatter.format(date)
}

export function formatMonthYear(date: Date): string {
  return monthYearFormatter.format(date)
}

export function formatShortDate(iso: string): string {
  return shortDateFormatter.format(new Date(iso))
}

export function formatAppointment(iso: string): string {
  const date = new Date(iso)
  return `${weekdayFormatter.format(date)}, ${dayMonthFormatter.format(date)} · ${formatTime(iso)}`
}

function isSameDay(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString()
}

export function formatNextAvailable(iso: string, now: Date = new Date()): string {
  const date = new Date(iso)
  const tomorrow = new Date(now)
  tomorrow.setDate(now.getDate() + 1)
  if (isSameDay(date, now)) return `Today, ${formatTime(iso)}`
  if (isSameDay(date, tomorrow)) return `Tomorrow, ${formatTime(iso)}`
  return `${weekdayFormatter.format(date).slice(0, 3)}, ${dayMonthFormatter.format(date)}`
}

export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function getUpcomingDays(count: number, from: Date = new Date()): Date[] {
  return Array.from({ length: count }, (_, index) => {
    const day = new Date(from.getFullYear(), from.getMonth(), from.getDate() + index)
    return day
  })
}
