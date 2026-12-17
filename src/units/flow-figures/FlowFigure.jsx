// <FlowFigure slug="..." />: the animated line-art flow figure for one feature box (replaces the cover image / preview clip).
// Fixed 16:10 frame like the old cover. Starts when scrolled into view, loops gently, pauses offscreen, speeds up while
// its card ([data-flow-host], or its own frame) is hovered with a mouse; with prefers-reduced-motion it stays a static,
// finished drawing. Returns null when the slug has no spec, so callers can fall back to the cover image.
import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { helpers } from './anim'
import { LAYOUTS } from './layouts'
import { H, Text, W } from './primitives'
import { validateSpec } from './schema'
import { getSpec } from './specs'

function useFlowTimeline(spec) {
  const ref = useRef(null)
  useEffect(() => {
    if (!spec || reducedMotion()) return
    const svg = ref.current
    const host = svg.closest('[data-flow-host]') ?? svg.parentElement
    let tl, io
    const ctx = gsap.context(() => {
      tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.5 })
      LAYOUTS[spec.layout].animate({ ...helpers(tl, svg), svg }, spec)
      // clear the picture before the loop restarts
      tl.fromTo(svg.querySelector('[data-root]'), { opacity: 1 }, { opacity: 0, duration: 0.4, immediateRender: false }, tl.duration() + 1.6)
    }, svg)
    let primed = false
    const play = () => {
      if (!primed) {
        // render the end once so every tween records its hidden start, then go back to 0
        tl.progress(1).progress(0)
        primed = true
      }
      tl.play()
    }
    io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : tl.pause()), { threshold: 0.25 })
    io.observe(svg)
    const fast = (e) => e.pointerType === 'mouse' && tl.timeScale(2)
    const slow = () => tl.timeScale(1)
    host.addEventListener('pointerenter', fast)
    host.addEventListener('pointerleave', slow)
    return () => {
      io.disconnect()
      host.removeEventListener('pointerenter', fast)
      host.removeEventListener('pointerleave', slow)
      ctx.revert()
    }
  }, [spec])
  return ref
}

/** `fill` = absolutely fill the parent (cards); otherwise a self-sized 16:10 frame. `spec` overrides the registry lookup. */
export function FlowFigure({ slug, spec: given, fill = false, className }) {
  const found = given ?? getSpec(slug)
  const problems = found ? validateSpec(found) : []
  const spec = found && !problems.length ? found : null
  useEffect(() => {
    if (import.meta.env.DEV && problems.length) console.warn(`[flow-figures] ${slug}: ${problems.join('; ')}`)
  }, [slug, problems.length])
  const ref = useFlowTimeline(spec)
  if (!spec) return null
  const { Render } = LAYOUTS[spec.layout]
  return (
    <div className={clsx('overflow-hidden bg-background text-foreground', fill ? 'absolute inset-0' : 'relative aspect-[16/10] w-full', className)}>
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={spec.alt} className="size-full [&_*]:[vector-effect:non-scaling-stroke]" fill="none" strokeWidth={1.1} strokeLinejoin="round">
        <g data-root="">
          <g transform="translate(0 6)">
            <Render spec={spec} />
          </g>
          {spec.caption && <Text x={W / 2} y={H - 12} size={9}>{spec.caption}</Text>}
        </g>
      </svg>
    </div>
  )
}
