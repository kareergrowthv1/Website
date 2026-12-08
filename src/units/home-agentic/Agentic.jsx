import { useEffect, useRef, useState } from 'react'
import { CaretRight } from '@phosphor-icons/react'
import clsx from 'clsx'
import { BrandLogo, Button, FadeUp, HeadingWipe, Section, Segmented } from '../../components'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion, useInView } from '../../lib/motion'
import { agentQuote } from '../../data/testimonials'
import { Orb } from './Orb'

const AGENTS = [
  { value: 'claude', label: 'LinkedIn', logo: 'claude-code', action: 'View LinkedIn', text: 'Publish roles directly from KareerGrowth to your LinkedIn company page. No copy-paste, no formatting rework.' },
  { value: 'cursor', label: 'Slack', logo: 'cursor', action: 'Add to Slack', text: 'Configurable Slack notifications trigger on every candidate milestone: apply, assess, shortlist, offer.' },
  { value: 'vscode', label: 'Calendar', logo: 'vscode', action: 'Add calendar', text: 'Interview dates can be synced directly to Google Calendar or Outlook with one click, including joining links if the interview is virtual.' },
]
// no real setup command exists for these tabs
const PLACEHOLDER = '# Placeholder, not a real setup command'

const OPTIONS = AGENTS.map((a) => ({ value: a.value, label: a.label, icon: <BrandLogo name={a.logo} title="" className="size-14" /> }))

export function AgenticSection() {
  const root = useRef(null)
  const progress = useRef(null)
  const orbit = useRef(null)
  const panels = useRef([])
  const labels = useRef([])
  const angle = useRef({ deg: 0 })
  const timer = useRef(null)
  // turn counts net steps so the orbit always takes the short way round
  const [{ active, turn }, setState] = useState({ active: 0, turn: 0 })
  const [copied, setCopied] = useState(false)
  const inView = useInView(root, '0px')

  const select = (next) =>
    setState((s) => {
      const i = typeof next === 'function' ? next(s.active) : next
      return i === s.active ? s : { active: i, turn: s.turn + ((i - s.active + 4) % 3) - 1 }
    })
  const advance = () => select((i) => (i + 1) % 3)

  // labels sit on a circle 16px outside the ring, each anchored by its inner side
  const place = () => {
    const r = orbit.current.offsetWidth / 2 + 16
    labels.current.forEach((el, i) => {
      const a = ((i * 120 - angle.current.deg) * Math.PI) / 180
      const s = Math.sin(a)
      const c = Math.cos(a)
      el.style.transform = `translate(${r * s}px, ${-r * c}px) translate(${-50 + 50 * s}%, ${-50 - 50 * c}%)`
    })
  }

  useEffect(() => {
    const ro = new ResizeObserver(place)
    ro.observe(orbit.current)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      const instant = reducedMotion()
      gsap.to(angle.current, { deg: turn * 120, duration: instant ? 0 : 0.9, ease: 'expo.inOut', overwrite: true, onUpdate: place })
      labels.current.forEach((el, i) => gsap.to(el, { opacity: i === active ? 1 : 0.55, duration: instant ? 0 : 0.5, ease: 'expo.out', overwrite: true }))
      panels.current.forEach((el, i) => {
        if (i === active) gsap.fromTo(el, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: instant ? 0 : 0.5, delay: instant ? 0 : 0.125, ease: 'expo.out', overwrite: true })
        else gsap.to(el, { autoAlpha: 0, y: -8, duration: instant || !el.dataset.shown ? 0 : 0.25, overwrite: true })
        el.dataset.shown = i === active ? '1' : ''
      })
      setCopied(false)
    },
    { dependencies: [active, turn] },
  )

  // autoplay: the outline of the next button is the 6s timer
  useEffect(() => {
    if (reducedMotion()) return
    const tween = gsap.fromTo(progress.current, { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 6, ease: 'none', paused: true, onComplete: advance })
    timer.current = tween
    return () => tween.kill()
  }, [active])
  useEffect(() => {
    timer.current?.paused(!inView)
  }, [inView, active])

  const copy = () => navigator.clipboard?.writeText(PLACEHOLDER).then(() => setCopied(true), () => {})

  return (
    <Section theme="dark" className="overflow-hidden py-64 lg:py-160">
      <div ref={root} className="wrap grid grid-cols-12 items-center gap-x-24 gap-y-48">
        <div className="contents lg:col-span-5 lg:col-start-2 lg:flex lg:flex-col">
          <HeadingWipe text={'Fits into your\nhiring stack.'} className="col-span-12 text-h2" />

          <div className="order-3 col-span-12 flex min-w-0 flex-col items-start lg:order-none lg:mt-48">
            <div className="flex max-w-full items-stretch gap-8">
              <div className="flex min-w-0">
                <Segmented
                  label="Connect your tools"
                  options={OPTIONS}
                  value={AGENTS[active].value}
                  onChange={(v) => select(AGENTS.findIndex((a) => a.value === v))}
                  className="[&_[aria-selected=false]]:text-foreground/70 [&_[aria-selected=false]:hover]:text-foreground"
                />
              </div>
              <button
                type="button"
                aria-label="Next tool"
                onClick={advance}
                className="relative inline-flex w-45 shrink-0 items-center justify-center bg-surface transition-[background-color,scale] duration-200 ease-expo-out hover:bg-surface/85 active:scale-90"
              >
                <CaretRight weight="fill" size={16} />
                <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
                  <rect ref={progress} width="100" height="100" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2.5" strokeDasharray="400" strokeDashoffset="400" />
                </svg>
              </button>
            </div>

            <div className="mt-24 grid w-full max-w-[544px] grid-cols-[minmax(0,1fr)] lg:mt-32">
              {AGENTS.map((a, i) => (
                <div
                  key={a.value}
                  ref={(el) => (panels.current[i] = el)}
                  aria-hidden={i !== active}
                  inert={i !== active}
                  className={clsx('col-start-1 row-start-1 flex flex-col items-start gap-24', i !== 0 && 'invisible opacity-0')}
                >
                  <p className="text-body-lg text-foreground-muted">{a.text}</p>
                  <Button
                    theme="surface"
                    size="sm"
                    onClick={i === 0 ? copy : undefined}
                    title={i === 0 ? 'Local replica: copies a placeholder, not a real command' : 'Local replica: this button does nothing'}
                  >
                    {i === 0 && copied ? 'Copied placeholder' : a.action}
                  </Button>
                </div>
              ))}
            </div>

            <FadeUp as="figure" className="mt-64 flex w-full max-w-[544px] flex-col gap-24 lg:mt-80">
              <blockquote className="text-body-lg text-foreground-reading">{agentQuote.quote}</blockquote>
              <figcaption className="flex items-center gap-16">
                <a href={agentQuote.href} target="_blank" rel="noreferrer" aria-label="Customer company" className="flex size-40 shrink-0 items-center justify-center transition-opacity duration-300 ease-expo-out hover:opacity-70">
                  <BrandLogo name={agentQuote.logo} title="" className="h-32" />
                </a>
                <div className="flex flex-col gap-2">
                  <span className="text-body-sm font-medium">{agentQuote.name}</span>
                  <span className="text-body-sm text-foreground-muted">{agentQuote.role}</span>
                </div>
              </figcaption>
            </FadeUp>
          </div>
        </div>

        <div ref={orbit} className="relative order-2 col-span-12 mt-24 aspect-square w-[min(52vw,520px)] justify-self-center lg:order-none lg:col-span-6 lg:col-start-7 lg:mt-0">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
            <circle cx="50" cy="50" r="50" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <span aria-hidden="true" className="absolute top-0 left-1/2 size-8 -translate-1/2 bg-brand" />
          <Orb tab={active} />
          <div className="absolute top-1/2 left-1/2">
            {AGENTS.map((a, i) => (
              <button
                key={a.value}
                ref={(el) => (labels.current[i] = el)}
                type="button"
                tabIndex={-1}
                aria-label={a.label}
                onClick={() => select(i)}
                className="absolute top-0 left-0 flex items-center gap-8 text-body-sm whitespace-nowrap"
              >
                <BrandLogo name={a.logo} title="" className="size-20 lg:size-14" />
                <span className="max-lg:hidden">{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
