import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { Minus, Plus } from '@phosphor-icons/react'
import { AvatarRow, Button, HeadingWipe, IsoFigure, NumberRoller, Segmented } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { plans, studioMonthly } from '../../data/pricing'
import { MenuFigure, PlateFigure, SeatsFigure } from './figures'

const CYCLES = [{ value: 'quarterly', label: 'Quarterly' }, { value: 'yearly', label: 'Yearly' }]
const MIN_SEATS = 2
const MAX_SEATS = 20

/** both labels stacked in one cell; they swap vertically (up when going to yearly) */
function Swap({ cycle, texts, className, itemClassName }) {
  const refs = useRef({})
  const prev = useRef(cycle)
  useLayoutEffect(() => {
    for (const [key, el] of Object.entries(refs.current)) gsap.set(el, { yPercent: key === cycle ? 0 : 110 })
  }, [])
  useEffect(() => {
    const from = prev.current
    prev.current = cycle
    if (from === cycle) return
    const dir = cycle === 'yearly' ? -1 : 1
    const duration = reducedMotion() ? 0 : 0.6
    gsap.to(refs.current[from], { yPercent: 110 * dir, duration, ease: 'kgInOut', overwrite: true })
    gsap.fromTo(refs.current[cycle], { yPercent: -110 * dir }, { yPercent: 0, duration, ease: 'kgInOut', overwrite: true })
  }, [cycle])
  return (
    <span className={clsx('grid overflow-hidden text-body-sm', className)}>
      {CYCLES.map(({ value }) => (
        <span key={value} ref={(el) => (refs.current[value] = el)} aria-hidden={value !== cycle} className={clsx('whitespace-nowrap [grid-area:1/1]', itemClassName)}>
          {texts[value]}
        </span>
      ))}
    </span>
  )
}

/** rolling monthly price, struck quarterly price, billed total, free months */
function Price({ cycle, quarter, year, plan, muted, gap = 'gap-8' }) {
  const yearly = cycle === 'yearly'
  const month = yearly ? year : quarter
  return (
    <div className={clsx('flex flex-col', gap)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4">
        <div className="inline-flex items-baseline text-h2">
          <NumberRoller value={month} />
          {yearly && <s className={clsx('ml-8 text-body font-normal tracking-normal', muted)}>{quarter}</s>}
          <span className={clsx('text-body font-normal tracking-normal', 'ml-4', muted)}>/month</span>
        </div>
        <Swap
          cycle={cycle}
          texts={{ quarterly: plan.quarterly.billed, yearly: plan.yearly.billed }}
          className={clsx('basis-full sm:basis-auto', muted)}
          itemClassName="justify-self-start sm:justify-self-end"
        />
      </div>
      <Swap cycle={cycle} texts={{ quarterly: ' ', yearly: plan.yearly.free }} className="text-brand" itemClassName="justify-self-start" />
    </div>
  )
}

function Features({ items, strong, className }) {
  return (
    <ul className="flex flex-col gap-8">
      {items.map((item, i) => (
        <li key={item} className={clsx('text-body-sm', className, i >= strong && 'opacity-60')}>{item}</li>
      ))}
    </ul>
  )
}

/** Solo / Studio shell. compact (the /pricing page): small art top right. Otherwise large centred art on desktop. */
function Plan({ label, figure, featured, compact, children }) {
  return (
    <article data-iso-host className={clsx('relative flex flex-col gap-24 overflow-hidden p-24 lg:p-32', featured ? 'bg-black text-white' : 'bg-background')}>
      <div className={clsx('grid grid-cols-[1fr_auto] items-start gap-x-16', !compact && 'lg:gap-y-24')}>
        <div className="flex flex-col items-start gap-8">
          <p className={clsx('text-body-sm', featured ? 'text-white/75' : 'text-foreground-muted')}>{label}</p>
          {featured && <span className={clsx('bg-white/15 px-8 py-4 text-body-sm', !compact && 'lg:hidden')}>Highlighted</span>}
        </div>
        {featured && !compact && <span className="hidden bg-white/15 px-8 py-4 text-body-sm lg:col-start-2 lg:row-start-1 lg:block">Highlighted</span>}
        <div
          aria-hidden="true"
          className={clsx('col-start-2 row-start-1 flex h-72 w-104 items-center justify-center sm:w-136', !compact && 'lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:h-120 lg:w-auto')}
          style={featured ? { '--brand': '#fff', '--background': '#000', color: '#fff' } : undefined}
        >
          {figure}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-24">{children}</div>
    </article>
  )
}

function Stepper({ seats, onChange }) {
  const button = (label, Icon, step, disabled) => (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(seats + step)}
      className="relative inline-flex size-32 items-center justify-center bg-foreground/5 transition-[background-color,scale] duration-200 ease-expo-out after:absolute after:-inset-6 enabled:hover:bg-foreground/10 enabled:active:scale-90 disabled:opacity-40"
    >
      <Icon size={14} />
    </button>
  )
  return (
    <div className="flex items-center gap-8">
      {button('Remove a seat', Minus, -1, seats <= MIN_SEATS)}
      <span aria-live="polite" className="min-w-[5.5ch] text-center text-body tabular-nums">{seats} seats</span>
      {button('Add a seat', Plus, 1, seats >= MAX_SEATS)}
    </div>
  )
}

const KITS = [
  { title: 'Recruiter Suite', line: 'Screening, assessment and ranking, built as one system.', tools: 'Recruiter tools', figure: <PlateFigure /> },
  { title: 'College Suite', line: 'Campus drives and placements, built as one system.', tools: 'Placement tools', figure: <MenuFigure /> },
]

function Kit({ title, line, tools, figure, compact }) {
  const { price, struck, note } = plans.kit
  return (
    <article data-iso-host className="flex flex-1 flex-col gap-16 bg-background p-24 lg:p-32">
      <div className="flex items-start justify-between gap-16">
        <div className="flex flex-col gap-8">
          <p className="text-body-sm text-foreground-muted">{title}</p>
          <p className="text-h3">
            {price} <s className="text-body font-normal tracking-normal text-foreground-muted">{struck}</s>
            <span className="block text-body-sm font-normal tracking-normal text-foreground-muted sm:inline"> {note}</span>
          </p>
        </div>
        <div aria-hidden="true" className="flex h-88 w-88 shrink-0 items-center justify-center sm:w-120">{figure}</div>
      </div>
      <div className="flex flex-col gap-12">
        <p className="text-body-sm">{line}</p>
        {!compact && <Features items={[`${tools}, built as one system`, 'Candidates, Recruiters, Colleges', 'Separate from candidate access']} strong={1} />}
      </div>
      <div className="mt-auto">
        <Button href="/contact" theme="surface" full>Get {title}</Button>
      </div>
    </article>
  )
}

export function PricingCards({ titleAs = 'h2' }) {
  const [cycle, setCycle] = useState('yearly')
  const [seats, setSeats] = useState(MIN_SEATS)
  const page = titleAs === 'h1'
  const { solo, studio } = plans
  const seatQuarter = studioMonthly(seats, 'quarterly')
  const seatYear = studioMonthly(seats, 'yearly')

  return (
    <div className={clsx('flex flex-col', page ? 'gap-40' : 'gap-48 lg:gap-64')}>
      <div className="flex flex-wrap items-end justify-between gap-24">
        <div className="flex flex-col gap-16">
          <HeadingWipe as={titleAs} mode={page ? 'enter' : 'scroll'} text={'One platform.\nPricing on request.'} className="max-w-[20ch] text-h2" />
          <AvatarRow mode={page ? 'enter' : 'scroll'} className="text-foreground-muted" />
        </div>
        <div className="inline-flex flex-col items-center">
          <Segmented variant="invert" label="Billing cycle" options={CYCLES} value={cycle} onChange={setCycle} />
          <div
            className="grid w-full overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-power3-out"
            style={{ gridTemplateRows: cycle === 'quarterly' ? '1fr' : '0fr', opacity: cycle === 'quarterly' ? 1 : 0 }}
            inert={cycle !== 'quarterly'}
          >
            <div className="min-h-0 text-center">
              <button type="button" onClick={() => setCycle('yearly')} className="mt-12 inline-flex items-center gap-8 text-mono-sm text-brand transition-opacity duration-400 ease-power3-out hover:opacity-80">
                <span aria-hidden="true" className="relative inline-flex size-8">
                  <span className="absolute inset-0 animate-ping bg-brand opacity-60" />
                  <span className="relative block size-full bg-brand" />
                </span>
                Pricing to be confirmed
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="rail grid gap-px border border-foreground/15 bg-foreground/15 [--rail-gap:0px] [--rail-item:85%] max-md:border-0 max-md:bg-transparent max-md:*:border-y max-md:*:border-r max-md:*:border-foreground/15 md:grid-cols-2 xl:grid-cols-3 max-md:[&>:first-child]:border-l">
        <Plan label="Candidates" featured compact={page} figure={<IsoFigure variant="cube" />}>
          <Price
            cycle={cycle}
            quarter={solo.quarterly.month}
            year={solo.yearly.month}
            plan={solo}
            muted="text-white/75"
          />
          <p className="text-body-sm text-white/85">For job seekers building resumes and practising.</p>
          <Features
            strong={2}
            items={['AI Resume Studio', '4-round AI mock interviews', 'Smart job search', 'Application tracker', 'Practice Hub', 'Fake offer detection']}
          />
          <div className="mt-auto">
            <Button href="https://candidate.kareergrowth.com/login" full>Get started</Button>
          </div>
        </Plan>

        <Plan label="Recruiters, per seat" compact={page} figure={<SeatsFigure seats={seats} />}>
          <div className="flex flex-col gap-12">
            <Price
              cycle={cycle}
              quarter={seatQuarter}
              year={seatYear}
              plan={studio}
              muted="text-foreground-muted"
              gap="gap-12"
            />
            <Stepper seats={seats} onChange={setSeats} />
          </div>
          <p className="text-body-sm text-foreground-muted">For recruiting teams and colleges screening and placing talent at scale.</p>
          <Features
            strong={2}
            items={['AI candidate screening', 'Smart resume match and ranking', 'Intelligent skills assessment', 'Automated interview scheduler', 'Predictive hiring analytics']}
          />
          <div className="mt-auto flex flex-col gap-12">
            <p className="text-body-sm text-foreground-muted">
              <a href="mailto:support@kareergrowth.com" className="text-link">Large team? Email us.</a>
            </p>
            <Button href="/contact" theme="surface" full>Book a demo</Button>
          </div>
        </Plan>

        <div className="flex flex-col gap-px max-md:bg-foreground/15 max-md:bg-clip-padding md:col-span-2 xl:col-span-1">
          {KITS.map((kit) => (
            <Kit key={kit.title} {...kit} compact={page} />
          ))}
        </div>
      </div>
    </div>
  )
}
