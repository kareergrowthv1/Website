import { useEffect, useRef } from 'react'
import { EmailForm, HeadingWipe, LineReveal, Section } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { TileWall } from './TileWall'

// isometric box seen from its front-bottom corner (x, y), side s, height h
function Box({ x, y, s, h, strokes, ...rest }) {
  const w = s * 0.866
  const d = s / 2
  const faces = [
    [x - w, y - d, x, y, x, y - h, x - w, y - d - h],
    [x + w, y - d, x, y, x, y - h, x + w, y - d - h],
    [x, y - 2 * d - h, x + w, y - d - h, x, y - h, x - w, y - d - h],
  ]
  return (
    <g fill="var(--background)" stroke="currentColor" {...rest}>
      {faces.map((p, i) => (
        <polygon key={i} points={p.join(' ')} strokeOpacity={strokes[i]} strokeDasharray={i === 0 ? '2 1.5' : undefined} vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  )
}

const PLAIN = [0.46, 0.4, 0.52]

// closed box; hovering the card lifts the lid and three cubes float out
function PackArt() {
  const ref = useRef(null)
  useEffect(() => {
    if (reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-iso-host]')
    const lid = svg.querySelector('[data-lid]')
    const cubes = svg.querySelectorAll('[data-cube]')
    let hover = false
    const tl = gsap
      .timeline({ paused: true, onComplete: () => hover && tl.restart() })
      .to(lid, { y: -80, duration: 0.65, ease: 'kgInOut' }, 0)
      .fromTo(cubes, { y: 30, opacity: 0 }, { y: -40, opacity: 1, duration: 0.65, ease: 'kgInOut', stagger: 0.08, immediateRender: false }, 0.15)
      .to(cubes, { y: 30, opacity: 0, duration: 0.5, ease: 'kgInOut', stagger: 0.06 }, 1.5)
      .to(lid, { y: 0, duration: 0.65, ease: 'kgInOut' }, 1.75)
    const enter = (e) => {
      if (e.pointerType === 'touch') return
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
    <svg ref={ref} viewBox="-110.6 -120 221.2 194" className="h-full w-full overflow-visible" aria-hidden="true">
      <Box x={0} y={50} s={100} h={40} strokes={PLAIN} />
      <Box data-cube x={-17.32} y={-28} s={26} h={26} strokes={PLAIN} opacity="0" />
      <Box data-cube x={24.25} y={-24} s={26} h={26} strokes={PLAIN} opacity="0" />
      <Box data-cube x={5.2} y={1} s={26} h={26} strokes={PLAIN} opacity="0" />
      <g data-lid className="text-brand">
        <Box x={0} y={10} s={100} h={6} strokes={[0.75, 0.88, 1]} />
      </g>
    </svg>
  )
}

export function FreePackSection() {
  return (
    <Section className="overflow-hidden">
      <TileWall />
      <div className="wrap relative py-96 lg:py-160">
        <div data-iso-host className="mx-auto flex max-w-[688px] flex-col items-center gap-16 border border-foreground/15 bg-background px-24 py-40 text-center lg:p-56">
          <div className="mb-16 flex h-[140px] w-full max-w-[280px] items-center justify-center lg:h-[220px]">
            <PackArt />
          </div>
          <HeadingWipe text="Start your career journey today." className="text-h2" />
          <LineReveal className="text-body text-foreground-muted">
            Build AI resumes, practice mock interviews, analyze skill gaps, and explore placement opportunities in your Candidates Workspace.
          </LineReveal>
          <EmailForm button="Get started now" className="mt-16" />
        </div>
      </div>
    </Section>
  )
}
