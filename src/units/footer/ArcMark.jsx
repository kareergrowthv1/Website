import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { MarkSvg, drawArcs } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

/** two stacked passes (data-pass is what drawArcs animates): `under` draws first, `over` covers it.
 *  viewBox starts at the mark's left edge so it stays flush with the column. */
export function Arcs({ className, under = 'var(--foreground)', over = 'var(--foreground)' }) {
  return <MarkSvg passes={[['brand', under], ['fg', over]]} viewBox="58 0 255 129" className={clsx('block', className)} />
}

/** big grey mark: hidden while still below the viewport, redrawn each time they scroll into view from there */
export function ArcMark() {
  const ref = useRef(null)
  useEffect(() => {
    if (reducedMotion()) return
    const el = ref.current
    const paths = el.querySelectorAll('path')
    let armed = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (armed) drawArcs(el)
          armed = false
        } else if (e.boundingClientRect.top > 0 && !armed) {
          gsap.killTweensOf(paths)
          gsap.set(paths, { strokeDashoffset: 1 })
          armed = true
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      gsap.killTweensOf(paths)
      gsap.set(paths, { strokeDashoffset: 0 })
    }
  }, [])
  return (
    <span ref={ref} aria-hidden="true" className="mt-auto block w-1/2 pt-32 lg:w-full">
      <Arcs className="h-auto w-full" over="color-mix(in srgb, var(--foreground) 10%, var(--background))" />
    </span>
  )
}
