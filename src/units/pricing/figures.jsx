// Isometric figures the shared IsoFigure has no variant for. Same drawing style and hover/tap host.
import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

// box: [x, y, z, width, depth, height, accent?]  accent 'hover' / 'hover-brand': hidden at rest, rises on hover (grey / orange) while the resting orange boxes fade
const C = Math.cos(Math.PI / 6)
const pt = (x, y, z) => [(x - y) * C, (x + y) / 2 - z]

function Boxes({ boxes, className }) {
  const ref = useRef(null)
  const sorted = [...boxes].sort((a, b) => a[2] - b[2] || a[0] + a[1] - (b[0] + b[1]))
  const all = boxes.flatMap(([x, y, z, w, d, h]) => [pt(x, y + d, z), pt(x + w, y, z), pt(x + w, y + d, z), pt(x, y, z + h), pt(x, y, z)])
  const xs = all.map((p) => p[0])
  const ys = all.map((p) => p[1])
  const [minX, minY] = [Math.min(...xs) - 22, Math.min(...ys) - 24]
  const viewBox = [minX, minY, Math.max(...xs) - minX + 22, Math.max(...ys) - minY + 24].join(' ')

  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]') || svg
    let hover = false
    let tl
    const parts = svg.querySelectorAll('[data-hover]')
    const show = (on) => {
      gsap.to(svg.querySelectorAll('[data-accent]'), { opacity: on ? 0 : 1, duration: 0.4, ease: 'kgInOut', overwrite: true })
      gsap.to(parts, { opacity: on ? 1 : 0, y: on ? 0 : 8, duration: 0.5, ease: 'kgDrift', stagger: 0.08, overwrite: true })
    }
    const enter = () => {
      if (parts.length) return show(true)
      hover = true
      if (tl?.isActive()) return
      tl?.kill()
      const moving = svg.querySelectorAll('[data-accent]')
      tl = gsap
        .timeline({ onComplete: () => hover && tl.restart() })
        .to(moving, { y: -14, duration: 0.65, ease: 'kgInOut', stagger: 0.08 })
        .to(moving, { y: 0, duration: 0.65, ease: 'kgInOut', stagger: 0.08 })
    }
    const leave = () => (parts.length ? show(false) : (hover = false))
    host.addEventListener('mouseenter', enter)
    host.addEventListener('mouseleave', leave)
    return () => {
      host.removeEventListener('mouseenter', enter)
      host.removeEventListener('mouseleave', leave)
      tl?.kill()
    }
  }, [])

  const face = (pts) => pts.map((p) => p.join(',')).join(' ')
  return (
    <svg ref={ref} viewBox={viewBox} aria-hidden="true" className={clsx('h-full w-full overflow-visible', className)} fill="var(--background)" strokeWidth="1">
      {sorted.map(([x, y, z, w, d, h, accent]) => {
        const hidden = typeof accent === 'string'
        const brand = accent === true || accent === 'hover-brand'
        return (
          <g
            key={`${x},${y},${z},${w}`}
            data-accent={accent === true ? '' : undefined}
            data-hover={hidden ? '' : undefined}
            opacity={hidden ? 0 : undefined}
            stroke={brand ? 'var(--brand)' : 'currentColor'}
            strokeOpacity={brand ? 0.9 : 0.46}
          >
            <polygon vectorEffect="non-scaling-stroke" strokeDasharray="2 1.5" points={face([pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)])} />
            <polygon vectorEffect="non-scaling-stroke" points={face([pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x + w, y, z + h)])} />
            <polygon vectorEffect="non-scaling-stroke" points={face([pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)])} />
          </g>
        )
      })}
    </svg>
  )
}

/** one cube per seat in a row (first one orange), capped at 8 */
export function SeatsFigure({ seats }) {
  const n = Math.min(seats, 8)
  return <Boxes boxes={Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * 30, -(i - (n - 1) / 2) * 30, 0, 32, 32, 32, i === 0])} />
}

const PLATE = [
  [0, 0, 0, 90, 90, 3],
  [0, 0, 6, 90, 90, 1, true],
  [14, 20, 3, 9, 32, 5, 'hover'],
  [34, 8, 3, 9, 52, 5, 'hover'],
  [48, 48, 3, 30, 28, 20, 'hover'],
]
export const PlateFigure = () => <Boxes boxes={PLATE} />

const MENU = [
  [0, 0, 0, 90, 90, 4],
  [0, 0, 4, 9, 90, 3, true],
  [0, 0, 4, 45, 90, 3, 'hover-brand'],
  ...[12, 38, 64].map((y) => [9, y, 7, 28, 14, 2, 'hover']),
]
export const MenuFigure = () => <Boxes boxes={MENU} />

const SHEETS = Array.from({ length: 9 }, (_, i) => [i * 26, 0, 0, 3, 81, 110, i === 8])
export const SheetsFigure = () => <Boxes boxes={SHEETS} />

const CAP = [[32, 32, 0, 80, 80, 64], [0, 0, 64, 144, 144, 4, true], [65, 65, 68, 13, 13, 6], [78, 70, 68, 62, 3, 2], [138, 70, 34, 3, 3, 34]]
export const CapFigure = () => <Boxes boxes={CAP} />
