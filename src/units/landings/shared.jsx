// Blocks shared by the marketing landings: ground hero, section head, step rail, figure grid, problem rows.
import { useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowRightIcon, CheckIcon } from '@phosphor-icons/react'
import { Button, FadeUp, HeadingWipe, IsoFigure, LineReveal, Section } from '../../components'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { getItem } from '../../data/items'
import { StackSlider } from '../stacks'

export const Btn = Button

export const itemsFor = (slugs) => slugs.map(getItem).filter(Boolean)

const GROUNDS = { violet: '#7584af', dusk: '#b98e86', blue: '#6f9abb' }

export function Ground({ tone }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-cover bg-center" style={{ backgroundColor: GROUNDS[tone], backgroundImage: 'radial-gradient(120% 90% at 50% 0%, #ffffff40, #0000 60%), linear-gradient(#0000 55%, #14131433)' }}>
      <div className="noise" />
    </div>
  )
}

/**
 * h1 + lead + actions over a ground stage. While the first 0.6 viewport scrolls the background
 * layer shrinks to .88 and the foreground is clipped by the same inset.
 * fixed: stage height is fixed (content is cut); otherwise it grows with its content below lg.
 */
export function GroundHero({ tone, title, body, actions, fixed, children }) {
  const ref = useRef(null)
  const stage = useRef(null)
  useGSAP(() => {
    if (reducedMotion()) return
    gsap.fromTo(stage.current, { '--ground-scale': 1 }, {
      '--ground-scale': 0.88,
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${Math.round(0.6 * window.innerHeight)}`, scrub: true, invalidateOnRefresh: true },
    })
  })
  return (
    <section ref={ref} data-theme="dark" className="relative overflow-hidden">
      <div className="wrap flex flex-col gap-32 pt-112 pb-32 lg:gap-64 lg:pt-200 lg:pb-96">
        <div className="grid gap-24 lg:grid-cols-12 lg:items-end lg:gap-x-24">
          <HeadingWipe as="h1" mode="enter" text={title} className="text-h1 lg:col-span-7" />
          <div className="flex flex-col items-start gap-24 lg:col-span-4 lg:col-start-9">
            <LineReveal mode="enter" delay={0.2} className="text-body-lg text-foreground-muted">{body}</LineReveal>
            {actions && (
              <FadeUp mode="enter" delay={0.35}>
                <div className="flex flex-wrap items-center gap-12">{actions}</div>
              </FadeUp>
            )}
          </div>
        </div>
        <div ref={stage} className={clsx('relative', fixed ? 'h-[clamp(520px,44vw,680px)]' : 'min-h-520 lg:h-[clamp(520px,44vw,680px)] lg:min-h-0')}>
          <div className="absolute inset-0 [transform:scale(var(--ground-scale,1))]">
            <Ground tone={tone} />
          </div>
          <div className={clsx('relative z-[1] flex items-center justify-center [clip-path:inset(calc((1_-_var(--ground-scale,1))*50%))]', fixed ? 'h-full' : 'min-h-[inherit] px-24 py-48 lg:h-full lg:px-48')}>
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}

/** h2 left, action right (stacked below lg). hideAction: the caller repeats the action under the content */
export function SectionHead({ title, lead, action, hideAction, max = 'max-w-[20ch]' }) {
  return (
    <div className="flex flex-col gap-16">
      <div className="flex flex-col items-start gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-48">
        <HeadingWipe text={title} className={clsx('text-h2', max)} />
        {action && <FadeUp delay={0.15} className={clsx('shrink-0', hideAction && 'hidden lg:block')}>{action}</FadeUp>}
      </div>
      {lead && <LineReveal className="max-w-[52ch] text-body-lg text-foreground-muted">{lead}</LineReveal>}
    </div>
  )
}

export function Band({ theme = 'dark', title, lead, action, actionBelow, max, className, children, ...rest }) {
  return (
    <Section theme={theme} className={clsx('py-64 lg:py-160', className)} {...rest}>
      <div className="wrap flex flex-col gap-48 lg:gap-64">
        <SectionHead title={title} lead={lead} action={action} hideAction={actionBelow} max={max} />
        {children}
        {action && actionBelow && <FadeUp className="lg:hidden">{action}</FadeUp>}
      </div>
    </Section>
  )
}

const code = (text) =>
  text.split('`').map((part, i) => (i % 2 ? <code key={i} className="bg-foreground/6 px-6 py-1 font-mono text-[0.9em] text-foreground">{/^(admin|candidate)\.kareergrowth\.com$/.test(part) ? <a href={`https://${part}/login`}>{part}</a> : part}</code> : part))

const ARC = 'M 1 100 A 99 99 0 0 1 199 100'
const HALVES = ['M 100 1 A 99 99 0 0 0 1 100', 'M 100 1 A 99 99 0 0 1 199 100']
const COLS = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

/** numbered steps with a dashed half circle; the active one (hover, or the one in view on a phone) draws in brand */
export function Steps({ steps }) {
  const ref = useRef(null)
  const id = useId()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const list = ref.current
    const rows = [...list.children]
    const ratios = new Map()
    const io = new IntersectionObserver((entries) => {
      if (window.innerWidth >= 768) return
      entries.forEach((e) => ratios.set(e.target, e.intersectionRatio))
      const i = rows.findIndex((r) => (ratios.get(r) ?? 0) >= 0.6)
      if (i >= 0) setActive(i)
    }, { root: list, threshold: 0.6 })
    rows.forEach((r) => io.observe(r))
    return () => io.disconnect()
  }, [steps.length])

  return (
    <FadeUp>
      <ol ref={ref} data-lenis-prevent-horizontal className={clsx('rail grid grid-cols-1 gap-y-48 [--rail-gap:0px] [--rail-item:78%] sm:grid-cols-2 sm:[--rail-item:46%]', COLS[steps.length])}>
        {steps.map(({ title, body, Icon }, i) => {
          const on = i === active
          const grad = `${id}-${i}`
          return (
            <li key={title} onPointerEnter={() => setActive(i)} className="flex flex-col border-l border-dashed border-foreground/20 px-16 lg:px-20">
              <div className="flex items-center gap-8">
                <span className="text-body-sm text-foreground-muted tabular-nums">{String(i + 1).padStart(2, '0')}.</span>
                <h3 className="text-body-sm font-medium">{title}</h3>
                <ArrowRightIcon aria-hidden="true" className={clsx('size-14 text-brand transition-[scale] duration-300 ease-drift', on ? 'scale-100' : 'scale-0')} />
              </div>
              <p className="mt-8 max-w-[30ch] text-body-sm text-foreground-muted">{code(body)}</p>
              <div className="-mx-16 mt-auto w-[calc(100%+32px)] self-center pt-56 lg:-mx-20 lg:w-[calc(100%+40px)]">
                <div className="relative">
                  <svg viewBox="0 0 200 102" aria-hidden="true" className="block h-auto w-full overflow-visible">
                    <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="var(--brand)" stopOpacity="0.16" />
                      <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
                    </linearGradient>
                    <path d={`${ARC} Z`} fill={`url(#${grad})`} className={clsx('transition-opacity duration-500 ease-drift', on ? 'opacity-100' : 'opacity-0')} />
                    <path d={ARC} fill="none" stroke="currentColor" strokeDasharray="1.5 4" vectorEffect="non-scaling-stroke" className="text-foreground/30" />
                    {HALVES.map((d) => (
                      <path key={d} d={d} fill="none" strokeWidth="1.25" pathLength="1" strokeDasharray="1" style={{ strokeDashoffset: on ? 0 : 1 }} className="stroke-brand transition-[stroke-dashoffset] duration-500 ease-drift" />
                    ))}
                    {[0, 197].map((x) => <rect key={x} x={x} y="99" width="3" height="3" className={on ? 'fill-brand' : 'fill-foreground/40'} />)}
                  </svg>
                  <span className={clsx('absolute top-0 left-1/2 flex size-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-foreground/20 bg-background transition-colors duration-300 ease-drift', on ? 'text-brand' : 'text-foreground-muted')}>
                    <Icon weight="fill" className="size-16" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </FadeUp>
  )
}

/** 3-up hairline grid with an isometric figure that moves while the cell is hovered */
export function FigureGrid({ cells }) {
  return (
    <FadeUp className="grid grid-cols-12 gap-px border border-border bg-border">
      {cells.map(({ title, line, figure }) => (
        <div key={title} data-iso-host className="col-span-12 flex flex-col gap-32 bg-background p-24 lg:col-span-4 lg:p-40">
          <div className="flex h-160 items-center justify-center md:h-200 lg:h-260">
            <div className="h-3/5 w-3/5"><IsoFigure variant={figure} /></div>
          </div>
          <div className="flex flex-col gap-8">
            <h3 className="text-body font-bold">{title}</h3>
            <p className="max-w-[44ch] text-body-sm text-foreground-muted">{line}</p>
          </div>
        </div>
      ))}
    </FadeUp>
  )
}

const ROW_FIGURES = ['pair', 'trio', 'slabs', 'steps', 'sliders', 'box']

export function ProblemRows({ rows }) {
  return (
    <ol className="flex flex-col gap-8">
      {rows.map(({ title, body, aside, href }, i) => (
        <FadeUp as="li" key={title}>
          <a data-iso-host href={href} className="group relative grid grid-cols-[88px_minmax(0,1fr)] gap-x-20 gap-y-16 bg-surface p-12 transition-colors duration-300 ease-expo-out hover:bg-[color-mix(in_srgb,var(--surface)_92%,var(--foreground))] lg:grid-cols-[128px_64px_minmax(0,3fr)_minmax(0,4fr)_minmax(0,4fr)] lg:gap-x-32 lg:p-16">
            <div className="flex aspect-square items-center justify-center bg-background p-12 lg:p-16">
              <IsoFigure variant={ROW_FIGURES[i % ROW_FIGURES.length]} />
            </div>
            <span className="self-end text-h4 text-foreground-muted tabular-nums lg:self-start lg:pt-8">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="col-span-2 text-h4 transition-colors duration-300 group-hover:text-brand lg:col-span-1 lg:pt-8">{title}</h3>
            <div className="col-span-2 flex flex-col gap-16 lg:col-span-1 lg:pt-8">
              <p className="text-body-sm text-foreground/70">{body}</p>
              <p className="flex gap-10 text-body-sm">
                <CheckIcon aria-hidden="true" className="mt-3 size-14 shrink-0 text-brand" />
                {aside}
              </p>
            </div>
            <span aria-hidden="true" className="absolute top-12 right-12 flex size-40 -translate-x-8 items-center justify-center bg-surface text-brand opacity-0 transition-[opacity,translate] duration-300 ease-expo-out group-hover:translate-x-0 group-hover:opacity-100 max-lg:translate-x-0 max-lg:opacity-100 lg:top-16 lg:right-16">
              <ArrowRightIcon className="size-16" />
            </span>
          </a>
        </FadeUp>
      ))}
    </ol>
  )
}

/** light band: heading, line, then the angled stack slider */
export function SliderBand({ title, line, slugs }) {
  return (
    <Section theme="light" className="overflow-clip py-64 lg:py-160">
      <div className="wrap flex flex-col gap-16">
        <HeadingWipe text={title} className="text-h2" />
        <LineReveal className="max-w-[40rem] text-body-lg text-foreground-muted">{line}</LineReveal>
      </div>
      <div className="wrap">
        <div className="mt-32 lg:mt-176">
          <StackSlider items={itemsFor(slugs)} />
        </div>
      </div>
    </Section>
  )
}

export function Facts({ rows, className }) {
  return (
    <dl className={clsx('flex w-full flex-col text-body-sm', className)}>
      {rows.map(([term, value]) => (
        <div key={term} className="flex items-baseline justify-between gap-24 border-b border-foreground/15 py-10 last:border-b-0">
          <dt className="shrink-0 whitespace-nowrap text-foreground-muted">{term}</dt>
          <dd className="text-right">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** the shared CodeBlock with wrapped lines, like the original editor; no gutter below lg when `slim` */
export const WRAP_CODE = '[&_code]:min-w-0 [&_code]:whitespace-pre-wrap [&_code]:[overflow-wrap:anywhere]'
export const SLIM_CODE = 'max-lg:[&_pre_span[aria-hidden]]:hidden'
