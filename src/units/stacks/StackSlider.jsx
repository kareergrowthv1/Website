// Angled cascade. Arrows, drag and click only: no autoplay, not scroll-linked.
// Transforms are written straight to the DOM; React state only tracks which card plays its preview.
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { LazyVideo } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { useDrag } from './useDrag'

const RATIO = 1280 / 804
const TAN = Math.tan((15 * Math.PI) / 180)
const spread = (a) => (0.89 * (1 - 0.89 ** a)) / 0.11
const FRAME = 'absolute inset-0 origin-top-left'

export function StackSlider({ items = [] }) {
  const list = useMemo(() => {
    const out = []
    while (items.length && out.length < 20) out.push(...items)
    return out
  }, [items])

  const root = useRef(null)
  const cards = useRef([])
  const state = useRef({ offset: 0, target: 0, w: 480, peek: 0.3, active: -1 })
  const api = useRef(null)
  const [active, setActive] = useState(-1)

  useLayoutEffect(() => {
    const s = state.current
    const n = list.length
    if (!n) return
    const parts = cards.current.slice(0, n).map((el) => ({
      el,
      frame: el.querySelector('[data-frame]'),
      shade: el.querySelector('[data-shade]'),
      title: el.querySelector('[data-title]'),
      grow: { v: 0 },
    }))

    const render = () => {
      const h = s.w / RATIO
      parts.forEach(({ el, frame, shade, grow }, i) => {
        const d = gsap.utils.wrap(-n / 2, n / 2, i - s.offset)
        const a = Math.abs(d)
        const sign = Math.sign(d)
        const x = sign * (0.5 + s.peek * spread(a) - 0.89 ** a / 2) * s.w
        el.style.transform = `translate(-50%, -50%) translate(${x}px, ${x * TAN}px) rotate(${7.5 * sign * (1 - 0.7 ** a)}deg) scale(${0.89 ** a})`
        el.style.zIndex = 100 - Math.round(10 * a)
        const pad = 16 * 0.55 ** a
        const t = `translate(${-pad}px, ${-pad}px) scale(${(s.w + 2 * pad) / s.w}, ${(h + 2 * pad + grow.v) / h})`
        frame.style.transform = t
        shade.style.transform = t
        shade.style.opacity = Math.min(1, a < 1 ? 0.3 * a : 0.2 + 0.1 * a)
      })
    }

    // front card: frame grows 32px downwards, title slides up, preview plays
    const reveal = (i, on) => {
      const p = parts[i]
      if (!p) return
      const dur = reducedMotion() ? 0 : 0.6
      p.el.tabIndex = on ? 0 : -1
      gsap.to(p.grow, { v: on ? 32 : 0, duration: dur, ease: 'kgInOut', overwrite: true, onUpdate: render })
      gsap.to(p.title, { yPercent: on ? 0 : 100, duration: on ? dur : dur * 0.6, delay: on ? dur * 0.25 : 0, ease: 'kgInOut', overwrite: true })
    }
    const activate = (offset) => {
      const next = offset === null ? -1 : gsap.utils.wrap(0, n, Math.round(offset))
      if (next === s.active) return
      reveal(s.active, false)
      reveal(next, true)
      s.active = next
      setActive(next)
    }

    const go = (target, duration = 0.7, ease = 'kgInOut') => {
      let shown = false
      s.target = target
      const tween = gsap.to(s, {
        offset: target,
        duration: reducedMotion() ? 0 : duration,
        ease,
        overwrite: true,
        onUpdate: () => {
          render()
          if (!shown && tween.progress() >= 0.3) {
            shown = true
            activate(target)
          }
        },
        onComplete: () => activate(target),
      })
    }

    const measure = () => {
      const vw = window.innerWidth
      s.w = Math.max(280, vw * (vw < 768 ? 0.75 : vw < 1024 ? 0.55 : 0.4))
      const visible = Math.min(8, Math.max(3, Math.round(vw / 360)))
      s.peek = Math.min(0.5, Math.max(0.18, ((0.6 * vw) / s.w - 0.5) / spread(visible)))
      root.current.style.setProperty('--ss-w', `${s.w}px`)
      root.current.style.setProperty('--ss-h', `${s.w / RATIO}px`)
      render()
    }

    gsap.set(parts.map((p) => p.title), { yPercent: 100 })
    parts.forEach((p) => (p.el.tabIndex = -1))
    s.active = -1
    api.current = { go, activate, render }
    measure()
    activate(s.offset)
    const ro = new ResizeObserver(measure)
    ro.observe(root.current)
    return () => {
      ro.disconnect()
      gsap.killTweensOf([s, ...parts.map((p) => p.grow), ...parts.map((p) => p.title)])
    }
  }, [list])

  const drag = useDrag({
    axis: 'clientX',
    state,
    perPx: () => -1 / (0.48 * state.current.w),
    onStart: () => api.current.activate(null),
    onMove: () => api.current.render(),
    onRelease: (v, moved) => {
      const s = state.current
      if (!moved) {
        // a press that interrupted a tween: finish it
        if (s.offset !== s.target) api.current.go(s.target)
        return
      }
      const target = Math.round(s.offset + 450 * v)
      api.current.go(target, gsap.utils.clamp(0.5, 1.4, 0.45 + 0.25 * Math.abs(target - s.offset)), 'expo.out')
    },
  })

  const step = (dir) => {
    const s = state.current
    const moving = gsap.isTweening(s)
    api.current.activate(null)
    api.current.go((moving ? s.target : Math.round(s.offset)) + dir, 0.7, moving ? 'expo.out' : 'kgInOut')
  }

  const onCardClick = (e, i) => {
    if (e.detail && drag.moved()) return e.preventDefault()
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    const s = state.current
    const d = gsap.utils.wrap(-list.length / 2, list.length / 2, i - s.offset)
    if (Math.abs(d) < 0.5) return // centre card: the link (and page transition) takes over
    e.preventDefault()
    api.current.activate(null)
    api.current.go(Math.round(s.offset + d))
  }

  if (!list.length) return null

  return (
    <div
      ref={root}
      {...drag.handlers}
      className="relative h-[calc(var(--ss-h)+240px)] w-full cursor-grab touch-pan-y select-none [--ss-gap:32px] active:cursor-grabbing lg:h-[calc(var(--ss-h)+336px)] lg:[--ss-gap:80px]"
    >
      {list.map((item, i) => (
        <a
          key={`${item.slug}-${i}`}
          ref={(el) => (cards.current[i] = el)}
          href={item.href || `/animations/${item.slug}`}
          aria-label={item.title}
          draggable={false}
          onClick={(e) => onCardClick(e, i)}
          className="absolute top-1/2 left-1/2 block h-(--ss-h) w-(--ss-w) will-change-transform"
        >
          <span data-frame className={`${FRAME} bg-surface`} />
          <span className="absolute inset-0 overflow-hidden bg-surface">
            <img src={item.cover} alt="" loading="lazy" draggable={false} className="absolute inset-0 size-full object-cover" />
            {i === active && item.video && (
              <LazyVideo src={item.video} poster={item.cover} draggable={false} className="absolute inset-0 size-full object-cover" />
            )}
          </span>
          <span data-shade className={`${FRAME} pointer-events-none bg-black opacity-0`} />
          <span className="absolute inset-x-0 top-full flex h-48 items-center">
            <span className="block min-w-0 overflow-hidden">
              <span data-title className="block truncate text-body-sm font-medium">{item.title}</span>
            </span>
          </span>
        </a>
      ))}
      <div className="absolute inset-x-0 top-[calc(50%+var(--ss-h)/2+48px+var(--ss-gap))] z-[200] flex justify-center gap-8">
        {[
          [-1, 'Previous', CaretLeftIcon],
          [1, 'Next', CaretRightIcon],
        ].map(([dir, label, Icon]) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => step(dir)}
            className="inline-flex size-40 items-center justify-center bg-surface text-foreground transition-[background-color,scale] duration-200 ease-expo-out hover:bg-surface/85 active:scale-90"
          >
            <Icon weight="fill" className="size-16" />
          </button>
        ))}
      </div>
    </div>
  )
}
