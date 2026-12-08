import { useRef, useState } from 'react'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { BrandLogo, HeadingWipe, Section } from '../../components'
import { gsap, SplitText, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { testimonials } from '../../data/testimonials'

const ARROW = 'inline-flex size-40 items-center justify-center bg-surface transition-[background-color,scale] duration-200 ease-expo-out hover:bg-surface/85 active:scale-90'
const LOGO_HEIGHT = { 'customer-6': 'h-16', 'customer-7': 'h-20' }

export function TestimonialsSection() {
  const root = useRef(null)
  const quotes = useRef([])
  const [{ index, dir }, setState] = useState({ index: 0, dir: 1 })
  const current = useRef(0)
  const shown = useRef(0)
  const swap = useRef(null)
  const go = (d) => setState((s) => ({ index: (s.index + d + testimonials.length) % testimonials.length, dir: d }))
  current.current = index

  // split every quote into masked lines; re-split when the width or fonts change
  useGSAP(
    () => {
      gsap.set('[data-name]:not(:first-child), [data-role]:not(:first-child)', { yPercent: 110 })
      quotes.current.forEach((el, i) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (split) => {
            gsap.set(split.lines, { yPercent: i === current.current ? 0 : 110 })
            el.splitLines = split.lines
            el.style.visibility = ''
          },
        })
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      const from = shown.current
      if (from === index) return
      shown.current = index
      const instant = reducedMotion()
      const q = gsap.utils.selector(root)
      // killTweensOf misses not-yet-started stagger children, so the whole previous swap is killed
      swap.current?.kill()
      const tl = (swap.current = gsap.timeline())
      const groups = [quotes.current.map((el) => el.splitLines ?? el), q('[data-name]'), q('[data-role]')]
      groups.forEach((items) =>
        items.forEach((target, i) => {
          if (i === index)
            tl.fromTo(target, { yPercent: 110 * dir }, { yPercent: 0, duration: instant ? 0 : 0.8, stagger: instant ? 0 : 0.05, delay: instant ? 0 : 0.12, ease: 'kgInOut' }, 0)
          else if (i === from) tl.to(target, { yPercent: -110 * dir, duration: instant ? 0 : 0.6, stagger: instant ? 0 : 0.04, ease: 'kgInOut' }, 0)
          else gsap.set(target, { yPercent: 110 })
        }),
      )
      ;[q('[data-avatar]'), q('[data-logo]')].forEach((items) =>
        items.forEach((el) => gsap.to(el, { autoAlpha: Number(el.dataset.i) === index ? 1 : 0, duration: instant ? 0 : 0.8, ease: 'kgInOut', overwrite: true })),
      )
    },
    { dependencies: [index] },
  )

  return (
    <Section theme="light" className="py-64 lg:py-160">
      <div ref={root} className="wrap grid grid-cols-12 gap-x-24 gap-y-48">
        <div className="col-span-12 flex flex-col justify-between gap-48 lg:col-span-3">
          <HeadingWipe text="Customer quotes go here." className="text-h2 text-balance" />
          <div className="flex gap-8">
            <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} className={ARROW}>
              <CaretLeft weight="fill" size={16} />
            </button>
            <button type="button" aria-label="Next testimonial" onClick={() => go(1)} className={ARROW}>
              <CaretRight weight="fill" size={16} />
            </button>
          </div>
        </div>

        <figure className="col-span-12 flex flex-col gap-32 lg:col-span-8 lg:col-start-5" aria-live="polite">
          <blockquote className="grid">
            {testimonials.map((t, i) => (
              <p
                key={t.name}
                ref={(el) => (quotes.current[i] = el)}
                aria-hidden={i !== index}
                className="w-full text-h3 font-normal text-wrap [grid-area:1/1] lg:max-xl:tracking-[-0.04em]"
                style={i ? { visibility: 'hidden' } : undefined}
              >
                <span aria-hidden="true" className="hidden w-[4em] lg:inline-block" />
                {t.quote}
              </p>
            ))}
          </blockquote>

          <figcaption className="flex items-center gap-16">
            <div className="relative size-56 shrink-0 overflow-hidden">
              {testimonials.map((t, i) => (
                <img key={t.name} data-avatar data-i={i} src={t.avatar} alt="" className={`absolute inset-0 size-full object-cover ${i ? 'invisible opacity-0' : ''}`} />
              ))}
            </div>
            <div className="flex min-w-0 flex-col">
              <div className="grid overflow-hidden">
                {testimonials.map((t, i) => (
                  <p key={t.name} data-name aria-hidden={i !== index} className={`text-body font-medium [grid-area:1/1]`}>{t.name}</p>
                ))}
              </div>
              <div className="grid overflow-hidden">
                {testimonials.map((t, i) => (
                  <p key={t.name} data-role aria-hidden={i !== index} className={`text-body-sm text-foreground-muted [grid-area:1/1]`}>{t.role}</p>
                ))}
              </div>
            </div>
            <div className="ml-auto grid">
              {testimonials.map(
                (t, i) =>
                  t.logo && (
                    <a
                      key={t.name}
                      data-logo
                      data-i={i}
                      href={t.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center justify-end text-foreground-muted transition-colors duration-300 ease-expo-out [grid-area:1/1] hover:text-foreground ${i ? 'invisible opacity-0' : ''}`}
                    >
                      <BrandLogo name={t.logo} className={LOGO_HEIGHT[t.logo]} />
                    </a>
                  ),
              )}
            </div>
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
