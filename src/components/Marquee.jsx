import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../lib/gsap'
import { reducedMotion } from '../lib/motion'

/** endless horizontal loop. speed px/s (or duration s). slowOnHover eases to a stop. Children are rendered twice */
export function Marquee({ speed = 50, duration, slowOnHover, repeat = 1, className, children }) {
  const track = useRef(null)
  useEffect(() => {
    const el = track.current
    if (reducedMotion()) return
    let anim, rate
    const start = () => {
      const at = anim?.currentTime || 0
      anim?.cancel()
      const half = el.scrollWidth / 2
      anim = el.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-half}px)` }], { duration: (duration || half / speed) * 1000, iterations: Infinity })
      anim.currentTime = at
    }
    const ro = new ResizeObserver(start)
    ro.observe(el.firstElementChild)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? anim?.play() : anim?.pause()))
    io.observe(el.parentElement)
    const to = (v, d) => {
      const p = { r: anim.playbackRate }
      rate?.kill()
      rate = gsap.to(p, { r: v, duration: d, ease: 'power3.out', onUpdate: () => (anim.playbackRate = p.r) })
    }
    const enter = () => slowOnHover && to(0, 0.6)
    const leave = () => slowOnHover && to(1, 0.9)
    el.parentElement.addEventListener('pointerenter', enter)
    el.parentElement.addEventListener('pointerleave', leave)
    return () => {
      ro.disconnect()
      io.disconnect()
      rate?.kill()
      anim?.cancel()
      el.parentElement?.removeEventListener('pointerenter', enter)
      el.parentElement?.removeEventListener('pointerleave', leave)
    }
  }, [speed, duration, slowOnHover])

  const half = Array.from({ length: repeat }, (_, i) => <div key={i} className="flex shrink-0 items-center">{children}</div>)
  return (
    <div className={clsx('overflow-hidden', className)}>
      <div ref={track} className="flex w-max">
        <div className="flex shrink-0">{half}</div>
        <div className="flex shrink-0" aria-hidden="true" inert>{half}</div>
      </div>
    </div>
  )
}
