import { cn } from '@/lib/utils'
import { toDateKey } from '@/lib/format'

interface DateStripProps {
  days: Date[]
  selectedKey: string
  onSelect: (key: string) => void
}

const weekdayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const fullFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'long', day: 'numeric', month: 'long' })

export function DateStrip({ days, selectedKey, onSelect }: DateStripProps) {
  return (
    <div role="group" aria-label="Choose a date" className="grid grid-cols-7 gap-1">
      {days.map((day) => {
        const key = toDateKey(day)
        const selected = key === selectedKey
        return (
          <button
            key={key}
            type="button"
            aria-pressed={selected}
            aria-label={fullFormatter.format(day)}
            onClick={() => onSelect(key)}
            className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-md py-1 text-white outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="text-xs text-white/85">{weekdayFormatter.format(day)}</span>
            <span
              className={cn(
                'flex size-9 items-center justify-center rounded-full text-base font-semibold transition-colors',
                selected ? 'bg-white text-primary' : 'group-hover:bg-white/15'
              )}
            >
              {String(day.getDate()).padStart(2, '0')}
            </span>
          </button>
        )
      })}
    </div>
  )
}
