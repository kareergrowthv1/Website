import { useState } from 'react'
import clsx from 'clsx'
import { ArrowUpIcon } from '@phosphor-icons/react'
import { ArrowLink, Button, FadeUp, HeadingWipe, LineReveal, NumberRoller, Section } from '../../components'
import { EndCta } from '../closers'

const STATS = [
  { label: 'In flight', value: '03', dot: true },
  { label: 'Queued', value: '02' },
  { label: 'Weighing', value: '00' },
  { label: 'Last shipped', value: '--', suffix: 'd ago', href: '/animations' },
]
// feature titles and descriptions from the platform catalog; no dates or promises, vote counts are placeholders
const COLUMNS = [
  {
    title: 'Group 1 (sample)',
    building: true,
    cards: [
      { title: 'Smart Placement Command Center', text: 'A unified workspace for placement officers to track registrations, corporate invitations, applications and outcomes. Date to be confirmed.', tag: 'core' },
      { title: 'AI Mock Interview', text: 'Practice rounds for Communication, Technical, Aptitude and HR, with real-time AI feedback and detailed scoring after every session. Date to be confirmed.', tag: 'core' },
      { title: 'Predictive Hiring Analytics', text: 'Real-time analytics on applicant flow, channel efficiency and team performance across your hiring operations. Date to be confirmed.', tag: 'core' },
    ],
  },
  {
    title: 'Group 2 (sample)',
    cards: [
      { title: 'Fake Offer Detection', text: 'Verify a job offer by cross-checking company details, offer patterns and known scam signals to keep you protected. Date to be confirmed.', tag: 'core', meta: 'core · TBC', votes: '--' },
      { title: 'Dynamic Curriculum Optimizer', text: 'Targeted upskilling courses, certification paths and bootcamps aligned with the skill demands of the hiring market. Date to be confirmed.', tag: 'core', meta: 'core · TBC', votes: '--' },
    ],
  },
  { title: 'Under consideration', cards: [] },
]

const pad = (n) => String(n).padStart(2, '0')

function Ping({ size }) {
  return (
    <span aria-hidden="true" className="relative inline-flex">
      <span className={clsx('absolute inset-0 animate-ping bg-brand opacity-60 motion-reduce:hidden', size)} />
      <span className={clsx('relative block bg-brand', size)} />
    </span>
  )
}

/** local only: the count lives in component state and is never sent */
function Vote({ count }) {
  const [on, setOn] = useState(false)
  const total = count // placeholder: no real vote counts yet
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="Vote (count to be confirmed)"
      onClick={() => setOn((v) => !v)}
      className={clsx(
        'group/vote inline-flex items-center gap-8 border px-10 py-6 text-accent-xs transition-colors duration-200 ease-expo-out',
        on ? 'border-brand text-brand' : 'border-foreground/15 text-foreground/70 hover:border-foreground/40 hover:text-foreground',
      )}
    >
      <NumberRoller value={total} className="text-mono-sm !leading-none" />
      <span aria-hidden="true" className="-my-6 w-px self-stretch bg-current opacity-30" />
      <span className="inline-flex items-center gap-4">
        <ArrowUpIcon size={12} weight="bold" className="transition-transform duration-200 ease-expo-out group-hover/vote:-translate-y-2" />
        Vote
      </span>
    </button>
  )
}

function Card({ card, building }) {
  const [open, setOpen] = useState(false)
  return (
    <article data-theme={building ? 'dark' : undefined} className={clsx('flex min-h-[160px] flex-col border', building ? 'border-foreground/15 !bg-surface' : 'border-foreground/10')}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex flex-1 flex-col gap-12 p-20 text-left">
        <span className="flex items-center justify-between gap-12">
          {building ? (
            <span className="inline-flex items-center gap-8 text-accent-xs text-brand">
              <Ping size="size-8" />
              Status TBC
            </span>
          ) : (
            <span className="text-accent-xs text-foreground/45">{card.tag}</span>
          )}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" className="size-14 shrink-0 text-foreground/45">
            <path d="M5 12h14" />
            <path d="M12 5v14" className={clsx('origin-center transition-transform duration-800 ease-expo-in-out', open && 'rotate-90')} />
          </svg>
        </span>
        <span className="block text-h5 leading-tight">{card.title}</span>
        <span className={clsx('grid transition-[grid-template-rows] duration-800 ease-expo-in-out', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
          <span className="block overflow-hidden">
            <span className="block pt-4 text-body-sm text-foreground-muted">{card.text}</span>
          </span>
        </span>
      </button>
      <div className="flex items-center justify-between gap-12 px-20 pt-4 pb-16">
        <span className="text-accent-xs text-foreground/45">{building ? card.tag : card.meta}</span>
        {card.votes != null && <Vote count={card.votes} />}
      </div>
    </article>
  )
}

export function RoadmapPage() {
  return (
    <>
      <Section theme="light">
        <div className="wrap pt-96 pb-24 lg:pb-32">
          <div className="flex flex-col items-start gap-20">
            <FadeUp mode="enter" className="flex items-center gap-12">
              <Ping size="size-12" />
              <span className="text-mono-sm text-foreground/70">Product roadmap · Sample</span>
            </FadeUp>
            <HeadingWipe as="h1" mode="enter" text="Roadmap." className="text-h1" />
            <LineReveal mode="enter" delay={0.2} className="max-w-[554px] text-sub text-foreground-muted">
              What is in flight, what is queued, what we are weighing. Vote to nudge priority, or suggest something we are missing.
            </LineReveal>
            <FadeUp mode="enter" delay={0.35} className="mt-8 flex w-full flex-wrap items-center gap-x-16 gap-y-12">
              <Button size="sm">Suggest a feature</Button>
              <ArrowLink href="/changelog" className="ml-auto text-body-sm">View updates</ArrowLink>
            </FadeUp>
          </div>
          <FadeUp mode="enter" delay={0.45} className="mt-40 grid grid-cols-2 border-t border-foreground/15 lg:mt-64 lg:grid-cols-4">
            {STATS.map((s, i) => {
              const Tag = s.href ? 'a' : 'div'
              return (
                <Tag
                  key={s.label}
                  href={s.href}
                  className={clsx(
                    'flex flex-col gap-8 border-foreground/15 p-16 lg:p-20',
                    i % 2 === 0 && 'border-r',
                    i === 1 && 'lg:border-r',
                    i < 2 && 'border-b lg:border-b-0',
                    s.href && 'transition-colors duration-300 ease-expo-out hover:bg-foreground/3',
                  )}
                >
                  <span className="flex items-center gap-8 text-accent-xs text-foreground/55">
                    {s.dot && <span aria-hidden="true" className="size-6 bg-brand" />}
                    {s.label}
                  </span>
                  <span className="flex items-baseline gap-6">
                    <NumberRoller value={s.value} duration={1.2} className="text-h3 !leading-none" />
                    {s.suffix && <span className="text-accent-xs font-medium text-foreground/55">{s.suffix}</span>}
                  </span>
                </Tag>
              )
            })}
          </FadeUp>
        </div>
      </Section>

      <Section theme="light" id="board">
        <div className="wrap pt-24 pb-64 lg:pt-32 lg:pb-96">
          <p className="mb-20 text-mono-sm text-foreground/55 lg:mb-32">The board</p>
          <div className="grid grid-cols-1 items-start gap-24 lg:grid-cols-3">
            {COLUMNS.map((col, i) => (
              <div key={col.title} className="flex flex-col gap-16">
                <header className="flex items-baseline justify-between gap-12 border-b border-foreground/15 pb-12">
                  <h2 className="flex items-baseline gap-8 text-mono-sm">
                    <span className="text-foreground/45">{pad(i + 1)}</span>
                    {col.title}
                  </h2>
                  <span className="text-accent-xs text-foreground/55 tabular-nums">{pad(col.cards.length)}</span>
                </header>
                {col.cards.length ? (
                  <FadeUp as="ul" stagger={0.06} className="flex flex-col gap-12">
                    {col.cards.map((card) => (
                      <li key={card.title}>
                        <Card card={card} building={col.building} />
                      </li>
                    ))}
                  </FadeUp>
                ) : (
                  <button type="button" className="h-54 border border-dashed border-foreground/15 text-accent-xs text-foreground/55 transition-colors duration-300 ease-expo-out hover:border-foreground/40 hover:text-foreground">
                    Suggest a feature
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <EndCta
        title="You shape the queue."
        text="Vote and suggest features for candidates, recruiters and colleges. Priorities and dates are still to be confirmed by our team."
        actions={
          <>
            <Button href="https://candidate.kareergrowth.com/login">Get started</Button>
            <Button href="/animations" theme="surface">Explore features</Button>
          </>
        }
      />
    </>
  )
}
