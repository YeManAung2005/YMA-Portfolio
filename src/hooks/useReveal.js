import { useEffect, useRef, useState } from 'react'

/**
 * Lightweight IntersectionObserver hook for smooth scroll-triggered reveals.
 * Falls back immediately to visible when reduced motion is preferred or IO is unavailable.
 */
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    if (!('IntersectionObserver' in window)) return true
    return false
  })

  useEffect(() => {
    const el = ref.current
    if (!el || isVisible) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(el)
            break
          }
        }
      },
      {
        threshold: options.threshold ?? 0.06,
        rootMargin: options.rootMargin ?? '0px 0px -20px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible, options.threshold, options.rootMargin])

  return { ref, isVisible }
}
