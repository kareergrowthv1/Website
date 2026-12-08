import { useEffect, useState, useSyncExternalStore } from 'react'

const RM = '(prefers-reduced-motion: reduce)'
export const reducedMotion = () => window.matchMedia(RM).matches

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
  )
}
export const useReducedMotion = () => useMediaQuery(RM)

/** true while the element is within rootMargin of the viewport (use it to pause loops/canvases) */
export function useInView(ref, rootMargin = '200px') {
  const [inView, set] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, rootMargin])
  return inView
}
