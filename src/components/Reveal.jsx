// One-shot reveals (they never reverse). Content passed to HeadingWipe/LineReveal must be static.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { gsap, ScrollTrigger, SplitText } from '../lib/gsap'
import { whenPageReady } from '../lib/page'
import { reducedMotion } from '../lib/motion'

/**
 * Shared trigger. play(el) must use fromTo/from and may return a tween/timeline.
 * mode 'scroll': plays at once if already in view, else on `start`. mode 'enter': on page ready.
 * trigger: optional ref whose position is watched instead of the element's own.
 */
export function useReveal(ref, play, { start = 'top 85%', mode = 'scroll', enabled = true, trigger } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    let st, anim
    const run = () => {
      anim = play(el)
    }
    const off = whenPageReady(() => {
      const watched = trigger?.current ?? el
      const r = watched.getBoundingClientRect()
      if (mode === 'enter' || (r.top < window.innerHeight * 0.9 && r.bottom > 0)) run()
      else st = ScrollTrigger.create({ trigger: watched, start, once: true, onEnter: run })
    })
    return () => {
      off()
      st?.kill()
      anim?.kill()
    }
  }, [enabled])
}

/** orange + foreground bars wipe off each visual line. text may contain \n for forced breaks */
export function HeadingWipe({ as: Tag = 'h2', text, className, lineClassName, mode = 'scroll', delay = 0, start = 'top 80%', trigger }) {
  const ref = useRef(null)
  const [state, setState] = useState(() => ({ phase: reducedMotion() ? 'plain' : 'measure', lines: [] }))

  useLayoutEffect(() => {
    if (state.phase !== 'measure') return
    let live = true
    document.fonts.ready.then(() => {
      if (!live || !ref.current) return
      const lines = []
      let top = null
      let group = -1
      ref.current.querySelectorAll('[data-w]').forEach((w) => {
        const g = Number(w.dataset.g)
        if (w.offsetTop !== top || g !== group) lines.push([])
        top = w.offsetTop
        group = g
        lines.at(-1).push(w.textContent)
      })
      setState({ phase: 'ready', lines: lines.map((l) => l.join(' ')) })
    })
    return () => {
      live = false
    }
  }, [state.phase])

  // a width change makes measured lines stale: fall back to natural wrapping
  useEffect(() => {
    const width = window.innerWidth
    const onResize = () => window.innerWidth !== width && setState({ phase: 'plain', lines: [] })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useReveal(
    ref,
    (el) => {
      const tl = gsap.timeline({ delay, onComplete: () => setState((s) => ({ ...s, phase: 'done' })) })
      el.querySelectorAll('[data-line]').forEach((line, i) => {
        const [brand, fg] = line.querySelectorAll('[data-cover]')
        tl.fromTo(fg, { scaleX: 1 }, { scaleX: 0, duration: 0.5, ease: 'power3.inOut' }, 0.12 * i)
        tl.fromTo(brand, { scaleX: 1 }, { scaleX: 0, duration: 0.5, ease: 'power3.inOut' }, 0.12 * i + 0.1)
      })
      return tl
    },
    { start, mode, trigger, enabled: state.phase === 'ready' },
  )

  const paragraphs = text.split('\n')
  let body
  if (state.phase === 'measure') {
    body = paragraphs.map((p, g) => (
      <span key={g} className={clsx('block', lineClassName)}>
        {p.split(' ').map((w, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span data-w data-g={g}>{w}</span>
          </span>
        ))}
      </span>
    ))
  } else if (state.phase === 'plain') {
    body = paragraphs.map((p, g) => <span key={g} className={clsx('block', lineClassName)}>{p}</span>)
  } else {
    body = state.lines.map((line, i) => (
      <span key={i} className={clsx('block', lineClassName)}>
        <span data-line className="relative inline-block whitespace-nowrap">
          {line}
          {state.phase === 'ready' && (
            <>
              <span data-cover aria-hidden="true" className="absolute -inset-[0.1em] origin-right bg-brand" />
              <span data-cover aria-hidden="true" className="absolute -inset-[0.1em] origin-right bg-foreground" />
            </>
          )}
        </span>{' '}
      </span>
    ))
  }

  return (
    <Tag ref={ref} className={className} style={state.phase === 'measure' ? { visibility: 'hidden' } : undefined}>
      {body}
    </Tag>
  )
}

/** SplitText line mask (variant 'rise': fade + y30). Static children only; add key= if the text can change */
export function LineReveal({ as: Tag = 'p', variant = 'mask', delay = 0, mode = 'scroll', start = 'top 80%', trigger, className, children, ...rest }) {
  const ref = useRef(null)
  const [fonts, setFonts] = useState(false)
  useLayoutEffect(() => {
    if (!reducedMotion()) ref.current.style.visibility = 'hidden'
    document.fonts.ready.then(() => setFonts(true))
  }, [])
  useReveal(
    ref,
    (el) => {
      el.style.visibility = ''
      if (reducedMotion()) return
      const split = SplitText.create(el, { type: 'lines', mask: variant === 'mask' ? 'lines' : undefined })
      const from = variant === 'mask' ? { yPercent: 100, duration: 0.6, ease: 'power2.out', stagger: 0.03 } : { opacity: 0, y: 30, duration: 0.8, ease: 'power4.out', stagger: 0.05 }
      const tween = gsap.from(split.lines, { ...from, delay, onComplete: () => split.revert() })
      return {
        kill() {
          tween.kill()
          split.revert()
        },
      }
    },
    { start, mode, trigger, enabled: fonts },
  )
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

/** y16 + fade. stagger > 0 animates the direct children instead of the wrapper */
export function FadeUp({ as: Tag = 'div', y = 16, delay = 0, stagger = 0, duration = 0.7, start = 'top 85%', mode = 'scroll', trigger, className, children, ...rest }) {
  const ref = useRef(null)
  const targets = (el) => (stagger ? [...el.children] : el)
  useLayoutEffect(() => {
    if (!reducedMotion()) gsap.set(targets(ref.current), { autoAlpha: 0, y })
  }, [])
  useReveal(
    ref,
    (el) =>
      reducedMotion()
        ? gsap.set(targets(el), { autoAlpha: 1, y: 0 })
        : gsap.fromTo(targets(el), { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration, delay, stagger, ease: 'power2.out', clearProps: 'transform' }),
    { start, mode, trigger },
  )
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

/** 1px hairline that draws in */
export function Divider({ vertical, className }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (!reducedMotion()) gsap.set(ref.current, vertical ? { scaleY: 0 } : { scaleX: 0 })
  }, [])
  useReveal(ref, (el) => gsap.to(el, { scaleX: 1, scaleY: 1, duration: 0.8, ease: 'power3.out' }))
  return <div ref={ref} aria-hidden="true" className={clsx('bg-foreground/12', vertical ? 'w-px origin-top' : 'h-px origin-left', className)} />
}
