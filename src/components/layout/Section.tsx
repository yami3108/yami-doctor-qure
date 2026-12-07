import type { ReactNode } from 'react'
import { Container } from '@/components/layout/Container'
import { cn } from '@/lib/utils'

type SectionTone = 'default' | 'tint' | 'brand'

interface SectionProps {
  id: string
  labelledBy: string
  tone?: SectionTone
  className?: string
  containerClassName?: string
  children: ReactNode
}

const toneClasses: Record<SectionTone, string> = {
  default: 'bg-background',
  tint: 'rounded-t-3xl bg-section',
  brand: 'rounded-t-3xl bg-primary text-white',
}

export function Section({
  id,
  labelledBy,
  tone = 'default',
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-16 md:py-24', toneClasses[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
