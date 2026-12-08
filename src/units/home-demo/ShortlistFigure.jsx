// "Shortlists" bento figure: job description → AI screening → ranked shortlist, in the line style of Figure.jsx.
// Complete at rest (only the top candidate orange). While the card is hovered it loops: the picture clears and
// rebuilds left to right with the orange following the story; on touch it loops while in view.
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

const ROWS_Y = [42, 82, 122]
const points = (list) => list.map((p) => p.join(',')).join(' ')

// profile card: a flat slab (dashed left face, as in Figure.jsx) with an avatar and two lines
function Profile({ x, y, w, accent }) {
  return (
    <g stroke={accent ? 'var(--brand)' : 'currentColor'} strokeOpacity={accent ? 0.9 : 0.5}>
      <polygon points={points([[x, y], [x - 5, y + 4], [x - 5, y + 34], [x, y + 30]])} strokeDasharray="2 1.5" />
      <polygon points={points([[x, y + 30], [x - 5, y + 34], [x + w - 5, y + 34], [x + w, y + 30]])} />
      <rect x={x} y={y} width={w} height={30} />
      <circle cx={x + 13} cy={y + 11} r={4} fill="none" />
      <path d={`M${x + 6} ${y + 24}a7 6 0 0 1 14 0`} fill="none" />
      <path d={`M${x + 27} ${y + 11}h28M${x + 27} ${y + 19}h18`} />
    </g>
  )
}

const Arrow = ({ x, to }) => {
  const paths = (
    <>
      <path d={`M${x} 96H${to}`} strokeDasharray="3 3" />
      <path d={`M${to - 5} 91l5 5-5 5`} />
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

export function ShortlistFigure() {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]')
    const all = (name) => svg.querySelectorAll(`[data-${name}]`)
    const lines = all('jd') // grey line + orange copy, drawn together
    const lit = all('jdlit')
    const links = all('link') // the whole arrows
    const arrows = all('arrow') // their orange copies
    const cards = all('card')
    const hits = all('hit') // orange copies of the cards
    const lens = all('lens')
    const ranked = [...all('row')].reverse() // DOM order is rank 3, 2, 1
    const win = all('win')
    const nums = all('num')
    const dot = all('dot')

    // every tween states both ends and one pass starts and ends on the rest picture, so the repeat is seamless
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 })
    const tween = (el, from, to, at, duration = 0.3) => tl.fromTo(el, from, { duration, immediateRender: false, ...to }, at)
    const colour = (el, on, at) => tween(el, { opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }, at, 0.2)
    // orange dot and arrow, then the arrow goes grey again
    const travel = (i, from, to, at) => {
      tween(dot, { attr: { cx: from } }, { attr: { cx: to }, ease: 'power1.inOut' }, at, 0.45)
      tl.set(dot, { opacity: 1 }, at).set(dot, { opacity: 0 }, at + 0.45)
      tween(links[i], { opacity: 0 }, { opacity: 1 }, at, 0.2)
      colour(arrows[i], true, at)
      colour(arrows[i], false, at + 0.55)
    }
    const move = (from, to, at) => tween(lens, { y: from }, { y: to, ease: 'power2.inOut' }, at)

    // clear
    tween(lines, { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.25)
    tween(cards, { opacity: 1, x: 0 }, { opacity: 0, x: 0 }, 0, 0.25)
    tween([...links, ...ranked, ...win, ...nums], { opacity: 1 }, { opacity: 0 }, 0, 0.25)
    const origin = { svgOrigin: '224 97' }
    tween(lens, { opacity: 1, scale: 1, ...origin }, { opacity: 0, scale: 1, ...origin }, 0, 0.25)
    tween(lens, { y: 0 }, { y: -40 }, 0.25, 0.01) // while hidden, wait over the first card
    // 1: job description draws in, in orange
    tween(lit, { opacity: 0 }, { opacity: 1 }, 0.25, 0.01)
    tween(lines, { scaleX: 0 }, { scaleX: 1, stagger: 0.09, ease: 'power2.out' }, 0.3)
    colour(lit, false, 1.2)
    // 2
    travel(0, 92, 128, 1)
    // 3: cards slide in; each turns orange as the lens reaches it
    tween(cards, { opacity: 0, x: -24 }, { opacity: 1, x: 0, stagger: 0.2, ease: 'power2.out' }, 1.35, 0.35)
    tween(lens, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, ease: 'power2.out' }, 1.4)
    colour(hits[0], true, 1.55)
    move(-40, 0, 1.95)
    colour(hits[0], false, 2.05)
    colour(hits[1], true, 2.1)
    move(0, 40, 2.4)
    colour(hits[1], false, 2.5)
    colour(hits[2], true, 2.55)
    move(40, 0, 2.9)
    colour(hits[2], false, 2.95)
    // 4
    travel(1, 253, 281, 3)
    // 5: rows land unranked (rank 1 at the bottom), sort, and the top one turns orange
    tween(ranked, { y: 0 }, { y: (i) => [80, -40, -40][i] }, 0.25, 0.01)
    tween(ranked, { opacity: 0 }, { opacity: 1, stagger: 0.1 }, 3.35, 0.25)
    tween(ranked, { y: (i) => [80, -40, -40][i] }, { y: 0, ease: 'kgInOut' }, 3.9, 0.6)
    colour(win, true, 4.45)
    tween(nums, { opacity: 0 }, { opacity: 1, stagger: 0.08 }, 4.4, 0.2)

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
        .to(lines, { scaleX: 1 }, 0)
        .to(cards, { opacity: 1, x: 0 }, 0)
        .to(lens, { y: 0, scale: 1, opacity: 1 }, 0)
        .to([...links, ...nums], { opacity: 1 }, 0)
        .to(ranked, { opacity: 1, y: 0 }, 0)
        .to(win, { opacity: 1 }, 0)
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
      viewBox="0 20 400 180"
      role="img"
      aria-label="A job description goes through AI screening of candidates and becomes a ranked shortlist of three, with the top candidate checked."
      className="size-full overflow-visible [&_*]:[vector-effect:non-scaling-stroke]"
      fill="var(--background)"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      {/* job description sheet */}
      <g strokeOpacity={0.5}>
        <polygon points="22,50 16,55 16,145 22,140" strokeDasharray="2 1.5" />
        <polygon points="22,140 16,145 78,145 84,140" />
        <path d="M22 50H70L84 64V140H22Z" />
        <path d="M70 50V64H84" fill="none" />
        {[[66, 28], [82, 46], [94, 46], [106, 34], [118, 46], [128, 24]].map(([y, w]) => (
          <g key={y} data-jd="">
            <path d={`M30 ${y}h${w}`} />
            <path data-jdlit="" d={`M30 ${y}h${w}`} stroke="var(--brand)" strokeOpacity={1} opacity={0} />
          </g>
        ))}
      </g>

      <Arrow x={92} to={130} />

      {/* candidates under the screening lens */}
      {[148, 162, 152].map((x, i) => (
        <g key={x} data-card="">
          <Profile x={x} y={ROWS_Y[i]} w={68} />
          <g data-hit="" opacity={0}>
            <Profile x={x} y={ROWS_Y[i]} w={68} accent />
          </g>
        </g>
      ))}
      <g data-lens="" strokeOpacity={0.95}>
        <circle cx={224} cy={97} r={19} fill="none" />
        <circle cx={224} cy={97} r={15} fill="none" strokeOpacity={0.4} strokeDasharray="2 1.5" />
        <path d="M238 111l12 12" strokeWidth={3} strokeLinecap="round" />
      </g>

      <Arrow x={253} to={283} />
      <circle data-dot="" cx={92} cy={96} r={3} fill="var(--brand)" stroke="none" opacity={0} />

      {/* ranked shortlist, rank 1 drawn last so it passes over the others while sorting */}
      {[2, 1, 0].map((i) => (
        <g key={i} data-row="">
          <Profile x={310} y={ROWS_Y[i]} w={84} />
          {i === 0 && (
            <g data-win="">
              <Profile x={310} y={ROWS_Y[0]} w={84} accent />
              <path d="M376 57l4 4 8-9" fill="none" stroke="var(--brand)" strokeWidth={1.5} />
            </g>
          )}
        </g>
      ))}

      <g className="text-[15px] text-foreground-muted xl:text-[11.5px]" fill="currentColor" stroke="none" textAnchor="middle">
        {ROWS_Y.map((y, i) => (
          <text key={y} data-num="" x={296} y={y + 20}>
            {i + 1}
          </text>
        ))}
        <text x={50} y={184}>Job description</text>
        <text x={193} y={184}>AI screening</text>
        <text x={346} y={184}>Shortlist</text>
      </g>
    </svg>
  )
}
