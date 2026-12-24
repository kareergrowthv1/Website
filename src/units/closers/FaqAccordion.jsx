// FAQ variant A: numbered rows whose answer splits off as a second tile through an SVG goo filter.
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Button, HeadingWipe, LineReveal, Section } from '../../components'
import { gsap, SplitText } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { homeFaq } from '../../data/faq'
import { Answer } from './Answer'

const OPEN = 0.8
const CLOSE = 0.52
const BLUR = 9

const parts = (row) => ({
  row,
  goo: row.querySelector('[data-goo-layer]'),
  blur: row.querySelector('feGaussianBlur'),
  gooTrigger: row.querySelector('[data-goo-trigger]'),
  tiles: row.querySelectorAll('[data-tile]'),
  trigger: row.querySelector('button'),
  panel: row.querySelector('[data-panel]'),
  inner: row.querySelector('[data-inner]'),
  answer: row.querySelector('[data-answer]'),
  icon: row.querySelector('[data-icon]'),
})

const openTiles = (p) => ({ x: 0, y: p.trigger.offsetHeight + 10, width: p.row.offsetWidth, height: p.inner.offsetHeight })
const shutTiles = (p) => ({ x: 4, y: 4, width: p.row.offsetWidth - 8, height: p.trigger.offsetHeight - 8 })

/** lock: reserve room for the tallest answer (>=1024) so the page does not jump */
export function FaqAccordion({ items = homeFaq, lock = false }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const root = useRef(null)
  const state = useRef([])
  const current = useRef(null)
  const [open, setOpen] = useState(null)

  const rows = () => [...root.current.querySelectorAll('[data-row]')]
  const slot = (i) => (state.current[i] ||= { blur: { v: 0 } })

  const stop = (i) => {
    const s = slot(i)
    s.tl?.kill()
    s.lines?.kill()
    s.split?.revert()
    s.tl = s.lines = s.split = null
  }

  // resting geometry: first paint, fonts, width changes
  useLayoutEffect(() => {
    const measure = () => {
      const all = rows()
      let base = (all.length - 1) * 8
      let tallest = 0
      all.forEach((row, i) => {
        // settle anything in flight: split lines would not re-wrap at the new width
        const s = state.current[i]
        s?.tl?.progress(1)
        s?.lines?.progress(1)
        s?.split?.revert()
        if (s) s.split = null
        const p = parts(row)
        const isOpen = current.current === i
        gsap.set(p.gooTrigger, { height: p.trigger.offsetHeight })
        gsap.set(p.tiles, isOpen ? openTiles(p) : shutTiles(p))
        gsap.set(p.panel, { height: isOpen ? p.inner.offsetHeight + 26 : 0 })
        base += p.trigger.offsetHeight
        tallest = Math.max(tallest, p.inner.offsetHeight + 42)
      })
      root.current.style.minHeight = lock && window.innerWidth >= 1024 ? `${base + tallest}px` : ''
    }
    measure()
    let width = root.current.offsetWidth
    const ro = new ResizeObserver(() => {
      if (root.current.offsetWidth === width) return
      width = root.current.offsetWidth
      measure()
    })
    ro.observe(root.current)
    let live = true
    document.fonts.ready.then(() => live && measure())
    return () => {
      live = false
      ro.disconnect()
    }
  }, [items, lock])

  const animate = (i, isOpen) => {
    const p = parts(rows()[i])
    const s = slot(i)
    const quick = reducedMotion()
    const D = isOpen ? OPEN : CLOSE
    const ease = isOpen ? 'elastic.out(1,0.82)' : 'kgDrift'
    const setBlur = () => p.blur.setAttribute('stdDeviation', s.blur.v)
    const gooOff = () => (p.goo.style.filter = '')

    s.tl?.kill()
    s.lines?.kill()
    p.goo.style.filter = `url(#${uid}-${i})`
    const tl = gsap.timeline()
    s.tl = tl
    tl.to(p.tiles, { ...(isOpen ? openTiles(p) : shutTiles(p)), duration: D, ease }, 0)
      .to(p.panel, { height: isOpen ? p.inner.offsetHeight + 26 : 0, duration: D, ease }, 0)
      .to(p.row, { marginTop: isOpen ? 16 : 0, duration: D, ease }, 0)
      .to(p.icon, { rotation: isOpen ? 135 : 0, duration: 0.5, ease: 'kgInOut' }, 0)

    if (isOpen) {
      s.split?.revert()
      s.split = null
      gsap.set(p.answer, { autoAlpha: 0 })
      s.blur.v = BLUR
      setBlur()
      tl.to(s.blur, { v: 0, duration: 0.25 * D, ease: 'power1.in', onUpdate: setBlur, onComplete: gooOff }, 0.4 * D)
      tl.call(
        () => {
          gsap.set(p.answer, { autoAlpha: 1 })
          if (quick) return
          s.split = SplitText.create(p.answer, { type: 'lines', mask: 'lines' })
          s.lines = gsap.from(s.split.lines, { yPercent: 100, duration: 0.6, ease: 'kgDrift', stagger: 0.05 })
        },
        null,
        0.32 * D,
      )
    } else {
      tl.to(s.blur, { v: BLUR, duration: 0.3 * D, ease: 'power1.in', onUpdate: setBlur }, 0)
        .to(p.answer, { autoAlpha: 0, duration: 0.15, ease: 'power2.out' }, 0)
        .to(s.blur, { v: 0, duration: 0.3 * D, ease: 'power1.out', onUpdate: setBlur, onComplete: gooOff }, 0.7 * D)
    }
    if (quick) tl.progress(1)
  }

  const toggle = (i) => {
    const prev = current.current
    const next = prev === i ? null : i
    current.current = next
    setOpen(next)
    if (prev !== null) animate(prev, false)
    if (next !== null) animate(next, true)
  }

  useEffect(() => () => state.current.forEach((_, i) => stop(i)), [])

  const onKeyDown = (e, i) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    rows()[(i + dir + items.length) % items.length].querySelector('button').focus()
  }

  return (
    <div ref={root} className="isolate font-demo">
      <div className="flex flex-col gap-8">
        {items.map(({ q, a }, i) => (
          <div key={q} data-row className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <svg width="0" height="0" className="absolute">
                <filter id={`${uid}-${i}`} colorInterpolationFilters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="0" result="blur" />
                  <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" />
                </filter>
              </svg>
              <div data-goo-layer className="absolute inset-0">
                <div data-goo-trigger className="absolute inset-x-0 top-0 h-56 bg-surface" />
                <div data-tile className="absolute top-0 left-0 bg-surface" />
              </div>
            </div>
            <div data-tile aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-[1] bg-surface" />
            <button
              type="button"
              id={`${uid}-t${i}`}
              aria-expanded={open === i}
              aria-controls={`${uid}-p${i}`}
              onClick={() => toggle(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="relative z-[3] flex min-h-56 w-full items-center gap-12 bg-surface px-18 py-14 text-left transition-[background-color] duration-300 ease-punch focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white/40 md:gap-14 md:px-22 md:py-16 hover:bg-[color-mix(in_srgb,var(--surface)_96%,var(--foreground))]"
            >
              <span aria-hidden="true" className="min-w-22 shrink-0 text-[13px] font-medium text-white/55 max-[479px]:hidden">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 text-[15px] leading-[1.35] font-light tracking-[-0.01em] text-[#fffaf2eb]">{q}</span>
              <svg data-icon viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-16 shrink-0 text-white/78">
                <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <div data-panel id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-t${i}`} aria-hidden={open !== i} inert={open !== i} className="relative z-[2] h-0 overflow-hidden">
              <div className="pt-10">
                <div data-inner className="px-18 pt-14 pb-18 md:px-22 md:pt-18 md:pb-20">
                  <p data-answer className="invisible text-[14px] leading-[1.6] font-light tracking-[-0.01em] text-white/78">
                    <Answer text={a} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// some callers' copy still carries line breaks; the column is wide enough to run it on one line
const oneLine = (text) => text.replace(/\s*\n\s*/g, ' ')

export function FaqSection({ items = homeFaq, title = 'Questions, answered.', lead = 'The ones people ask before they start. The full list lives on the FAQ page.', button = true }) {
  const more = button && (
    <Button href="/faq" size="sm">
      See all questions
    </Button>
  )
  return (
    <Section className="py-64 lg:py-128">
      <div className="wrap grid grid-cols-12 gap-y-64">
        <div className="col-span-12 lg:col-span-7 xl:col-span-6">
          <div data-sticky className="flex flex-col items-start gap-24 lg:sticky lg:top-[var(--sticky-top)]">
            <HeadingWipe text={oneLine(title)} className="text-h2" />
            <LineReveal key={lead} className="text-body text-foreground-muted">
              {oneLine(lead)}
            </LineReveal>
            {more && <div className="mt-8 hidden lg:block">{more}</div>}
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <FaqAccordion items={items} lock />
          {more && <div className="mt-32 lg:hidden">{more}</div>}
        </div>
      </div>
    </Section>
  )
}
