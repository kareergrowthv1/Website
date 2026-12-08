// "AI interviews" bento figure: video interview → four rounds → instant report, in the style of ShortlistFigure.
// Complete at rest (only the report orange). While the card is hovered it loops: the picture clears and
// rebuilds step by step with the orange following; on touch it loops while in view.
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

// icons are drawn around 0,0 inside a round tile
const ROUNDS = [
  ['Communication', 'M-8-7H8V3H-1L-5 7V3H-8Z'],
  ['Technical', 'M-4-5l-5 5 5 5M4-5l5 5-5 5M2-7l-4 14'],
  ['HR', 'M-8-3H8V7H-8ZM-3-3V-6H3V-3M-8 1H8'],
  ['Aptitude', 'M-3 3C-8 0-7-8 0-8S8 0 3 3V5H-3ZM-2 8H2'],
]
const TILE_Y = [8, 48, 88, 128]
const BARS = [[90, 26], [97, 18], [104, 22]] // y, width
const person = (x, y, s) => `M${x - 3.5 * s} ${y}a${3.5 * s} ${3.5 * s} 0 1 0 ${7 * s} 0a${3.5 * s} ${3.5 * s} 0 1 0 ${-7 * s} 0M${x - 7 * s} ${y + 11 * s}a${7 * s} ${6 * s} 0 0 1 ${14 * s} 0`

const Arrow = ({ x, to }) => {
  const paths = (
    <>
      <path d={`M${x} 83H${to}`} strokeDasharray="3 3" />
      <path d={`M${to - 4} 79l4 4-4 4`} />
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

// round tile (dashed left face), its icon and its name
function Round({ y, name, icon, accent }) {
  const colour = accent ? 'var(--brand)' : 'currentColor'
  return (
    <g stroke={colour} strokeOpacity={accent ? 0.9 : 0.5}>
      <path d={`M90 ${y}l-5 4v28l5-4`} strokeDasharray="2 1.5" />
      <path d={`M85 ${y + 32}h28l5-4`} />
      <rect x={90} y={y} width={28} height={28} />
      <path d={icon} transform={`translate(104 ${y + 14})`} fill="none" />
      <text x={123} y={y + 18.5} stroke="none" className={accent ? 'fill-brand' : 'fill-foreground-muted'}>
        {name}
      </text>
    </g>
  )
}

function Sheet({ accent }) {
  return (
    <g stroke={accent ? 'var(--brand)' : 'currentColor'} strokeOpacity={accent ? 0.9 : 0.5}>
      <path d="M246 52l-5 4v60l5-4" strokeDasharray="2 1.5" />
      <path d="M241 116h40l5-4" />
      <path d="M246 52H276L286 62V112H246Z" />
      <path d="M276 52V62H286" fill="none" />
    </g>
  )
}

const Bar = ({ y, w, accent }) => <path data-bar="" d={`M253 ${y}h${w}`} stroke={accent ? 'var(--brand)' : 'currentColor'} strokeOpacity={accent ? 0.9 : 0.5} strokeWidth={3} />

export function InterviewFigure() {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]')
    const all = (name) => svg.querySelectorAll(`[data-${name}]`)
    const screen = all('screen')
    const lit = all('lit') // orange copy of the interviewer
    const links = all('link')
    const arrows = all('arrow') // orange copies of the arrows
    const rounds = all('round')
    const hits = all('hit') // orange copies of the rounds
    const done = all('done')
    const sheet = all('sheet')
    const bars = all('bar')
    const win = all('win') // the only one lit at rest
    const dot = all('dot')

    // every tween states both ends and one pass starts and ends on the rest picture, so the repeat is seamless
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 })
    const tween = (el, from, to, at, duration = 0.3) => tl.fromTo(el, from, { duration, immediateRender: false, ...to }, at)
    const show = (el, at, duration = 0.2) => tween(el, { opacity: 0 }, { opacity: 1 }, at, duration)
    const hide = (el, at, duration = 0.2) => tween(el, { opacity: 1 }, { opacity: 0 }, at, duration)
    const travel = (i, from, to, at) => {
      tween(dot, { attr: { cx: from } }, { attr: { cx: to }, ease: 'power1.inOut' }, at, 0.45)
      tl.set(dot, { opacity: 1 }, at).set(dot, { opacity: 0 }, at + 0.45)
      show(links[i], at)
      show(arrows[i], at)
      hide(arrows[i], at + 0.55)
    }
    const origin = { svgOrigin: '36 83' }

    // clear
    hide([...links, ...done, ...win], 0, 0.25)
    tween(screen, { opacity: 1, scale: 1, ...origin }, { opacity: 0, scale: 1, ...origin }, 0, 0.25)
    tween(rounds, { opacity: 1, x: 0 }, { opacity: 0, x: 0 }, 0, 0.25)
    hide(sheet, 0, 0.25)
    // 1: the interview starts
    show(lit, 0.25, 0.01)
    tween(screen, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, ease: 'power2.out' }, 0.3, 0.4)
    travel(0, 68, 82, 0.9)
    hide(lit, 1.2)
    // 2: four rounds, one at a time; each is orange while it runs and gets a check when done
    rounds.forEach((round, i) => {
      const at = 1.3 + i * 0.65
      show(hits[i], at, 0.01)
      tween(round, { opacity: 0, x: -8 }, { opacity: 1, x: 0, ease: 'power2.out' }, at)
      show(done[i], at + 0.45)
      hide(hits[i], at + 0.5)
    })
    // 3: report
    travel(1, 235, 242, 3.95)
    show(sheet, 4.4)
    tween(bars, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, stagger: 0.12, ease: 'power2.out' }, 4.55)
    show(win, 5.15, 0.35)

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
        .to([...lit, ...arrows, ...hits, ...dot], { opacity: 0 }, 0)
        .to([...links, ...done, ...sheet, ...win], { opacity: 1 }, 0)
        .to(screen, { opacity: 1, scale: 1 }, 0)
        .to(rounds, { opacity: 1, x: 0 }, 0)
        .to(bars, { scaleX: 1 }, 0)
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
      viewBox="0 0 298 166"
      role="img"
      aria-label="An AI video interview runs four rounds, Communication, Technical, HR and Aptitude, and returns an instant report."
      className="size-full overflow-visible text-[13px] xl:text-[11px] [&_*]:[vector-effect:non-scaling-stroke]"
      fill="var(--background)"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      {/* video call: interviewer, with the candidate in the corner */}
      <g data-screen="">
        <g strokeOpacity={0.5}>
          <path d="M12 58l-5 4v50l5-4" strokeDasharray="2 1.5" />
          <path d="M7 112h52l5-4" />
          <rect x={12} y={58} width={52} height={50} />
          <rect x={45} y={90} width={15} height={14} />
          <path d={person(52.5, 95, 0.6)} fill="none" />
          <path d={person(32, 76, 1.5)} fill="none" />
        </g>
        <path data-lit="" d={person(32, 76, 1.5)} fill="none" stroke="var(--brand)" opacity={0} />
        {/* AI mark */}
        <path d="M54 62q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z" fill="none" strokeOpacity={0.9} />
      </g>

      <Arrow x={68} to={82} />

      {ROUNDS.map(([name, icon], i) => (
        <g key={name}>
          <g data-round="">
            <Round y={TILE_Y[i]} name={name} icon={icon} />
            <g data-hit="" opacity={0}>
              <Round y={TILE_Y[i]} name={name} icon={icon} accent />
            </g>
          </g>
          <path data-done="" d={`M223 ${TILE_Y[i] + 14}l3 3 6-7`} fill="none" strokeOpacity={0.95} />
        </g>
      ))}

      <Arrow x={235} to={243} />
      <circle data-dot="" cx={68} cy={83} r={3} fill="var(--brand)" stroke="none" opacity={0} />

      {/* instant report */}
      <g data-sheet="" transform="translate(7 0)">
        <Sheet />
        <circle cx={266} cy={73} r={9} fill="none" strokeOpacity={0.5} />
        {BARS.map(([y, w]) => (
          <Bar key={y} y={y} w={w} />
        ))}
        <g data-win="">
          <Sheet accent />
          <circle cx={266} cy={73} r={9} fill="none" stroke="var(--brand)" />
          <path d="M262 73l3 3 6-6" fill="none" stroke="var(--brand)" strokeWidth={1.5} />
          {BARS.map(([y, w]) => (
            <Bar key={y} y={y} w={w} accent />
          ))}
        </g>
      </g>

      <g className="fill-foreground-muted" stroke="none" textAnchor="middle">
        <text x={36} y={134}>AI interview</text>
        <text x={271} y={134}>Report</text>
      </g>
    </svg>
  )
}
