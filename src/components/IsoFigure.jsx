// Isometric line-art boxes (our own drawings). The figure animates while the nearest
// [data-iso-host] ancestor (or the figure itself) is hovered or was last tapped; the cycle finishes after leave.
import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../lib/gsap'
import { reducedMotion } from '../lib/motion'

// box: [x, y, z, width, depth, height, accent?]  accent 'inner': hidden at rest, floats out of the opened box
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const FIGURES = {
  towers: [[0, 0, 0, 40, 40, 40], [50, 0, 0, 40, 40, 90], [100, 0, 0, 40, 40, 60], [60, 10, 90, 20, 20, 20, 1]],
  grid: range(9, (i) => [(i % 3) * 46, Math.floor(i / 3) * 46, 0, 40, 40, i === 4 ? 36 : 8, i === 4]),
  trio: range(3, (i) => [i * 62, 0, 0, 44, 44, 44, i === 1]),
  slabs: range(9, (i) => [i * 20, 0, 0, 8, 60, [40, 62, 50, 80, 58, 72, 46, 66, 90][i], i === 8]),
  sliders: range(9, (i) => [0, i * 18, 0, 70, 7, 20 + ((i * 37) % 55), i === 8]),
  stack: range(4, (i) => [0, 0, i * 24, 100, 100, 10, i === 3]),
  cube: [[0, 0, 0, 110, 110, 3], [31, 31, 27, 48, 48, 48, 1]], // small cube floating over a thin plate
  pair: [[0, 0, 0, 56, 56, 56, 1], [70, 0, 0, 56, 56, 56]],
  tile: [[0, 0, 0, 90, 90, 8, 1]],
  box: [[0, 0, 0, 80, 80, 56], [10, 36, 60, 22, 22, 22, 'inner'], [36, 10, 60, 22, 22, 22, 'inner'], [46, 46, 60, 22, 22, 22, 'inner'], [0, 0, 68, 80, 80, 8, 1]],
  cluster: [[0, 0, 0, 40, 40, 40], [42, 0, 0, 40, 40, 40], [0, 42, 0, 40, 40, 40], [42, 42, 0, 40, 40, 40], [0, 0, 42, 40, 40, 30, 1]],
  pyramid: [...range(4, (i) => [i * 10, i * 10, i * 12, 100 - i * 20, 100 - i * 20, 9]), [38, 38, 48, 24, 24, 24, 1]],
  row: [...range(3, (i) => [i * 54, 0, 0, 46, 46, 3]), [11, 11, 18, 24, 24, 24, 1]],
  steps: range(4, (i) => [i * 34, 0, 0, 30, 50, 18 + i * 20, i === 3]),
}
export const ISO_VARIANTS = Object.keys(FIGURES)

const C = Math.cos(Math.PI / 6)
const pt = (x, y, z) => [(x - y) * C, (x + y) / 2 - z]
const poly = (pts) => pts.map((p) => p.join(',')).join(' ')

export function IsoFigure({ variant = 'cube', className }) {
  const ref = useRef(null)
  const wire = variant === 'cube' // see-through accent, dashes on the left face instead of the top
  const boxes = [...FIGURES[variant]].sort((a, b) => a[2] - b[2] || a[0] + a[1] - (b[0] + b[1]))
  const all = boxes.flatMap(([x, y, z, w, d, h]) => [pt(x, y + d, z), pt(x + w, y, z), pt(x + w, y + d, z), pt(x, y, z + h)])
  const xs = all.map((p) => p[0])
  const ys = all.map((p) => p[1])
  const [minX, minY] = [Math.min(...xs) - 4, Math.min(...ys) - 20]
  const viewBox = [minX, minY, Math.max(...xs) - minX + 4, Math.max(...ys) - minY + 4].join(' ')

  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]') || svg
    const moving = svg.querySelectorAll('[data-accent]')
    const inner = svg.querySelectorAll('[data-inner]')
    let hover = false
    const tl = gsap.timeline({ paused: true, defaults: { duration: 0.65, ease: 'kgInOut' }, onComplete: () => hover && tl.restart() })
    if (variant === 'trio') {
      const all = svg.querySelector('[data-all]')
      tl.to(all, { scale: 1.3, transformOrigin: '50% 50%' }).to(all, { scale: 1 }, '+=0.4')
    } else if (variant === 'box') {
      tl.to(moving, { y: -48 }, 0)
        .fromTo(inner, { y: 30, opacity: 0 }, { y: -10, opacity: 1, stagger: 0.08, immediateRender: false }, 0.15)
        .to(inner, { y: 30, opacity: 0, stagger: 0.06 }, '+=0.4')
        .to(moving, { y: 0 }, '<0.2')
    } else {
      tl.to(moving, { y: -14, stagger: 0.08 }).to(moving, { y: 0, stagger: 0.08 })
    }
    const enter = () => {
      hover = true
      if (!tl.isActive()) tl.restart()
    }
    const leave = () => (hover = false)
    host.addEventListener('mouseenter', enter)
    host.addEventListener('mouseleave', leave)
    return () => {
      host.removeEventListener('mouseenter', enter)
      host.removeEventListener('mouseleave', leave)
      tl.kill()
    }
  }, [variant])

  return (
    <svg ref={ref} viewBox={viewBox} aria-hidden="true" className={clsx('h-full w-full overflow-visible', className)} fill="var(--background)" strokeWidth="1" strokeLinejoin="round">
      <g data-all="">
        {boxes.map(([x, y, z, w, d, h, kind], i) => {
          const t = z + h
          const inner = kind === 'inner'
          const accent = !inner && kind
          return (
            <g key={i} data-accent={accent ? '' : undefined} data-inner={inner ? '' : undefined} opacity={inner ? 0 : undefined} stroke={accent ? 'var(--brand)' : 'currentColor'} strokeOpacity={accent ? 0.9 : 0.46} fill={wire && accent ? 'none' : undefined}>
              <polygon vectorEffect="non-scaling-stroke" strokeDasharray={wire ? '2 1.5' : undefined} points={poly([pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, t), pt(x, y + d, t)])} />
              <polygon vectorEffect="non-scaling-stroke" points={poly([pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d, t), pt(x + w, y, t)])} />
              <polygon vectorEffect="non-scaling-stroke" strokeDasharray={wire || accent ? undefined : '2 1.5'} points={poly([pt(x, y, t), pt(x + w, y, t), pt(x + w, y + d, t), pt(x, y + d, t)])} />
            </g>
          )
        })}
      </g>
    </svg>
  )
}
