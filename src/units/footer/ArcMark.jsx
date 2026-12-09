import { useEffect, useRef } from 'react'
import { FULL_LOGO, FULL_LOGO_RATIO } from '../../components/Logo'

const MASK = `url(${FULL_LOGO}) center / 100% 100% no-repeat`
const EASE = 0.12 // fraction of the remaining distance covered per frame

/** pointer-driven gradient inside the mark: only CSS variables on one element change, no React renders */
function useGradientFollow(host, glow) {
  useEffect(() => {
    const el = host.current
    const g = glow.current
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const cur = { x: 0.5, y: 0.5 }
    const target = { x: 0.5, y: 0.5 }
    const size = { w: 1, h: 1 }
    let raf = 0
    const paint = () => {
      g.style.setProperty('--kg-x', `${(cur.x * 100).toFixed(2)}%`)
      g.style.setProperty('--kg-y', `${(cur.y * 100).toFixed(2)}%`)
      g.style.setProperty('--kg-px', `${(cur.x * size.w).toFixed(1)}px`)
      g.style.setProperty('--kg-py', `${(cur.y * size.h).toFixed(1)}px`)
      g.style.setProperty('--kg-a', `${(105 + (cur.x - 0.5) * 70 + (cur.y - 0.5) * 40).toFixed(1)}deg`)
    }
    const tick = () => {
      cur.x += (target.x - cur.x) * EASE
      cur.y += (target.y - cur.y) * EASE
      paint()
      raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.0005 ? requestAnimationFrame(tick) : 0
    }
    const aim = (e, snap) => {
      const r = g.getBoundingClientRect()
      size.w = r.width; size.h = r.height
      target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      target.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
      if (still) return
      if (snap) { cur.x = target.x; cur.y = target.y; paint() }
      else if (!raf) raf = requestAnimationFrame(tick)
    }
    const on = (e) => { aim(e, e.type !== 'pointermove'); g.dataset.on = '' }
    const off = () => { delete g.dataset.on }
    const up = (e) => { if (e.pointerType !== 'mouse') off() }
    const opts = { passive: true }
    const evs = [['pointerenter', on], ['pointerdown', on], ['pointermove', on], ['pointerleave', off], ['pointercancel', off], ['pointerup', up]]
    evs.forEach(([n, f]) => el.addEventListener(n, f, opts))
    return () => {
      evs.forEach(([n, f]) => el.removeEventListener(n, f))
      cancelAnimationFrame(raf)
    }
  }, [host, glow])
}

/** big pale full logo (transparent PNG as a mask) with the cursor spotlight clipped to the same silhouette */
export function ArcMark() {
  const ref = useRef(null)
  const glow = useRef(null)
  useGradientFollow(ref, glow)
  return (
    <span ref={ref} className="kg-mark mx-auto mt-24 block w-full max-w-[1040px] lg:mt-32 lg:w-[72%]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 block" style={{ aspectRatio: FULL_LOGO_RATIO }}>
        <span className="absolute inset-0" style={{ background: 'color-mix(in srgb, var(--foreground) 13%, var(--background))', mask: MASK, WebkitMask: MASK }} />
        <span ref={glow} className="kg-glow" style={{ mask: MASK, WebkitMask: MASK }}><i /></span>
      </span>
    </span>
  )
}
