import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { CaretDownIcon } from '@phosphor-icons/react'
import { ArrowLink, FadeUp, HeadingWipe, LineReveal, Section } from '../../components'
import { scrollToTarget } from '../../lib/scroll'
import { entries, updated } from './changelogData'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'component', label: 'New features' },
  { value: 'feature', label: 'Features' },
  { value: 'update', label: 'Updates' },
  { value: 'fix', label: 'Fixes' },
]
const COLOR = { component: '#fd551d', feature: '#d6a437', update: '#6a93b3', fix: '#84a574' }
const CHUNK = 20
const monthId = (m) => `month-${m.replace(' ', '-').toLowerCase()}`

function NavButton({ active, dot, count, children, ...rest }) {
  return (
    <button
      type="button"
      aria-current={active || undefined}
      className={clsx(
        '-ml-px flex h-32 w-full items-center gap-10 border-l pl-16 text-left text-body-sm transition-colors duration-400 ease-power3-out',
        active ? 'border-brand text-foreground' : 'border-foreground/10 text-foreground-muted hover:border-foreground/40 hover:text-foreground',
      )}
      {...rest}
    >
      {dot && <span aria-hidden="true" className="size-6 shrink-0" style={{ background: dot }} />}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {count != null && <span className="text-accent-2xs text-foreground/40">{count}</span>}
    </button>
  )
}

function Nav({ filter, onFilter, months, active, onJump }) {
  return (
    <div className="flex flex-col gap-24">
      <div className="flex flex-col gap-8">
        <p className="text-mono-sm text-foreground-muted">Filter</p>
        <div>
          {FILTERS.map((f) => (
            <NavButton key={f.value} active={filter === f.value} dot={COLOR[f.value]} onClick={() => onFilter(f.value)}>
              {f.label}
            </NavButton>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-8">
        <p className="text-mono-sm text-foreground-muted">Jump to</p>
        <div>
          {months.map(([m, count]) => (
            <NavButton key={m} active={active === m} count={count} onClick={() => onJump(m)}>
              {m}
            </NavButton>
          ))}
        </div>
      </div>
    </div>
  )
}

function Entry({ entry }) {
  const milestone = entry.type === 'Milestone'
  const external = /^https?:/.test(entry.href ?? '')
  const target = external ? { target: '_blank', rel: 'noreferrer' } : null
  return (
    <FadeUp as="article" className="group py-20 first:pt-0 lg:py-24 lg:first:pt-0">
      <div className="flex flex-col-reverse gap-y-16 lg:flex-row lg:items-end lg:gap-x-32">
        <div className="flex-1">
          <p className="flex items-center gap-8">
            <span aria-hidden="true" className="size-8 shrink-0" style={{ background: milestone ? 'var(--brand)' : COLOR[entry.kind] }} />
            <span className={clsx('text-accent-xs', milestone ? 'text-brand' : 'text-foreground-muted')}>{entry.type === 'New component' ? 'New feature' : entry.type}</span>
          </p>
          <h3 className="mt-8 text-h5">{entry.title}</h3>
          {entry.body.map((p) => (
            <p key={p} className="mt-8 max-w-[663px] text-prose text-foreground-reading">{p}</p>
          ))}
          {entry.label && (
            <div className="mt-12">
              <ArrowLink href={entry.href} {...target} className="text-mono-sm text-foreground/70">{entry.label}</ArrowLink>
            </div>
          )}
        </div>
        {entry.media && (
          <a href={entry.href} {...target} aria-label={`View ${entry.title}`} className="block shrink-0 overflow-hidden bg-foreground/4 lg:w-[220px]">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={entry.media} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-800 ease-expo-out group-hover:scale-[1.03]" />
            </div>
          </a>
        )}
      </div>
    </FadeUp>
  )
}

export function ChangelogPage() {
  const [filter, setFilter] = useState('all')
  const [limit, setLimit] = useState(CHUNK)
  const [open, setOpen] = useState(false)
  const [jump, setJump] = useState(null)
  const [active, setActive] = useState(entries[0].month)
  const sentinel = useRef(null)

  const list = filter === 'all' ? entries : entries.filter((e) => e.kind === filter)
  const counts = new Map()
  list.forEach((e) => counts.set(e.month, (counts.get(e.month) ?? 0) + 1))
  const months = [...counts]
  const done = limit >= list.length

  // render the next chunk before the reader gets there
  useEffect(() => {
    if (done) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setLimit((n) => n + CHUNK), { rootMargin: '1500px' })
    io.observe(sentinel.current)
    return () => io.disconnect()
  }, [done, limit, filter])

  // month spy: last month heading that has passed 140px from the top
  useEffect(() => {
    const spy = () => {
      const sections = [...document.querySelectorAll('[data-month]')]
      const current = sections.findLast((s) => s.getBoundingClientRect().top - 140 <= 0) ?? sections[0]
      if (current) setActive(current.dataset.month)
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true })
    return () => window.removeEventListener('scroll', spy)
  }, [filter])

  // jumping first renders everything up to that month
  useEffect(() => {
    if (!jump) return
    const id = setTimeout(() => {
      scrollToTarget(`#${monthId(jump)}`, { offset: -96 })
      setJump(null)
    }, 200)
    return () => clearTimeout(id)
  }, [jump])

  const onJump = (month) => {
    setLimit((n) => Math.max(n, list.findIndex((e) => e.month === month) + CHUNK))
    setOpen(false)
    setJump(month)
  }
  const onFilter = (value) => {
    setFilter(value)
    setLimit(CHUNK)
    setOpen(false)
    if (window.scrollY > 0) scrollToTarget(0, { immediate: true })
  }
  const nav = { filter, onFilter, months, active, onJump }

  const grouped = []
  list.slice(0, limit).forEach((e) => {
    let m = grouped.at(-1)
    if (m?.month !== e.month) grouped.push((m = { month: e.month, days: [] }))
    let d = m.days.at(-1)
    if (d?.day !== e.day) m.days.push((d = { day: e.day, items: [] }))
    d.items.push(e)
  })

  return (
    <Section className="min-h-screen pt-88">
      <div className="wrap grid grid-cols-12 gap-x-24 py-32 lg:py-48">
        <aside className="col-span-12 lg:col-span-2">
          <div className="lg:hidden">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-44 w-full items-center justify-between border border-foreground/10 bg-surface px-16"
            >
              <span className="text-mono-sm text-foreground-muted">{FILTERS.find((f) => f.value === filter).label}</span>
              <CaretDownIcon size={18} weight="fill" className={clsx('text-foreground-muted transition-transform duration-400 ease-power3-out', open && 'rotate-180')} />
            </button>
            {open && (
              <div className="border border-t-0 border-foreground/10 p-16">
                <Nav {...nav} />
              </div>
            )}
          </div>
          <nav aria-label="Updates navigation" data-sticky className="sticky top-[var(--sticky-top)] hidden lg:block">
            <Nav {...nav} />
          </nav>
        </aside>

        <div className="col-span-12 mt-24 min-w-0 lg:col-span-9 lg:col-start-4 lg:mt-0">
          <div className="max-w-[760px]">
            <header className="flex flex-col pb-8">
              <p className="text-accent-xs text-foreground-muted">Updates · Updated {updated}</p>
              <HeadingWipe as="h1" mode="enter" text="Updates." className="mt-12 text-h2" />
              <LineReveal mode="enter" delay={0.2} className="mt-16 text-body text-foreground-reading">
                Every new feature and platform update from KareerGrowth, listed newest first.
              </LineReveal>
            </header>

            <div key={filter} className="mt-40 flex flex-col gap-48 lg:gap-64">
              {grouped.map(({ month, days }) => (
                <section key={month} id={monthId(month)} data-month={month}>
                  <header className="border-t border-foreground/10 pt-32">
                    <p className="text-accent-xs text-foreground-muted">{counts.get(month)} entries</p>
                    <h2 className="mt-12 text-h4">{month}</h2>
                  </header>
                  <div className="mt-24">
                    {days.map(({ day, items }) => (
                      <section key={day} aria-label="Date to be confirmed" className="not-first:mt-24 not-first:border-t not-first:border-foreground/10 not-first:pt-24">
                        <p className="mb-12 text-accent-xs text-foreground-muted">Date to be confirmed</p>
                        <div className="divide-y divide-foreground/10">
                          {items.map((e) => (
                            <Entry key={e.id} entry={e} />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                </section>
              ))}
              {done ? (
                <p className="flex items-center gap-12 border-t border-foreground/10 pt-24">
                  <span aria-hidden="true" className="size-8 bg-brand" />
                  <span className="text-accent-xs text-foreground-muted">That's every platform update listed here</span>
                </p>
              ) : (
                <div ref={sentinel} aria-hidden="true" className="h-1" />
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
