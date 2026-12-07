import type { ComponentProps, MouseEvent } from 'react'
import { scrollToSection } from '@/lib/scroll'

interface AnchorLinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  sectionId: string
}

export function AnchorLink({ sectionId, onClick, children, ...props }: AnchorLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    event.preventDefault()
    scrollToSection(sectionId)
  }
  

  return (
    <a href={`#${sectionId}`} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
