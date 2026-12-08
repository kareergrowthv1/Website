// Our own circular slider: portrait cards riding a large circle; drag, throw, snap, arrows, autoplay.
import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { gsap } from '../../lib/gsap'
import { reducedMotion, useInView, useMediaQuery } from '../../lib/motion'

// public library covers, centre card first; the class crops away letterboxing or captions baked into a cover
const CROP = 'origin-top scale-[1.35]'
const COVERS = [['velocity-clip', 'scale-[1.12]'], ['timeline-steps', CROP], ['container-scroll'], ['word-split-expand'], ['breakout-media'], ['image-vignette'], ['ascii-overlay'], ['curtain-slider', CROP]]
const CARDS = [...COVERS, ...COVERS]
const N = CARDS.length

export function ArcSlider({ movement, duration, ease, curve, mobileCurve, autoplay, className }) {
  const stage = useRef(null)
  const cards = useRef([])
  const api = useRef(null)
  const mobile = useMediaQuery('(width < 768px)')
  const inView = useInView(stage, '0px')
  const opts = useRef({})
  opts.current = { movement, duration, ease, bend: mobile ? mobileCurve / 9 : curve / 5 }

  useEffect(() => {
    const el = stage.current
    const pos = { p: 0 }
    let target = 0
    let tween, drag
    let cardW = 0

    // neighbour distance stays about 1.49 card widths; "curve" shrinks the circle radius
    const geometry = () => {
      const radius = (cardW * 3.88) / opts.current.bend
      const step = Math.asin(Math.min(0.9, (cardW * 1.486) / radius))
      return { radius, step, spacing: radius * Math.sin(step) }
    }
    const render = () => {
      const { radius, step } = geometry()
      cards.current.forEach((card, i) => {
        const d = gsap.utils.wrap(-N / 2, N / 2, i - pos.p)
        const a = d * step
        const hidden = Math.abs(a) > 1.5
        card.style.visibility = hidden ? 'hidden' : ''
        if (!hidden) card.style.transform = `translate(${radius * Math.sin(a)}px, ${radius * (1 - Math.cos(a))}px) rotate(${a}rad)`
      })
    }
    const go = (to, dur = opts.current.duration, e = opts.current.ease) => {
      target = to
      tween?.kill()
      tween = gsap.to(pos, { p: to, duration: reducedMotion() ? 0 : dur, ease: e, onUpdate: render })
    }

    const down = (e) => {
      if (e.button !== 0 || e.target.closest('button')) return
      tween?.kill()
      el.setPointerCapture(e.pointerId)
      drag = { x: e.clientX, p: pos.p, lastX: e.clientX, t: e.timeStamp, v: 0 }
    }
    const move = (e) => {
      if (!drag) return
      pos.p = drag.p - (e.clientX - drag.x) / geometry().spacing
      const dt = e.timeStamp - drag.t
      if (dt > 0) drag.v = 0.6 * ((e.clientX - drag.lastX) / dt) + 0.4 * drag.v // px per ms
      drag.lastX = e.clientX
      drag.t = e.timeStamp
      render()
    }
    const up = (e) => {
      if (!drag) return
      const v = e.type === 'pointercancel' || e.timeStamp - drag.t > 80 ? 0 : drag.v
      drag = null
      const glide = gsap.utils.clamp(-4, 4, (-v * 220) / geometry().spacing)
      if (opts.current.movement === 'free') go(pos.p + glide, opts.current.duration * 2, 'power3.out')
      else go(Math.round(pos.p + glide))
    }

    const ro = new ResizeObserver(() => {
      const w = el.clientWidth
      cardW = w * 0.235
      el.style.setProperty('--w', `${w}px`)
      render()
    })
    ro.observe(el)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    api.current = {
      render,
      step: (dir) => go(Math.round(tween?.isActive() ? target : pos.p) + dir),
      auto: () => !drag && go(Math.round(pos.p) + 1),
      snap: () => go(Math.round(pos.p)),
    }
    return () => {
      ro.disconnect()
      tween?.kill()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [])

  useEffect(() => api.current.render(), [curve, mobileCurve, mobile])
  useEffect(() => {
    if (movement === 'snap') api.current.snap()
  }, [movement])
  useEffect(() => {
    if (!autoplay || !inView || reducedMotion()) return
    const id = setInterval(() => api.current.auto(), autoplay)
    return () => clearInterval(id)
  }, [autoplay, inView])

  const arrow = 'flex size-[calc(var(--w)*0.033)] md:size-[max(24px,calc(var(--w)*0.033))] max-md:opacity-30 items-center justify-center rounded-full border border-ink/70 text-ink transition-[background-color,color,scale] duration-350 ease-drift hover:bg-ink hover:text-paper active:scale-95'
  return (
    <div ref={stage} role="group" aria-label="Circular slider demo" className={clsx('cursor-grab touch-pan-y overflow-hidden bg-[#f2f2ef] select-none [--w:360px] active:cursor-grabbing', className)}>
      {CARDS.map(([slug, crop], i) => (
        <div
          key={i}
          ref={(n) => (cards.current[i] = n)}
          data-card
          className="absolute top-[calc(50%-var(--w)*0.157)] left-[calc(50%-var(--w)*0.1175)] h-[calc(var(--w)*0.314)] w-[calc(var(--w)*0.235)] overflow-hidden rounded-[calc(var(--w)*0.013)]"
        >
          <img src={`/media/covers/${slug}.webp`} alt="" draggable="false" loading="lazy" className={clsx('size-full object-cover', crop)} />
        </div>
      ))}
      <div className="absolute bottom-[calc(var(--w)*0.077)] left-1/2 flex -translate-x-1/2 translate-y-1/2 gap-[calc(var(--w)*0.0143)] md:gap-[max(8px,calc(var(--w)*0.0143))]">
        <button type="button" aria-label="Previous slide" onClick={() => api.current.step(-1)} className={arrow}>
          <CaretLeft className="size-[35%]" />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => api.current.step(1)} className={arrow}>
          <CaretRight className="size-[35%]" />
        </button>
      </div>
    </div>
  )
}
