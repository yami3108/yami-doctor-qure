import { Stethoscope } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LogoProps {
  tone?: 'brand' | 'light'
  className?: string
}

export function Logo({ tone = 'brand', className }: LogoProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-xl font-bold tracking-tight',
        tone === 'brand' ? 'text-primary' : 'text-white',
        className
      )}
    >
      <Stethoscope className="size-7" strokeWidth={2.2} aria-hidden="true" />
      Doctor Qure
    </span>
  )
}
