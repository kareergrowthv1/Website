// The public preview videos stand in for the original's gated live sandboxes.
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowClockwise, ArrowsHorizontal, CornersOut, DeviceMobile, Monitor, Rows, SidebarSimple, SquaresFour, Stack, TextIndent, Triangle, ArrowLineDown, Pill, Columns } from '@phosphor-icons/react'
import { HeadingWipe, LineReveal, Section, Select, SliderRow } from '../../components'
import { reducedMotion, useInView } from '../../lib/motion'
import { HEROES, MENU_GROUPS, MENU_ITEMS, PRELOADERS } from './data'

/** preloader clip plays once, then the hero clip loops. Remount (key) to replay. */
export function Handoff({ preloader, hero, speed = 1, fit = 'object-cover', className }) {
  const box = useRef(null)
  const video = useRef(null)
  const inView = useInView(box, '0px')
  const [done, setDone] = useState(false)
  const still = reducedMotion()
  const clip = done ? hero : preloader

  useEffect(() => {
    const v = video.current
    if (!v) return
    v.defaultPlaybackRate = speed
    v.playbackRate = speed
    if (inView) v.play().catch(() => {})
    else v.pause()
  }, [inView, speed, done])

  return (
    <div ref={box} className={clsx('relative overflow-hidden', className)}>
      {still ? (
        <img src={hero.cover} alt={hero.name} className={clsx('absolute inset-0 size-full', fit)} />
      ) : (
        <video
          key={clip.video}
          ref={video}
          src={inView || done ? clip.video : undefined}
          muted
          playsInline
          loop={done}
          onEnded={() => setDone(true)}
          aria-label={`${clip.name} preview`}
          className={clsx('absolute inset-0 size-full', fit)}
        />
      )}
    </div>
  )
}

function Intro({ eyebrow, title, children }) {
  return (
    <>
      <p className="text-mono-sm text-foreground-muted">{eyebrow}</p>
      <HeadingWipe text={title} className="mt-16 text-h2" />
      <LineReveal as="div" className="mt-16 max-w-[62ch] text-body-lg text-foreground-muted">
        {children}
      </LineReveal>
    </>
  )
}

function Shell({ eyebrow, title, intro, columns, children }) {
  return (
    <Section theme="light" data-buybar-hide="" className="py-64 lg:py-96">
      <div className="wrap grid grid-cols-12 gap-x-24">
        <div className="col-span-12 min-w-0 lg:col-span-10 lg:col-start-2">
          <Intro eyebrow={eyebrow} title={title}>
            {intro}
          </Intro>
          <div className={clsx('mt-40 flex flex-col border border-foreground/15 bg-foreground/4 lg:grid', columns)}>{children}</div>
        </div>
      </div>
    </Section>
  )
}

const ICONS = [Rows, TextIndent, Triangle, SquaresFour, ArrowsHorizontal, CornersOut, ArrowLineDown, Pill, Columns, Stack]
const SMALL = 'flex items-center gap-6 px-10 py-6 text-accent-xs'

export function MenuStage() {
  const [slug, setSlug] = useState('accordion')
  const [phone, setPhone] = useState(false)
  const [run, setRun] = useState(0)
  const stage = useRef(null)
  const video = useRef(null)
  const inView = useInView(stage, '0px')
  const item = MENU_ITEMS.find((i) => i.slug === slug)

  useEffect(() => {
    if (inView && !reducedMotion()) video.current.play().catch(() => {})
    else video.current.pause()
  }, [inView, slug, run, phone])

  const reset = (className) => (
    <button type="button" onClick={() => setRun(run + 1)} className={clsx('flex items-center justify-center gap-6 bg-foreground text-background transition-opacity hover:opacity-90', className)}>
      <ArrowClockwise size={12} /> Reset
    </button>
  )

  return (
    <Shell
      eyebrow="The preview"
      title="Open every one of them."
      columns="lg:grid-cols-[280px_1fr]"
      intro={
        <>
          Pick a tool and watch it run. The preview area stays the same, so the only thing you are comparing is the tool itself.{' '}
          <span className="max-lg:hidden">Switch the preview to phone to check the mobile view, which is how many students will open the platform.</span>
        </>
      }
    >
      <div data-theme="dark" className="flex items-stretch gap-8 p-20 lg:flex-col lg:gap-0 lg:p-0">
        <div className="min-w-0 flex-1 lg:hidden">
          <Select label="Choose a tool" value={slug} onChange={setSlug} options={MENU_ITEMS.map((i) => ({ value: i.slug, label: i.name }))} className="h-48 w-full text-body" />
        </div>
        {reset('px-16 text-body-sm lg:hidden')}
        <div className="hidden flex-1 flex-col gap-24 p-20 lg:flex">
          {MENU_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="mb-6 border-b border-foreground/15 pb-8 text-mono-sm">{group.label}</p>
              <ul>
                {group.items.map((i) => {
                  const Icon = ICONS[MENU_ITEMS.indexOf(i)] || SidebarSimple
                  const on = i.slug === slug
                  return (
                    <li key={i.slug}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSlug(i.slug)}
                        className={clsx('flex w-full items-center gap-10 py-8 text-left text-mono-sm transition-colors duration-400 ease-expo-out', on ? 'text-brand' : 'text-foreground/55 hover:text-foreground')}
                      >
                        <Icon size={20} weight="light" />
                        {i.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="hidden items-center justify-between gap-8 border-t border-foreground/15 p-20 lg:flex">
          <div className="flex border border-foreground/20">
            {[[false, 'Desktop', Monitor], [true, 'Phone', DeviceMobile]].map(([value, label, Icon]) => (
              <button key={label} type="button" aria-pressed={phone === value} onClick={() => setPhone(value)} className={clsx(SMALL, 'transition-colors duration-300', phone === value ? 'bg-foreground text-background' : 'text-foreground-muted hover:text-foreground')}>
                <Icon size={12} /> {label}
              </button>
            ))}
          </div>
          {reset(SMALL)}
        </div>
      </div>
      <div ref={stage} className="relative flex h-540 items-center justify-center overflow-hidden bg-foreground/6 md:h-560 lg:h-auto lg:min-h-698">
        <div className={clsx('relative overflow-hidden', phone ? 'h-[calc(100%-48px)] w-320 border border-foreground/20' : 'size-full')}>
          <video
            key={`${slug}-${run}`}
            ref={video}
            src={inView ? item.video : undefined}
            poster={item.cover}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`${item.name} preview`}
            className={clsx('absolute inset-0 size-full', phone ? 'object-cover' : 'object-contain')}
          />
        </div>
      </div>
    </Shell>
  )
}

function PickList({ label, items, value, onChange }) {
  return (
    <div className="min-w-0">
      <p className="mb-8 border-b border-foreground/15 pb-8 text-mono-sm">{label}</p>
      <ul data-lenis-prevent-horizontal className="no-scrollbar flex gap-8 overflow-x-auto lg:flex-col lg:gap-0">
        {items.map((i) => {
          const on = i.slug === value
          return (
            <li key={i.slug} className="max-lg:shrink-0">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onChange(i.slug)}
                className={clsx('flex w-full items-center gap-8 py-6 text-left text-mono-sm whitespace-nowrap transition-colors duration-400 ease-expo-out max-lg:border max-lg:border-foreground/15 max-lg:px-12 max-lg:py-10', on ? 'text-foreground max-lg:border-foreground' : 'text-foreground/55 hover:text-foreground')}
              >
                <span aria-hidden="true" className={clsx('size-6 shrink-0 bg-brand max-lg:hidden', !on && 'invisible')} />
                {i.name}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function RevealStage() {
  const [pre, setPre] = useState('logo-fill-cover')
  const [hero, setHero] = useState('tile-orb')
  const [speed, setSpeed] = useState(1)
  const [run, setRun] = useState(0)

  return (
    <Shell
      eyebrow="The system"
      title="Connect screening to every step."
      columns="lg:grid-cols-[240px_1fr]"
      intro="Screening and hiring tools are one system. The shortlist from one step feeds straight into the next. Pick a pair and watch the handoff in action."
    >
      <div data-theme="dark" className="flex min-w-0 flex-col gap-16 p-16 max-lg:order-2">
        <PickList label="Screening" items={PRELOADERS} value={pre} onChange={setPre} />
        <PickList label="Hiring" items={HEROES} value={hero} onChange={setHero} />
        <div className="mt-auto flex flex-col gap-12">
          <SliderRow label="Speed" value={speed} min={0.5} max={2.5} step={0.1} onChange={setSpeed} format={(v) => `${v.toFixed(1)}x`} />
          <button type="button" onClick={() => setRun(run + 1)} className="flex items-center justify-center gap-6 bg-foreground px-10 py-8 text-accent-xs text-background transition-opacity hover:opacity-90">
            <ArrowClockwise size={12} /> Replay
          </button>
        </div>
      </div>
      <div className="min-w-0 bg-foreground/6">
        <Handoff
          key={`${pre}-${hero}-${run}`}
          preloader={PRELOADERS.find((i) => i.slug === pre)}
          hero={HEROES.find((i) => i.slug === hero)}
          speed={speed}
          fit="object-contain"
          className="h-540 lg:aspect-[16/10] lg:h-auto"
        />
      </div>
    </Shell>
  )
}
