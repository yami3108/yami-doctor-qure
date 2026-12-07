import { useIsFetching } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { scrollToSection } from '@/lib/scroll'

/**
 * Scrolls to the section named in the URL hash on first load, and again once data has
 * settled, because loaded content changes the page height. Stops as soon as the user scrolls.
 */
export function useInitialHashScroll(): void {
  const pendingId = useRef(window.location.hash.slice(1))
  const fetchingCount = useIsFetching()

  useEffect(() => {
    const cancel = () => {
      pendingId.current = ''
    }
    const options = { passive: true, once: true } as const
    window.addEventListener('wheel', cancel, options)
    window.addEventListener('touchstart', cancel, options)
    window.addEventListener('keydown', cancel, { once: true })
    return () => {
      window.removeEventListener('wheel', cancel)
      window.removeEventListener('touchstart', cancel)
      window.removeEventListener('keydown', cancel)
    }
  }, [])

  useEffect(() => {
    const id = pendingId.current
    if (!id) return
    const frame = requestAnimationFrame(() => scrollToSection(id))
    if (fetchingCount === 0) pendingId.current = ''
    return () => cancelAnimationFrame(frame)
  }, [fetchingCount])
}
