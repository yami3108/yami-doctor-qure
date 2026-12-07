import { cn } from '@/lib/utils'
import type { ServiceTileContent, ServiceTone } from '../data/content'

const toneClasses: Record<ServiceTone, string> = {
  surgery: 'border-tile-surgery-line/50 bg-tile-surgery/50',
  insurance: 'border-tile-insurance-line/50 bg-tile-insurance/50',
  records: 'border-tile-records-line/50 bg-tile-records/50',
  prescription: 'border-tile-prescription-line/50 bg-tile-prescription/50',
}

const iconToneClasses: Record<ServiceTone, string> = {
  surgery: 'text-tile-surgery-line',
  insurance: 'text-tile-insurance-line',
  records: 'text-tile-records-line',
  prescription: 'text-tile-prescription-line',
}

export function ServiceTile({ title, description, icon: Icon, tone }: ServiceTileContent) {
  return (
    <li
      className={cn(
        'flex flex-col gap-4 rounded-lg border p-5 shadow-tile transition-transform duration-200 hover:-translate-y-0.5',
        toneClasses[tone]
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-md border border-hairline bg-white">
        <Icon className={cn('size-6', iconToneClasses[tone])} aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-bold text-heading">{title}</h3>
        <p className="text-sm leading-relaxed text-body">{description}</p>
      </div>
    </li>
  )
}
