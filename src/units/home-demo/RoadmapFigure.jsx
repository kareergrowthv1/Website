// "Career roadmaps" bento figure: three rising milestones, skills → portfolio → growth, ending at a flag.
// Complete at rest (only the last step orange). While the card is hovered it loops: the picture clears and
// the path is climbed one step at a time; on touch it loops while in view.
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

// top face of each step centred on (x, y); icons are drawn around that point
const STEPS = [
  { name: 'Skills', x: 34, y: 134, icon: 'M-8 5V0M0 5V-5M8 5V-10' },
  { name: 'Portfolio', x: 94, y: 91, icon: 'M-10-9H-3L0-6H10V5H-10Z' },
  { name: 'Growth', x: 154, y: 48, icon: 'M0 2V-32H20L14-25 20-18H0' }, // flag
]
// dashed path from a step to the next one: [x1, y1, x2, y2]
const PATHS = [[50, 122, 76, 103], [110, 79, 136, 60]]

function Step({ name, x, y, icon, accent }) {
  return (
    <g stroke={accent ? 'var(--brand)' : 'currentColor'} strokeOpacity={accent ? 0.9 : 0.5}>
      <path d={`M${x - 26} ${y}L${x} ${y + 15}v7L${x - 26} ${y + 7}Z`} strokeDasharray="2 1.5" />
      <path d={`M${x} ${y + 15}L${x + 26} ${y}v7L${x} ${y + 22}Z`} />
      <path d={`M${x - 26} ${y}L${x} ${y - 15} ${x + 26} ${y} ${x} ${y + 15}Z`} />
      <path d={icon} transform={`translate(${x} ${y})`} fill="none" />
      <text x={x} y={y + 38} textAnchor="middle" stroke="none" className={accent ? 'fill-brand' : 'fill-foreground-muted'}>
        {name}
      </text>
    </g>
  )
}

export function RoadmapFigure() {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]')
    const all = (name) => svg.querySelectorAll(`[data-${name}]`)
    const steps = all('step')
    const hits = all('hit') // orange copies of the steps; the last one is lit at rest
    const paths = all('path')
    const dot = all('dot')
    const win = hits[2]

    // every tween states both ends and one pass starts and ends on the rest picture, so the repeat is seamless
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 })
    const tween = (el, from, to, at, duration = 0.3) => tl.fromTo(el, from, { duration, immediateRender: false, ...to }, at)
    const show = (el, at, duration = 0.2) => tween(el, { opacity: 0 }, { opacity: 1 }, at, duration)
    const hide = (el, at, duration = 0.2) => tween(el, { opacity: 1 }, { opacity: 0 }, at, duration)
    const rise = (i, at) => tween(steps[i], { opacity: 0, y: 10 }, { opacity: 1, y: 0, ease: 'power2.out' }, at, 0.35)
    // the path draws towards the next step with an orange dot at its tip
    const climb = (i, at) => {
      const [x1, y1, x2, y2] = PATHS[i]
      tween(paths[i], { attr: { x2: x1, y2: y1 } }, { attr: { x2, y2 }, ease: 'power1.inOut' }, at, 0.45)
      tl.set(paths[i], { opacity: 1 }, at)
      tween(dot, { attr: { cx: x1, cy: y1 } }, { attr: { cx: x2, cy: y2 }, ease: 'power1.inOut' }, at, 0.45)
      tl.set(dot, { opacity: 1 }, at).set(dot, { opacity: 0 }, at + 0.45)
    }

    // clear
    tween(steps, { opacity: 1, y: 0 }, { opacity: 0, y: 0 }, 0, 0.25)
    hide([...paths, win], 0, 0.25)
    // 1: skills, 2: portfolio, each orange while it is the current step
    show(hits[0], 0.3, 0.01)
    rise(0, 0.35)
    hide(hits[0], 1.2)
    climb(0, 1.15)
    show(hits[1], 1.55, 0.01)
    rise(1, 1.6)
    hide(hits[1], 2.45)
    climb(1, 2.4)
    // 3: growth rises grey, then turns orange
    rise(2, 2.85)
    show(win, 3.3, 0.35)

    let settle, io
    const play = () => {
      settle?.progress(1).kill()
      tl.restart()
    }
    const enter = (e) => e.pointerType !== 'touch' && play()
    const leave = (e) => {
      if (e.pointerType === 'touch') return
      tl.pause()
      settle = gsap
        .timeline({ defaults: { duration: 0.5, ease: 'power2.out' } })
        .to([hits[0], hits[1], ...dot], { opacity: 0 }, 0)
        .to(steps, { opacity: 1, y: 0 }, 0)
        .to([...paths, win], { opacity: 1 }, 0)
        .to(paths, { attr: { x2: (i) => PATHS[i][2], y2: (i) => PATHS[i][3] } }, 0)
    }
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    if (window.matchMedia('(hover: none)').matches) {
      io = new IntersectionObserver(([e]) => (e.intersectionRatio >= 0.6 ? tl.play() : !e.isIntersecting && tl.pause()), { threshold: [0, 0.6] })
      io.observe(svg)
    }
    return () => {
      io?.disconnect()
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      settle?.kill()
      tl.kill()
    }
  }, [])

  return (
    <svg
      ref={ref}
      viewBox="0 10 188 166"
      role="img"
      aria-label="A career roadmap climbing from skills to portfolio to growth."
      className="size-full overflow-visible text-[13px] xl:text-[10px] [&_*]:[vector-effect:non-scaling-stroke]"
      fill="var(--background)"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      {PATHS.map(([x1, y1, x2, y2]) => (
        <line key={x1} data-path="" x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity={0.5} strokeDasharray="3 3" />
      ))}
      {STEPS.map((step, i) => (
        <g key={step.name} data-step="">
          <Step {...step} />
          <g data-hit="" opacity={i === 2 ? 1 : 0}>
            <Step {...step} accent />
          </g>
        </g>
      ))}
      <circle data-dot="" cx={50} cy={122} r={3} fill="var(--brand)" stroke="none" opacity={0} />
    </svg>
  )
}
