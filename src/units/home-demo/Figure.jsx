// Isometric line figures for the bento, drawn to the screenshots. Units are px in a 260px tall box.
// The nearest [data-iso-host] hover plays a lift loop; the running cycle finishes after leave.
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

const K = Math.tan(Math.PI / 6)
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i))

// box: top vertex (x, y), edge a (down-left), edge b (down-right), height h; lift = hover travel
const box = (x, y, a, b, h, accent, lift = 0) => ({ x, y, a, b, h, accent, lift })
const FIGURES = {
  // back to front
  slabs: { width: 252, boxes: [17, 81, 108, 117, 125, 130, 131, 128, 127].map((h, j) => box(93.5 - 16 * (8 - j), 193 - 9.24 * (8 - j) - h, 64, 5, h, j === 8, 14)) },
  stack: { width: 270, boxes: range(4, (i) => box(0, 95 - 21.4 * i, 103.5, 103.5, 13.5, i === 3, 9 * i)) },
  sliders: { width: 257, boxes: range(9, (i) => box(-49 + 19.25 * i, 21 + 11.1 * i, 59, 3.5, 95, i === 8, 14)) },
}

const points = (list) => list.map((p) => p.join(',')).join(' ')

export function Figure({ variant }) {
  const ref = useRef(null)
  const { width, boxes } = FIGURES[variant]

  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]')
    const moving = [...svg.querySelectorAll('[data-lift]')]
    let hover = false
    const tl = gsap
      .timeline({ paused: true, onComplete: () => hover && tl.restart() })
      .to(moving, { y: (i, g) => -g.dataset.lift, duration: 0.65, ease: 'kgInOut', stagger: 0.06 })
      .to(moving, { y: 0, duration: 0.65, ease: 'kgInOut', stagger: 0.06 }, '>-0.1')
    const enter = () => {
      hover = true
      if (!tl.isActive()) tl.restart()
    }
    const leave = () => (hover = false)
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    return () => {
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      tl.revert()
    }
  }, [])

  return (
    <svg ref={ref} viewBox={`${-width / 2} 0 ${width} 260`} aria-hidden="true" className="size-full overflow-visible" fill="var(--background)">
      {boxes.map(({ x, y, a, b, h, accent, lift }, i) => {
        const T = [x, y]
        const L = [x - a, y + a * K]
        const R = [x + b, y + b * K]
        const B = [x - a + b, y + (a + b) * K]
        const low = ([px, py]) => [px, py + h]
        const face = (pts, props) => <polygon points={points(pts)} vectorEffect="non-scaling-stroke" {...props} />
        return (
          <g key={i} data-lift={lift || undefined} stroke={accent ? 'var(--brand)' : 'currentColor'} strokeOpacity={accent ? 0.9 : 0.5}>
            {h > 0 && face([L, B, low(B), low(L)], { strokeDasharray: '2 1.5' })}
            {h > 0 && face([B, R, low(R), low(B)])}
            {face([T, R, B, L], h ? undefined : { strokeDasharray: '3 3' })}
          </g>
        )
      })}
    </svg>
  )
}
