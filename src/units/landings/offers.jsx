// /affiliate, /students, /packs/landing. Every external, checkout and form control is inert.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { ChartLineIcon, CheckIcon, CopyIcon, PaperPlaneTiltIcon, ShareNetworkIcon, TicketIcon, UserCheckIcon, UserPlusIcon, WalletIcon } from '@phosphor-icons/react'
import { FadeUp, HeadingWipe, IsoFigure, LineReveal, LogoMark, NumberRoller, Section, SliderRow, inert, useReveal } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion, useReducedMotion } from '../../lib/motion'
import { scrollToTarget } from '../../lib/scroll'
import { EndCta, FaqSection } from '../closers'
import { StackSlider } from '../stacks'
import copy from './copy.json'
import { Band, Btn, Facts, FigureGrid, GroundHero, SectionHead, Steps, itemsFor } from './shared'

const TBC = '--' // partner rates and prices are not published: every amount is a placeholder
const BIG = 'text-[calc(24px+2vw)] leading-[1.2] font-medium tracking-[-0.03em] tabular-nums'
const MID = 'text-[calc(21.6px+0.75vw)] leading-[1.3] font-medium tracking-[-0.02em] tabular-nums'
const PANEL = 'flex flex-col justify-between gap-24 bg-background p-16 text-foreground'

/* ---------- affiliate ---------- */

function Earnings() {
  const ref = useRef(null)
  const tl = useRef(null)
  useLayoutEffect(() => {
    if (!reducedMotion()) gsap.set(ref.current.querySelectorAll('[data-row]'), { autoAlpha: 0 })
  }, [])
  useReveal(ref, (el) => {
    if (reducedMotion()) return
    tl.current = gsap
      .timeline()
      .fromTo(el.querySelectorAll('[data-bar]'), { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: 'expo.out', stagger: 0.03 }, 0)
      .fromTo(el.querySelectorAll('[data-row]'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'expo.out', stagger: 0.08 }, 0.35)
    return tl.current
  }, { mode: 'enter' })
  return (
    <div ref={ref} aria-hidden="true" data-theme="dark" onPointerEnter={() => !tl.current?.isActive() && tl.current?.restart()} className="w-full max-w-360 lg:w-360">
      <div className="flex items-center justify-between border-b border-foreground/10 px-16 py-12 text-body-sm">
        <span className="font-medium">Partners</span>
        <span className="text-foreground-muted">5 referrals a month</span>
      </div>
      <div className="px-16 pt-16">
        <p className="text-body-sm text-foreground-muted">Your first year</p>
        <p className={MID}>{TBC}</p>
      </div>
      <div className="flex h-88 items-end gap-3 px-16 pt-16">
        {Array.from({ length: 18 }, (_, i) => (
          <div key={i} data-bar className="flex h-full flex-1 origin-bottom flex-col justify-end">
            {i >= 12 && <div className="h-1/2 bg-brand" />}
            <div className="h-1/2 bg-foreground/25" />
          </div>
        ))}
      </div>
      <div className="flex gap-16 px-16 pt-8 pb-16 text-body-sm text-foreground-muted">
        <span className="flex items-center gap-6"><span className="size-8 bg-foreground/25" />New</span>
        <span className="flex items-center gap-6"><span className="size-8 bg-brand" />Renewals</span>
      </div>
      <ul className="border-t border-foreground/10 text-body-sm">
        {[['Candidate referral', TBC, true], ['Recruiter referral', TBC], ['College referral', TBC]].map(([label, value, brand]) => (
          <li key={label} data-row className="flex items-center justify-between border-b border-foreground/10 px-16 py-10 last:border-b-0">
            <span className="text-foreground-muted">{label}</span>
            <span className={clsx('tabular-nums', brand && 'text-brand')}>{value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// bar heights only (illustrative); no amount is shown
const PLANS = [
  { id: 'soloYearly', price: 240, first: 12, renews: 1 },
  { id: 'soloQuarterly', price: 87, first: 30, renews: 4 },
  { id: 'studio', price: 720, first: 12, renews: 1 },
  { id: 'kit', price: 149, first: 12, renews: 0 },
]

function Calculator() {
  const t = copy.affiliate.earnings
  const [referrals, setReferrals] = useState(5)
  const [selected, setSelected] = useState('soloYearly')
  const rows = PLANS.map((p) => ({
    ...p,
    label: t[p.id],
    yearOne: referrals * p.price * 0.25 * p.first,
    recurring: 12 * referrals * p.price * 0.25 * p.renews,
  }))
  const row = rows.find((r) => r.id === selected)
  const max = Math.max(...rows.map((r) => r.yearOne))
  return (
    <div data-theme="dark" className="p-24 sm:p-32 lg:p-48">
      <div className="grid items-end gap-32 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <p className="text-body-sm text-foreground-muted">{t.big.replace('{referrals}', referrals)}</p>
          <NumberRoller value={TBC} className="text-display" />
          <p className="text-body-sm text-foreground-muted">{row.recurring ? t.then.replace('{recurring}', TBC) : t.once}</p>
        </div>
        <div className="lg:col-span-5">
          <SliderRow label={t.referrals} value={referrals} min={1} max={50} step={1} onChange={setReferrals} />
        </div>
      </div>
      <div className="mt-40 grid grid-cols-4 gap-12 border-t border-foreground/15 pt-32 lg:gap-24">
        {rows.map((r) => {
          const on = r.id === selected
          return (
            <button key={r.id} type="button" aria-pressed={on} aria-label={`${r.label}: to be confirmed`} onClick={() => setSelected(r.id)} className="group flex flex-col text-left">
              <span className="flex h-96 items-end lg:h-160">
                <span className={clsx('block h-full w-full origin-bottom transition-[transform,background-color] duration-500 ease-expo-out', on ? 'bg-brand' : 'bg-foreground/15 group-hover:bg-foreground/30')} style={{ transform: `scaleY(${r.yearOne / max})` }} />
              </span>
              <span className={clsx('mt-12 text-body-sm transition-colors duration-200', on ? 'text-foreground' : 'text-foreground-muted group-hover:text-foreground')}>{r.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const AFFILIATE_ICONS = [UserPlusIcon, ShareNetworkIcon, ChartLineIcon, WalletIcon]

export function AffiliatePage() {
  const t = copy.affiliate
  const link = <Btn>{t.hero.cta}</Btn>
  const side = 'hidden lg:flex'
  return (
    <>
      <GroundHero tone="dusk" title={'Partner with KareerGrowth,\nand grow hiring together.'} body={t.hero.body} actions={link}>
        <div className="flex w-full items-stretch justify-center gap-24">
          <FadeUp mode="enter" delay={0.45} className={side}>
            <div data-theme="dark" className={clsx(PANEL, 'w-240')}>
              <div className="flex flex-col gap-12">
                <p className="text-body-sm text-foreground-muted">Your link</p>
                <div className="flex items-center justify-between gap-12 border border-foreground/15 px-12 py-8">
                  <span className="truncate text-body-sm">kareergrowth.com</span>
                  <CopyIcon weight="fill" aria-hidden="true" className="size-14 shrink-0 text-brand" />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <p className={BIG}>-- days</p>
                <p className="text-body-sm text-foreground-muted">Referral window: to be confirmed</p>
              </div>
            </div>
          </FadeUp>
          <FadeUp mode="enter" delay={0.5} className="flex w-full max-w-360 lg:w-auto">
            <Earnings />
          </FadeUp>
          <FadeUp mode="enter" delay={0.55} className={side}>
            <div data-theme="dark" className={clsx(PANEL, 'w-240')}>
              <p className="flex items-center gap-8 text-body-sm text-foreground-muted"><span className="size-8 bg-brand" />New referral</p>
              <div className="flex flex-col gap-4">
                <p className={BIG}>--</p>
                <p className="text-body-sm text-foreground-muted">Rate to be confirmed</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </GroundHero>

      <Band theme="light" title={t.earnings.headline} action={link}>
        <FadeUp delay={0.15}><Calculator /></FadeUp>
      </Band>

      <Band max="max-w-[18ch]" title={'Why it\'s an easy\nrecommendation.'} action={link} actionBelow>
        <FigureGrid cells={[{ ...t.why.paid, figure: 'trio' }, { ...t.why.clip, figure: 'box' }, { ...t.why.payout, figure: 'stack' }]} />
      </Band>

      <Band theme="light" max="max-w-[14ch]" title={'Four steps.\nOne link.'} action={link} actionBelow>
        <Steps steps={t.how.steps.map((s, i) => ({ ...s, Icon: AFFILIATE_ICONS[i] }))} />
      </Band>

      <FaqSection items={t.faq.items} title={t.faq.headline} lead={t.faq.subtext} />
      <EndCta title={'A recommendation\nyou\'d make anyway.'} text={t.endCta.subtext} actions={<>{link}<Btn href="/pricing" theme="surface">{t.endCta.secondary}</Btn></>} />
    </>
  )
}

/* ---------- students ---------- */

const FIELD = 'w-full border border-foreground/15 bg-surface px-16 text-body outline-none transition-colors duration-300 ease-expo-out placeholder:text-foreground/35 hover:border-foreground/30 focus:border-foreground/60'

function Field({ label, optional, hint, count, children }) {
  return (
    <label className="block">
      <span className="mb-8 flex items-baseline justify-between gap-12 text-body-sm">
        <span>{label} {optional && <span className="text-foreground-muted">(optional)</span>}</span>
        {count !== undefined && <span className="text-foreground-muted tabular-nums">{count}/500</span>}
      </span>
      {children}
      {hint && <span className="mt-8 block text-body-sm text-foreground-muted">{hint}</span>}
    </label>
  )
}

function RequestForm() {
  const f = copy.students.form
  const [note, setNote] = useState('')
  const input = (type, placeholder) => <input type={type} placeholder={placeholder} className={clsx(FIELD, 'h-48')} />
  return (
    <form onSubmit={inert} noValidate className="flex flex-col gap-24">
      <div className="grid gap-24 sm:grid-cols-2 sm:gap-16">
        <Field label={f.nameLabel}>{input('text', f.namePlaceholder)}</Field>
        <Field label={f.universityLabel}>{input('text', f.universityPlaceholder)}</Field>
      </div>
      <Field label={f.emailLabel} hint={f.emailHint}>{input('email', f.emailPlaceholder)}</Field>
      <Field label={f.proofLabel} optional hint={f.proofHint}>{input('url', f.proofPlaceholder)}</Field>
      <Field label={f.noteLabel} optional count={note.length}>
        <textarea rows={3} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} className={clsx(FIELD, 'block resize-y py-12')} />
      </Field>
      <div><Btn type="submit">{f.submit}</Btn></div>
    </form>
  )
}

const STUDENT_ICONS = [PaperPlaneTiltIcon, UserCheckIcon, TicketIcon]

export function StudentsPage() {
  const t = copy.students
  const ask = <Btn onClick={() => scrollToTarget('#student-form')}>Get started</Btn>
  return (
    <>
      <GroundHero tone="dusk" title={t.title} body={t.hero} actions={ask}>
        <div className="flex w-full items-stretch justify-center gap-24">
          <FadeUp mode="enter" delay={0.45} className="hidden lg:flex">
            <div data-theme="dark" className={clsx(PANEL, 'w-260 p-20')}>
              <div className="flex flex-col gap-16">
                <p className="text-body-sm text-foreground-muted">Your journey</p>
                <ul className="flex flex-col gap-12">
                  {['Profile set up', 'Mock interview done', 'Resume tailored'].map((s) => (
                    <li key={s} className="flex items-center gap-12 text-body-sm"><CheckIcon aria-hidden="true" className="size-16 shrink-0 text-brand" />{s}</li>
                  ))}
                </ul>
              </div>
              <p className="border-t border-foreground/10 pt-16 text-body-sm text-foreground-muted">Practice at your pace</p>
            </div>
          </FadeUp>
          <FadeUp mode="enter" delay={0.5} className="flex w-full max-w-380">
            <div data-theme="dark" className="flex w-full flex-col">
              <div className="flex items-center gap-12 border-b border-foreground/10 p-20">
                <span className="flex size-36 shrink-0 items-center justify-center bg-foreground/6"><LogoMark className="w-20" /></span>
                <span className="flex flex-col text-body-sm">
                  <span className="font-medium">KareerGrowth Student</span>
                  <span className="text-foreground-muted">Candidate workspace</span>
                </span>
              </div>
              <ul className="px-20 text-body-sm">
                <li className="flex justify-between border-b border-foreground/10 py-12"><span className="text-foreground-muted">Student plan</span><span>--</span></li>
                <li className="flex justify-between border-b border-foreground/10 py-12">
                  <span className="flex items-center gap-8"><CheckIcon aria-hidden="true" className="size-14 text-brand" />Student discount</span>
                  <span className="text-brand">--</span>
                </li>
              </ul>
              <div className="flex flex-col gap-4 px-20 pt-24">
                <p className="text-body-sm text-foreground-muted">Price to be confirmed</p>
                <p className={BIG}>--</p>
                <p className="text-body-sm text-foreground-muted">No student discount published</p>
              </div>
              <div className="mt-auto p-20 pt-24">
                <span className="flex h-40 items-center justify-center bg-brand text-body-sm font-medium text-ink">Get started</span>
              </div>
            </div>
          </FadeUp>
          <FadeUp mode="enter" delay={0.55} className="hidden lg:flex">
            <div data-theme="dark" className={clsx(PANEL, 'w-260 p-20')}>
              <div className="flex flex-col gap-16">
                <p className="text-body-sm text-foreground-muted">Practice Hub</p>
                <img src="/media/img/kits_menu_menu-thumbnail.gif" alt="" className="aspect-[16/10] w-full object-cover" />
              </div>
              <div className="flex flex-col gap-4">
                <p className="flex items-baseline gap-8"><span className={MID}>--</span><s className="text-body-sm text-foreground-muted">--</s></p>
                <p className="text-body-sm text-foreground-muted">Price to be confirmed</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </GroundHero>

      <Band theme="light" max="max-w-[16ch]" title={'Three steps\nto get ready.'} action={ask}>
        <Steps steps={t.steps.map((s, i) => ({ ...s, Icon: STUDENT_ICONS[i] }))} />
      </Band>

      <Band max="max-w-[24ch]" title={t.covers.headline} action={ask}>
        <FigureGrid cells={[{ ...t.covers.solo, figure: 'slabs' }, { ...t.covers.kit, figure: 'stack' }, { ...t.covers.formats, figure: 'trio' }]} />
      </Band>

      <Section theme="light" id="student-form" className="scroll-mt-96 py-64 lg:py-160">
        <div className="wrap grid grid-cols-12 gap-y-48 lg:gap-x-24">
          <div className="col-span-12 flex flex-col gap-16 lg:col-span-5">
            <HeadingWipe text={t.request.headline} className="text-h2" />
            <LineReveal className="max-w-[36ch] text-body-lg text-foreground-muted">{t.request.subtext}</LineReveal>
          </div>
          <FadeUp className="col-span-12 lg:col-span-6 lg:col-start-7"><RequestForm /></FadeUp>
        </div>
      </Section>

      <FaqSection items={t.faq} title="Questions." lead={t.faqLead} />
      <EndCta title={t.endCta.headline} text={t.endCta.subtext} actions={<>{ask}<Btn href="/animations" theme="surface">Explore features</Btn></>} />
    </>
  )
}

/* ---------- landing pack ---------- */

const PACK = ['capsule-hero', 'grid-chapters', 'text-fill-wave', 'gradient-footer', 'mega-menu', 'circular-slider', 'morphing-accordion']
const PACK_STACK = ['circular-slider', 'morphing-accordion', 'capsule-hero', 'grid-chapters', 'text-fill-wave', 'gradient-footer', 'mega-menu']
// this page captions the seven tiles with the seven Career Platform sections
const SECTIONS = ['Overview', 'Roadmap', 'Jobs', 'Resume', 'Portfolio', 'Auto Apply', 'My Profile']
const sectionsFor = (slugs) => itemsFor(slugs).map((item) => ({ ...item, title: SECTIONS[PACK.indexOf(item.slug)] }))

/** poster; the preview fades in on hover (tap toggles it on touch) */
function Tile({ item }) {
  const [on, setOn] = useState(false)
  const reduced = useReducedMotion()
  const video = useRef(null)
  useEffect(() => {
    if (on) video.current?.play().catch(() => {})
    else video.current?.pause()
  }, [on])
  return (
    <figure>
      <button
        type="button"
        aria-label={`Preview ${item.title}`}
        onPointerEnter={(e) => e.pointerType === 'mouse' && !reduced && setOn(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setOn(false)}
        onClick={(e) => e.nativeEvent.pointerType !== 'mouse' && !reduced && setOn((v) => !v)}
        className="relative block aspect-[16/10] w-full overflow-hidden border border-foreground/10 bg-surface"
      >
        <img src={item.cover} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        <video ref={video} src={on ? item.video : undefined} muted loop playsInline preload="none" className={clsx('absolute inset-0 size-full object-cover transition-opacity duration-300 ease-expo-out', on ? 'opacity-100' : 'opacity-0')} />
      </button>
      <figcaption className="mt-8 truncate text-mono-sm">{item.title}</figcaption>
    </figure>
  )
}

/** phones: price + buy bar, hidden while another buy button or the footer is on screen */
function BuyBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const check = () => {
      const visible = (el) => {
        const r = el.getBoundingClientRect()
        return r.bottom > 0 && r.top < window.innerHeight
      }
      setShow(![...document.querySelectorAll('[data-pack-cta], footer')].some(visible))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  return createPortal(
    <div data-theme="dark" aria-hidden={!show} inert={!show} className={clsx('fixed inset-x-0 bottom-0 z-[280] transition-transform duration-500 ease-expo-out lg:hidden', !show && 'pointer-events-none translate-y-full')}>
      <div className="wrap flex items-center justify-between gap-16 border-t border-foreground/10 py-12">
        <span className="text-body-sm text-foreground-muted">Price: --</span>
        <Btn href="/contact" size="sm">Book a demo</Btn>
      </div>
    </div>,
    document.body,
  )
}

export function PackPage() {
  const t = copy.pack
  const buy = <Btn href="/contact">Book a demo</Btn>
  const { pack, library } = t.packOrLibrary
  const card = ({ title, line, facts }, figure, action) => (
    <article data-iso-host className="col-span-12 flex flex-col gap-32 bg-background p-24 md:col-span-6 lg:p-40">
      <div className="flex h-140 items-center justify-center md:h-200">
        <div className="h-3/4 w-1/2"><IsoFigure variant={figure} /></div>
      </div>
      <div className="flex flex-col gap-12">
        <h3 className="text-h4">{title}</h3>
        <p className="text-body text-foreground-muted">{line}</p>
      </div>
      <Facts rows={facts.map((f) => [f.label, f.value])} className="max-w-420" />
      <div className="mt-auto">{action}</div>
    </article>
  )
  return (
    <>
      <GroundHero
        tone="violet"
        fixed
        title={'Your career, mapped\nand accelerated.'}
        body={t.hero.body}
        actions={<div data-pack-cta className="flex flex-wrap items-center gap-24"><span className="text-h2 leading-none" title="Price to be confirmed">--</span>{buy}</div>}
      >
        <FadeUp mode="enter" delay={0.45} className="h-full w-full [&>div]:h-full! [&>div]:[--ss-gap:16px]!">
          <StackSlider items={sectionsFor(PACK_STACK)} />
        </FadeUp>
      </GroundHero>

      <Band theme="light" max="max-w-[22ch]" title={'Seven sections.\nOne platform.'} action={buy}>
        <ul className="grid grid-cols-2 gap-x-12 gap-y-24 max-lg:[&>li:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-3 lg:gap-x-24 lg:gap-y-40">
          {sectionsFor(PACK).map((item) => (
            <FadeUp as="li" key={item.slug}><Tile item={item} /></FadeUp>
          ))}
        </ul>
      </Band>

      <Band max="max-w-[24ch]" title={t.why.headline} action={buy}>
        <FigureGrid cells={[{ ...t.why.formats, figure: 'trio' }, { ...t.why.values, figure: 'slabs' }, { ...t.why.forever, figure: 'steps' }]} />
      </Band>

      <Section theme="light" className="py-64 lg:py-160">
        <div className="wrap flex flex-col gap-48 lg:gap-64">
          <SectionHead title={'Career, or the\nwhole platform.'} lead={t.packOrLibrary.sub} max="max-w-[22ch]" />
          <FadeUp className="grid grid-cols-12 gap-px border border-border bg-border">
            {card(pack, 'stack', <span data-pack-cta className="inline-block">{buy}</span>)}
            {card(library, 'slabs', <Btn href="/pricing" theme="surface">{library.cta}</Btn>)}
          </FadeUp>
        </div>
      </Section>

      <FaqSection items={t.faq.items} title={t.faq.headline} lead={t.faq.subtext} />
      <div data-pack-cta>
        <EndCta title={'Your career, mapped\nand accelerated.'} text={t.endCta.subtext} actions={<>{buy}<Btn href="/animations" theme="surface">{t.endCta.secondary}</Btn></>} />
      </div>
      <BuyBar />
    </>
  )
}
