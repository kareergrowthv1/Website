// Shared pieces for the feature-box figures, taken from ShortlistFigure / InterviewFigure.
// A figure is complete at rest (only the end of the story orange). While its card ([data-iso-host]) is hovered the
// picture clears and rebuilds step by step with the orange following; on touch it loops while in view.
import { useEffect, useRef } from 'react'
import { gsap } from '../../../lib/gsap'
import { reducedMotion } from '../../../lib/motion'

// ---------------------------------------------------------------- hover loop

// `build(t)` fills a paused, repeating timeline; returns the ref for <Fig>. Only animate through `t`, so that leaving
// the card can put every touched value back to what the markup draws.
export function useHoverLoop(build) {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]')
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 })
    const rest = new Map() // element -> its values in the rest picture, read before anything is animated

    const remember = (targets, vars) => {
      for (const el of gsap.utils.toArray(targets)) {
        if (!rest.has(el)) rest.set(el, {})
        const r = rest.get(el)
        for (const key in vars) {
          if (key === 'attr') for (const a in vars.attr) (r.attr ??= {})[a] ??= el.getAttribute(a)
          else if (key !== 'svgOrigin' && key !== 'transformOrigin') r[key] ??= gsap.getProperty(el, key === 'scale' ? 'scaleX' : key)
        }
      }
    }
    // every tween states both ends and one pass starts and ends on the rest picture, so the repeat is seamless
    const tween = (el, from, to, at, duration = 0.3) => {
      remember(el, from)
      tl.fromTo(el, from, { duration, immediateRender: false, ...to }, at)
    }
    const show = (el, at, duration = 0.2) => tween(el, { opacity: 0 }, { opacity: 1 }, at, duration)
    const hide = (el, at, duration = 0.2) => tween(el, { opacity: 1 }, { opacity: 0 }, at, duration)
    const flash = (el, at, until) => {
      show(el, at)
      hide(el, until)
    }
    const enter = (el, at, from = { y: 8 }, duration = 0.3) => {
      const to = Object.fromEntries(Object.keys(from).map((k) => [k, k.startsWith('scale') ? 1 : 0]))
      tween(el, { opacity: 0, ...from }, { opacity: 1, ...to, ease: 'power2.out' }, at, duration)
    }
    const grow = (el, at, duration = 0.3, stagger = 0.09) =>
      tween(el, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, stagger, ease: 'power2.out' }, at, duration)
    const travel = (dot, [x1, y1], [x2, y2], at, duration = 0.45) => {
      tween(dot, { attr: { cx: x1, cy: y1 } }, { attr: { cx: x2, cy: y2 }, ease: 'power1.inOut' }, at, duration)
      remember(dot, { opacity: 0 })
      tl.set(dot, { opacity: 1 }, at).set(dot, { opacity: 0 }, at + duration)
    }
    const all = (name) => [...svg.querySelectorAll(`[data-${name}]`)]

    build({ tl, svg, all, tween, show, hide, flash, enter, grow, travel })

    let settle, io
    const play = () => {
      settle?.progress(1).kill()
      tl.restart()
    }
    const over = (e) => e.pointerType !== 'touch' && play()
    const leave = (e) => {
      if (e.pointerType === 'touch') return
      tl.pause()
      settle = gsap.timeline({ defaults: { duration: 0.5, ease: 'power2.out' } })
      for (const [el, vars] of rest) settle.to(el, vars, 0)
    }
    host.addEventListener('pointerenter', over)
    host.addEventListener('pointerleave', leave)
    if (window.matchMedia('(hover: none)').matches) {
      io = new IntersectionObserver(([e]) => (e.intersectionRatio >= 0.6 ? tl.play() : !e.isIntersecting && tl.pause()), { threshold: [0, 0.6] })
      io.observe(svg)
    }
    return () => {
      io?.disconnect()
      host.removeEventListener('pointerenter', over)
      host.removeEventListener('pointerleave', leave)
      settle?.kill()
      tl.kill()
    }
  }, [])

  return ref
}

// ---------------------------------------------------------------- line art

// the frame every figure sits in; standard canvas is 300 x 166
export function Fig({ ref, label, viewBox = '0 0 300 166', children }) {
  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className="size-full overflow-visible text-[13px] xl:text-[11px] [&_*]:[vector-effect:non-scaling-stroke]"
      fill="var(--background)"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

// grey line work, or the orange accent
export const ink = (accent) => ({ stroke: accent ? 'var(--brand)' : 'currentColor', strokeOpacity: accent ? 0.9 : 0.5 })

// flat card with a dashed left face and a bottom face
export function Slab({ x, y, w, h, accent, children }) {
  return (
    <g {...ink(accent)}>
      <path d={`M${x} ${y}l-5 4v${h}l5-4`} strokeDasharray="2 1.5" />
      <path d={`M${x - 5} ${y + h + 4}h${w}l5-4`} />
      <rect x={x} y={y} width={w} height={h} />
      {children}
    </g>
  )
}

// document with a folded corner
export function Sheet({ x, y, w, h, accent, children }) {
  return (
    <g {...ink(accent)}>
      <path d={`M${x} ${y}l-5 4v${h}l5-4`} strokeDasharray="2 1.5" />
      <path d={`M${x - 5} ${y + h + 4}h${w}l5-4`} />
      <path d={`M${x} ${y}H${x + w - 10}L${x + w} ${y + 10}V${y + h}H${x}Z`} />
      <path d={`M${x + w - 10} ${y}v10h10`} fill="none" />
      {children}
    </g>
  )
}

// head and shoulders; (x, y) is the centre of the head, s scales it
export const person = (x, y, s = 1) =>
  `M${x - 3.5 * s} ${y}a${3.5 * s} ${3.5 * s} 0 1 0 ${7 * s} 0a${3.5 * s} ${3.5 * s} 0 1 0 ${-7 * s} 0M${x - 7 * s} ${y + 11 * s}a${7 * s} ${6 * s} 0 0 1 ${14 * s} 0`

// four-point AI mark centred on (x, y)
export const spark = (x, y) => `M${x} ${y - 6}q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z`

export const Check = ({ x, y, accent, ...rest }) => (
  <path d={`M${x - 4} ${y}l3 3 6-7`} fill="none" stroke={accent ? 'var(--brand)' : 'currentColor'} strokeOpacity={0.95} strokeWidth={1.5} {...rest} />
)

// horizontal dashed arrow: [data-link] is the whole arrow, [data-arrow] its orange copy (hidden at rest)
export function Arrow({ x, y, to }) {
  const paths = (
    <>
      <path d={`M${x} ${y}H${to}`} strokeDasharray="3 3" />
      <path d={`M${to - 4} ${y - 4}l4 4-4 4`} />
    </>
  )
  return (
    <g data-link="" fill="none">
      <g strokeOpacity={0.5}>{paths}</g>
      <g data-arrow="" stroke="var(--brand)" opacity={0}>
        {paths}
      </g>
    </g>
  )
}

// the orange dot for t.travel (hidden at rest)
export const Dot = () => <circle data-dot="" r={3} fill="var(--brand)" stroke="none" opacity={0} />

export const Label = ({ x, y, accent, anchor = 'middle', children }) => (
  <text x={x} y={y} textAnchor={anchor} stroke="none" className={accent ? 'fill-brand' : 'fill-foreground-muted'}>
    {children}
  </text>
)

// ---------------------------------------------------------------- placeholder, until a box has its own drawing

export function Placeholder({ label }) {
  const ref = useHoverLoop((t) => {
    t.hide(t.all('lit'), 0)
    t.show(t.all('lit'), 0.4)
  })
  return (
    <Fig ref={ref} label={label}>
      <Sheet x={122} y={38} w={56} h={84} />
      <g data-lit="">
        <Sheet x={122} y={38} w={56} h={84} accent />
      </g>
    </Fig>
  )
}
