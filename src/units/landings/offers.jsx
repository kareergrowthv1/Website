// /affiliate, /students, /packs/landing.
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { ChartLineIcon, CheckIcon, PaperPlaneTiltIcon, ShareNetworkIcon, TicketIcon, UserCheckIcon, UserPlusIcon, WalletIcon } from '@phosphor-icons/react'
import { FadeUp, HeadingWipe, LineReveal, LogoMark, Section, inert } from '../../components'
import { useReducedMotion } from '../../lib/motion'
import { scrollToTarget } from '../../lib/scroll'
import { EndCta, FaqSection } from '../closers'
import { StackSlider } from '../stacks'
import copy from './copy.json'
import { Band, Btn, FigureGrid, GroundHero, Steps, itemsFor } from './shared'

const PANEL = 'flex flex-col justify-between gap-24 bg-background p-16 text-foreground'

/* ---------- affiliate ---------- */

const AFFILIATE_ICONS = [UserPlusIcon, ShareNetworkIcon, ChartLineIcon, WalletIcon]

export function AffiliatePage() {
  const t = copy.affiliate
  const link = <Btn href="/contact">{t.hero.cta}</Btn>
  return (
    <>
      <GroundHero tone="dusk" title={'Partner with KareerGrowth,\nand grow hiring together.'} body={t.hero.body} actions={link} />

      <Band max="max-w-[18ch]" title={'Why it\'s an easy\nrecommendation.'} action={link} actionBelow>
        <FigureGrid cells={[{ ...t.why.paid, figure: 'trio' }, { ...t.why.clip, figure: 'box' }, { ...t.why.payout, figure: 'stack' }]} />
      </Band>

      <Band theme="light" max="max-w-[14ch]" title={'Four steps.\nOne link.'} action={link} actionBelow>
        <Steps steps={t.how.steps.map((s, i) => ({ ...s, Icon: AFFILIATE_ICONS[i] }))} />
      </Band>

      <FaqSection items={t.faq.items} title={t.faq.headline} lead={t.faq.subtext} />
      <EndCta title={'A recommendation\nyou\'d make anyway.'} text={t.endCta.subtext} actions={link} />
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
      <EndCta title={t.endCta.headline} text={t.endCta.subtext} actions={<>{ask}<Btn href="/products" theme="surface">Explore features</Btn></>} />
    </>
  )
}

/* ---------- landing pack ---------- */

const PACK = ['preview-menu', 'depth-stack', 'focus-text', 'text-underline', 'bubble-tabs', 'zoom-through-text', 'accordion']
const PACK_STACK = ['accordion', 'zoom-through-text', 'bubble-tabs', 'text-underline', 'focus-text', 'depth-stack', 'preview-menu']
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

export function PackPage() {
  const t = copy.pack
  const buy = <Btn href="/contact">Book a demo</Btn>
  return (
    <>
      <GroundHero
        tone="violet"
        fixed
        title={'Your career, mapped\nand accelerated.'}
        body={t.hero.body}
        actions={buy}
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

      <FaqSection items={t.faq.items} title={t.faq.headline} lead={t.faq.subtext} />
      <EndCta title={'Your career, mapped\nand accelerated.'} text={t.endCta.subtext} actions={<>{buy}<Btn href="/products" theme="surface">{t.endCta.secondary}</Btn></>} />
    </>
  )
}
