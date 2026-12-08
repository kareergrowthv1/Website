// Line-art figures (the site's public drawings, stored as polygon points). The hover motion is our own:
// the accent shapes slide along the plank and back; the cycle finishes after the pointer leaves.
import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import figures from './data/_figures.json'

export const hasFigure = (name) => name in figures.idx

/** distance (svg units) along the plank axis */
export const along = (d) => ({ x: d * 0.866, y: d * 0.5 })

export function Figure({ name, className, hover = true }) {
  const ref = useRef(null)
  const data = figures.uniq[figures.idx[name]]

  useEffect(() => {
    const svg = ref.current
    if (!svg || !hover || reducedMotion()) return
    const host = svg.closest('[data-iso-host]') || svg
    const moving = svg.querySelectorAll('[data-accent]')
    let over = false
    const tl = gsap
      .timeline({ paused: true, onComplete: () => over && tl.restart() })
      .to(moving, { ...along(56), duration: 0.65, ease: 'kgInOut', stagger: 0.06 })
      .to(moving, { x: 0, y: 0, duration: 0.65, ease: 'kgInOut', stagger: 0.06 })
    const enter = () => {
      over = true
      if (!tl.isActive()) tl.restart()
    }
    const leave = () => (over = false)
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    return () => {
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      tl.revert()
    }
  }, [name, hover])

  if (!data) return null
  const groups = []
  for (const p of data[1]) (groups[p[5]] ||= []).push(p)
  return (
    <svg ref={ref} viewBox={data[0]} aria-hidden="true" className={clsx('h-full w-full overflow-visible text-foreground', className)}>
      {groups.filter(Boolean).map((g, i) => (
        <g key={i} data-accent={g[0][3] ? '' : undefined} className={g[0][3] ? 'text-brand' : undefined}>
          {g.map(([points, opacity, dash, , filled], j) => (
            <polygon key={j} points={points} fill={filled ? 'var(--background)' : 'none'} stroke="currentColor" strokeOpacity={opacity} strokeDasharray={dash || undefined} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      ))}
    </svg>
  )
}
