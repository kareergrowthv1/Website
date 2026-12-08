// FAQ variant B (kit pages): light hairline rows, the question scrambles when opened.
import { useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import { HeadingWipe, LineReveal, Section } from '../../components'
import { gsap, SplitText } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { homeFaq } from '../../data/faq'
import { Answer } from './Answer'

function Row({ q, a, open, onToggle }) {
  const id = useId()
  const body = useRef(null)
  const icon = useRef(null)
  const label = useRef(null)
  const tl = useRef(null)

  useEffect(() => {
    const duration = reducedMotion() ? 0.001 : 0.8
    const t = gsap
      .timeline({ paused: true, defaults: { duration, ease: 'expo.inOut' } })
      .fromTo(body.current, { height: 0 }, { height: 'auto', immediateRender: false }, 0)
      .to(icon.current, { rotation: -180 }, 0)
      .to(icon.current.firstElementChild, { opacity: 0, duration: duration / 2, ease: 'power2.inOut' }, duration / 4)
    tl.current = t
    return () => t.kill()
  }, [])

  useEffect(() => {
    if (!open) {
      tl.current.reverse()
      return
    }
    tl.current.play()
    if (reducedMotion() || window.innerWidth < 1024) return
    const span = label.current
    const scramble = gsap.to(span, {
      duration: 0.5,
      ease: 'none',
      scrambleText: { text: q, chars: 'upperAndLowerCase', speed: 1 },
      onStart: () => (span.style.color = 'var(--brand)'),
      onComplete: () => (span.style.color = ''),
    })
    let split, lines
    const wait = gsap.delayedCall(0.18, () => {
      split = SplitText.create(body.current.querySelector('p'), { type: 'lines', mask: 'lines' })
      lines = gsap.from(split.lines, { yPercent: 110, duration: 0.6, stagger: 0.06, ease: 'expo.out' })
    })
    return () => {
      scramble.progress(1).kill()
      wait.kill()
      lines?.kill()
      split?.revert()
    }
  }, [open])

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        aria-label={q}
        className={clsx('flex w-full items-start justify-between gap-16 py-24 text-left transition-colors duration-300 lg:items-center', open ? 'text-foreground' : 'text-foreground-muted hover:text-foreground')}
      >
        <span ref={label} className="text-body-lg">
          {q}
        </span>
        <svg ref={icon} viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-12 shrink-0">
          <path d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      </button>
      <div ref={body} id={id} inert={!open} className="h-0 overflow-hidden">
        <p className="max-w-[96ch] pb-24 text-body text-foreground-muted">
          <Answer text={a} />
        </p>
      </div>
    </div>
  )
}

export function FaqLight({ items = homeFaq, eyebrow = 'Questions', title = 'Before you start.', lead = 'Everything worth knowing before your team signs up.' }) {
  const [open, setOpen] = useState(null)
  return (
    <Section theme="light" className="z-[1] py-64 lg:py-128">
      <div className="wrap grid grid-cols-12 gap-x-24">
        <div className="col-span-12 grid gap-y-64 lg:col-span-10 lg:col-start-2 lg:grid-cols-2">
          <div>
            <div data-sticky className="flex flex-col items-start gap-24 lg:sticky lg:top-[var(--sticky-top)]">
              <p className="text-mono-sm text-foreground-muted">{eyebrow}</p>
              <HeadingWipe text={title} className="max-w-[320px] text-h2" />
              <LineReveal key={lead} className="max-w-[322px] text-body text-foreground-muted">
                {lead}
              </LineReveal>
            </div>
          </div>
          <div>
            {items.map(({ q, a }, i) => (
              <Row key={q} q={q} a={a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
