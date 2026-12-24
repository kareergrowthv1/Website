// Article shell: left nav (disclosure bar <1024), 760 column, sticky "On this page" with scroll spy.
import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { CaretDownIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Section } from '../../components'
import { scrollToTarget } from '../../lib/scroll'
import { nav } from './data'
import { Search } from './Search'
import { EmailBox } from './Blocks'

const HEADINGS = { patterns: 'Use cases index', compare: 'Integrations', integrations: 'More tools' }
const LEGAL = 'legal'

/** docs / legal rows: 2px brand bar grows on the active one */
function BarLink({ href, label, active }) {
  return (
    <a href={href} aria-current={active ? 'page' : undefined} className={clsx('relative flex h-36 items-center px-12 text-body-sm transition-colors duration-400 ease-power3-out hover:text-foreground', active ? 'text-foreground' : 'text-foreground-reading/75')}>
      <span aria-hidden="true" className={clsx('absolute inset-y-8 left-0 w-2 origin-left bg-brand transition-transform duration-500 ease-power3-out', !active && 'scale-x-0')} />
      <span className="min-w-0 truncate">{label}</span>
    </a>
  )
}

/** index rows on a hairline rail */
function RailList({ items, current, brandHover }) {
  return (
    <ul className="flex flex-col">
      {items.map(([label, href]) => (
        <li key={href}>
          <a href={href} aria-current={href === current ? 'page' : undefined} className={clsx('flex h-28 items-center border-l pl-16 text-body-sm transition-colors duration-400 ease-power3-out', brandHover ? 'hover:text-brand' : 'hover:text-foreground', href === current ? 'border-brand text-foreground' : 'border-foreground/20 text-foreground-reading/75')}>
            <span className="min-w-0 truncate">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function NavTree({ kind, current }) {
  if (kind === 'docs' || kind === LEGAL) {
    const groups = kind === LEGAL ? [{ label: 'Documents', items: nav.legal }] : nav.docs
    return (
      <div className="flex flex-col gap-24 px-4">
        {groups.map((g) => (
          <div key={g.label} className="flex flex-col gap-4">
            <div className="px-12 pb-8 text-mono-sm text-foreground-muted">{g.label}</div>
            <ul className="flex flex-col gap-2">
              {g.items.map(([label, href]) => (
                <li key={href}>
                  <BarLink href={href} label={label} active={href === current} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )
  }
  if (kind === 'learn')
    return (
      <>
        <a href="/learn" className="mb-16 block px-4 text-mono-sm text-foreground-muted transition-colors duration-400 ease-power3-out hover:text-foreground">Research index</a>
        <div className="flex flex-col gap-2 px-4">
          {nav.learn.map((t) => {
            const open = current === t.href || current.startsWith(`${t.href}/`)
            return (
              <div key={t.href} className={clsx('flex flex-col gap-4', open && 'pb-8')}>
                <a href={t.href} className="flex h-32 items-center text-body font-medium transition-colors duration-400 ease-power3-out hover:text-brand">{t.label}</a>
                {open && <RailList items={t.items} current={current} brandHover />}
              </div>
            )
          })}
        </div>
      </>
    )
  return (
    <>
      <a href={`/${kind}`} className="mb-16 block px-4 text-mono-sm text-foreground-muted transition-colors duration-400 ease-power3-out hover:text-foreground">{HEADINGS[kind]}</a>
      <RailList items={nav[kind]} current={current} />
    </>
  )
}

function currentLabel(kind, current) {
  const all = kind === 'learn' ? nav.learn.flatMap((t) => [[t.label, t.href], ...t.items]) : kind === 'docs' ? nav.docs.flatMap((g) => g.items) : nav[kind]
  return all.find((i) => i[1] === current)?.[0] ?? (kind === 'learn' ? 'Research index' : (HEADINGS[kind] ?? 'Help center'))
}

function Toc({ items }) {
  const [active, setActive] = useState(items[0]?.[0])
  useEffect(() => {
    const spy = () => {
      let current = items[0]?.[0]
      for (const [id] of items) {
        const el = document.getElementById(id)
        if (el?.offsetParent && el.getBoundingClientRect().top - 140 <= 0) current = id
      }
      setActive(current)
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true })
    return () => window.removeEventListener('scroll', spy)
  }, [items])
  return (
    <nav aria-label="On this page" className="flex flex-col">
      <span className="mb-12 text-accent-xs text-foreground-muted">On this page</span>
      <ul className="flex flex-col">
        {items.map(([id, label]) => (
          <li key={id}>
            <button type="button" aria-current={id === active ? 'location' : undefined} onClick={() => scrollToTarget(document.getElementById(id).getBoundingClientRect().top + window.scrollY - 96)} className={clsx('flex min-h-32 w-full items-center border-l py-4 pl-16 text-left text-body-sm transition-colors duration-300 hover:text-foreground', id === active ? 'border-brand text-foreground' : 'border-foreground/20 text-foreground-muted')}>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

const STICKY = 'sticky top-[var(--sticky-top)] max-h-[calc(100dvh-var(--sticky-top)-24px)] overflow-y-auto overscroll-contain no-scrollbar'

export function Shell({ kind, current, toc, email, wide, children }) {
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch((s) => !s)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <Section theme="dark" className="min-h-svh pt-88">
      <div className="wrap py-32 lg:py-48">
        <div className="grid grid-cols-12 gap-x-24">
          <aside data-keep-scroll className="col-span-12 min-w-0 lg:col-span-2 lg:row-start-1">
            <div className="lg:hidden">
              <button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)} className="flex w-full items-center justify-between border border-foreground/10 bg-surface px-16 py-12 text-body-sm">
                <span className="truncate text-mono-sm text-foreground-muted">{currentLabel(kind, current)}</span>
                <CaretDownIcon size={18} weight="fill" className={clsx('shrink-0 text-foreground-muted transition-transform duration-400 ease-power3-out', menu && 'rotate-180')} />
              </button>
              {menu && (
                <nav className="mt-8 border border-foreground/10 bg-surface p-12" onClick={(e) => e.target.closest('a') && setMenu(false)}>
                  <NavTree kind={kind} current={current} />
                </nav>
              )}
            </div>
            <div data-sticky className={clsx('hidden lg:block', STICKY)}>
              <button type="button" onClick={() => setSearch(true)} className="mb-24 flex w-full items-center justify-between gap-8 border border-foreground/15 px-12 py-8 text-accent-xs text-foreground-muted transition-colors duration-400 ease-power3-out hover:border-foreground/30 hover:text-foreground">
                <span className="flex items-center gap-8">
                  <MagnifyingGlassIcon size={12} />
                  Search
                </span>
                <kbd className="bg-foreground/10 px-4 py-2 font-sans text-accent-2xs font-medium">⌘K</kbd>
              </button>
              <nav aria-label="Section">
                <NavTree kind={kind} current={current} />
              </nav>
            </div>
          </aside>
          <div className={clsx('col-span-12 mt-24 min-w-0 lg:row-start-1 lg:mt-0', wide ? 'lg:col-span-9 lg:col-start-3' : 'lg:col-span-7 lg:col-start-4')}>
            <div className={wide ? undefined : 'max-w-760'}>{children}</div>
          </div>
          {!wide && (
            <aside className="hidden min-w-0 lg:col-span-2 lg:col-start-11 lg:row-start-1 lg:block">
              <div data-sticky className={clsx('flex flex-col gap-24 pb-16', STICKY)}>
                {toc.length > 1 && <Toc items={toc} />}
                {email && <EmailBox side title="Try KareerGrowth before you decide." text="Create a candidate account or book a demo with our team." />}
              </div>
            </aside>
          )}
        </div>
      </div>
      {search && <Search onClose={() => setSearch(false)} />}
    </Section>
  )
}
