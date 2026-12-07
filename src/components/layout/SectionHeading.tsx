import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-6 md:mb-14',
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'items-center')}>
        <p className="text-eyebrow">{eyebrow}</p>
        <h2 id={id} className="text-title">
          {title}
        </h2>
        {description ? <p className="text-base text-body md:text-lg">{description}</p> : null}
      </div>
      {action}
    </div>
  )
}
