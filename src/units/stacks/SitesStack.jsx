// Vertical stack of site screenshots. Auto-advances while on screen; drag vertically.
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { showcase } from '../../data/showcase'
import { gsap } from '../../lib/gsap'
import { reducedMotion, useInView, useReducedMotion } from '../../lib/motion'
import { transitionTo } from '../../lib/transition'
import { useDrag } from './useDrag'

const EVERY = 2600
// the original lifts Powerade to the front and sends PASH and Forge to the back
const rank = ({ title }) => (/powerade/i.test(title) ? -1 : /pash/i.test(title) ? 1 : /forge/i.test(title) ? 2 : 0)

export function SitesStack({ sites = showcase }) {
  const list = useMemo(() => {
    const sorted = sites.filter((s) => s.image).sort((a, b) => rank(a) - rank(b))
    const out = []
    while (sorted.length && out.length < 8) out.push(...sorted)
    return out
  }, [sites])

  const root = useRef(null)
  const cards = useRef([])
  const state = useRef({ offset: 0, target: 0, h: 400, holdUntil: 0 })
  const render = useRef(() => {})
  const inView = useInView(root, '0px')
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const s = state.current
    const n = list.length
    if (!n) return
    render.current = () => {
      cards.current.slice(0, n).forEach((el, i) => {
        const d = gsap.utils.wrap(-n / 2, n / 2, i - s.offset)
        const a = Math.abs(d)
        const scale = 0.88 ** a
        const out = s.h / 2 + (0.14 * s.h * (1 - 0.7 ** a)) / 0.3 - (scale * s.h) / 2
        el.style.transform = `translate(-50%, -50%) translateY(${a < 1e-4 ? 0 : d > 0 ? -out : out}px) scale(${scale})`
        el.style.zIndex = 100 - Math.round(10 * a)
        el.style.visibility = a > 3.5 ? 'hidden' : 'visible'
        el.inert = a >= 0.5
        el.lastElementChild.style.opacity = Math.min(1, a < 1 ? 0.3 * a : 0.2 + 0.1 * a)
      })
    }
    const measure = () => {
      const full = root.current.clientWidth
      const w = full < 640 ? full - 32 : Math.max(300, Math.min(0.6 * full, 920))
      s.h = w / 1.6
      root.current.style.setProperty('--ss-w', `${w}px`)
      root.current.style.setProperty('--ss-h', `${s.h}px`)
      render.current()
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root.current)
    return () => {
      ro.disconnect()
      gsap.killTweensOf(s)
    }
  }, [list])

  const go = (target, duration = 0.9, ease = 'kgInOut') => {
    const s = state.current
    s.target = target
    gsap.to(s, { offset: target, duration: reducedMotion() ? 0 : duration, ease, overwrite: true, onUpdate: () => render.current() })
  }

  const drag = useDrag({
    axis: 'clientY',
    state,
    perPx: () => 1 / (0.45 * state.current.h),
    // below 1024 a finger scrolls the page instead
    canStart: (e) => e.pointerType !== 'touch' || window.matchMedia('(min-width: 1024px)').matches,
    onMove: () => render.current(),
    onRelease: (v, moved) => {
      const s = state.current
      s.holdUntil = performance.now() + EVERY
      if (!moved) {
        if (s.offset !== s.target) go(s.target)
        return
      }
      const target = Math.round(s.offset + 300 * v)
      go(target, gsap.utils.clamp(0.5, 1.2, 0.45 + 0.2 * Math.abs(target - s.offset)), 'expo.out')
    },
  })

  useEffect(() => {
    if (!inView || reduced) return
    const id = setInterval(() => {
      const s = state.current
      if (!drag.active() && performance.now() >= s.holdUntil) go(Math.round(s.target) + 1)
    }, EVERY)
    return () => clearInterval(id)
  }, [inView, reduced])

  return (
    <div
      ref={root}
      {...drag.handlers}
      className="relative h-[calc(var(--ss-h)*1.7)] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing lg:touch-pan-x"
    >
      {list.map((site, i) => (
        <button
          key={`${site.slug}-${i}`}
          ref={(el) => (cards.current[i] = el)}
          type="button"
          aria-label={site.title}
          onClick={(e) => {
            if (!(e.detail && drag.moved())) transitionTo(site.href || `/showcase/${site.slug}`)
          }}
          className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) overflow-hidden bg-surface will-change-transform"
        >
          <img src={site.image} alt="" loading="lazy" draggable={false} className="absolute inset-0 size-full object-cover object-top" />
          <span className="pointer-events-none absolute inset-0 bg-black opacity-0" />
        </button>
      ))}
    </div>
  )
}
