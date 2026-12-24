import { isValidElement, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { CaretDownIcon, FunnelIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import { NumberRoller } from '../../components'
import { lockScroll } from '../../lib/scroll'
import { useMediaQuery } from '../../lib/motion'

const isMac = typeof navigator !== 'undefined' && /Mac|iP(hone|ad)/.test(navigator.platform)

// icon may be an element or a component
const icon = (I, size) => (!I ? null : isValidElement(I) ? I : <I size={size} weight="fill" aria-hidden="true" />)
const BUTTON = 'flex items-center gap-8 px-12 py-14 text-accent-xs whitespace-nowrap transition-colors duration-400 ease-expo-out hover:bg-foreground/10'
const Square = () => <span aria-hidden="true" className="size-8 shrink-0 bg-brand" />
const Rule = ({ className }) => <span aria-hidden="true" className={clsx('w-px shrink-0 self-stretch bg-foreground/10', className)} />

function Option({ label, count, active, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={clsx('flex w-full items-center justify-between gap-12 text-left text-body-sm transition-colors duration-400 ease-expo-out hover:bg-foreground/10', className)}
    >
      <span>{label}</span>
      <span className="flex items-center gap-8">
        {count != null && <span className="text-accent-2xs text-foreground-muted">{count}</span>}
        {active && <Square />}
      </span>
    </button>
  )
}

/** trigger + upward menu */
function Dropdown({ open, setOpen, label, lead, children, scroll }) {
  return (
    <div className="relative flex items-stretch">
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)} className={clsx(BUTTON, open && 'bg-foreground/10')}>
        {lead && <span className="text-foreground-muted">{lead}</span>}
        <span>{label}</span>
        <CaretDownIcon size={12} weight="fill" aria-hidden="true" className={clsx('text-foreground-muted transition-[rotate] duration-400 ease-expo-out', open && 'rotate-180')} />
      </button>
      <div
        inert={!open}
        className={clsx(
          'absolute bottom-full left-0 z-50 mb-2 min-w-[220px] origin-bottom bg-surface shadow-lg transition-[opacity,translate,scale] duration-500 ease-expo-out',
          !open && 'pointer-events-none translate-y-4 scale-95 opacity-0',
        )}
      >
        <div data-lenis-prevent className={clsx('py-4', scroll && 'max-h-[60vh] overflow-y-auto')}>{children}</div>
      </div>
    </div>
  )
}

function Group({ title, children }) {
  return (
    <div className="border-b p-16">
      <p className="mb-12 text-accent-xs text-foreground-muted">{title}</p>
      {children}
    </div>
  )
}

function Sheet({ open, onClose, filters, toggle, sort, view }) {
  const close = useRef(null)
  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    close.current.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      unlock()
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const row = 'py-12'
  return createPortal(
    <div inert={!open} className="lg:hidden">
      <div
        onClick={onClose}
        className={clsx('fixed inset-0 z-200 bg-ink/70 backdrop-blur-sm transition-[opacity,visibility] duration-500 ease-expo-out', !open && 'invisible opacity-0')}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filter and sort"
        data-lenis-prevent
        className={clsx('fixed inset-x-0 bottom-0 z-200 max-h-[85vh] overflow-y-auto overscroll-contain bg-surface text-foreground transition-[translate,visibility] duration-500 ease-expo-out', !open && 'invisible translate-y-full')}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-surface p-16">
          <span className="text-accent-xs text-foreground-muted">Filter &amp; sort</span>
          <button ref={close} type="button" aria-label="Close filters" onClick={onClose} className="flex size-32 items-center justify-center text-foreground-muted">
            <XIcon size={16} aria-hidden="true" />
          </button>
        </div>
        {filters.map((f) => (
          <Group key={f.key} title={f.title ?? f.key[0].toUpperCase() + f.key.slice(1)}>
            <Option className={row} label={f.label} active={!f.value} onClick={() => f.onChange('')} />
            {f.options.map((o) => (
              <Option key={o.value} className={row} label={o.label} count={o.count} active={f.value === o.value} onClick={() => f.onChange(f.value === o.value ? '' : o.value)} />
            ))}
          </Group>
        ))}
        {toggle && (
          <Group title={`${toggle.label} features`}>
            <Option className={row} label="All features" active={!toggle.value} onClick={() => toggle.onChange(false)} />
            <Option className={row} label={`${toggle.label} only`} count={toggle.count} active={toggle.value} onClick={() => toggle.onChange(true)} />
          </Group>
        )}
        {sort && (
          <Group title="Sort by">
            {sort.options.map((o) => (
              <Option key={o.value} className={row} label={o.label} active={sort.value === o.value} onClick={() => sort.onChange(o.value)} />
            ))}
          </Group>
        )}
        {view && (
          <Group title="View">
            <div className="flex">
              {view.options.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={view.value === o.value}
                  onClick={() => view.onChange(o.value)}
                  className={clsx('flex flex-1 items-center justify-center gap-8 px-12 py-14 text-accent-xs', view.value === o.value ? 'bg-foreground/10' : 'text-foreground-muted')}
                >
                  {icon(o.icon, 16)}
                  <span>{o.label}</span>
                </button>
              ))}
            </div>
          </Group>
        )}
      </div>
    </div>,
    document.body,
  )
}

/** sticky bottom bar; below 1024 it is search + "Filter" opening a bottom sheet */
export function FilterBar({ count, filters = [], toggle, search, sort, view, onReset, className }) {
  const root = useRef(null)
  const input = useRef(null)
  const [menu, setMenu] = useState(null)
  const [sheet, setSheet] = useState(false)
  const [rolled, setRolled] = useState(false)
  const desktop = useMediaQuery('(min-width: 1024px)')
  const first = useRef(count)

  useEffect(() => {
    if (count !== first.current) setRolled(true)
  }, [count])
  useEffect(() => {
    if (desktop) setSheet(false)
  }, [desktop])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenu(null)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && input.current) {
        e.preventDefault()
        input.current.focus()
        input.current.select()
      }
    }
    const onDown = (e) => !root.current.contains(e.target) && setMenu(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [])

  const open = (key) => (on) => setMenu(on ? key : null)
  const pick = (fn, value) => {
    fn(value)
    setMenu(null)
  }
  const viewIndex = view ? view.options.findIndex((o) => o.value === view.value) : -1

  return (
    <div ref={root} data-orb-avoid className={clsx('pointer-events-none sticky bottom-24 z-100 flex justify-center px-16', className)}>
      <div className="pointer-events-auto flex h-44 w-full items-stretch bg-surface text-foreground lg:h-48 lg:w-auto lg:max-w-full">
        {count != null && (
          <div className="hidden items-center gap-6 px-16 text-accent-xs text-foreground-muted lg:flex">
            <NumberRoller value={count} duration={rolled ? 1.2 : 0.8} stagger={0.08} className="[&_span]:[transition-timing-function:cubic-bezier(0.76,0,0.24,1)]" />
            <span>matching</span>
          </div>
        )}
        {count != null && <Rule className="hidden lg:block" />}

        {filters.map((f) => {
          const selected = f.options.find((o) => o.value === f.value)
          return (
            <div key={f.key} className="hidden items-stretch lg:flex">
              <Dropdown open={menu === f.key} setOpen={open(f.key)} label={selected?.label ?? f.label} lead={icon(f.icon, 14)} scroll>
                <Option className="px-12 py-10" label={f.label} active={!f.value} onClick={() => pick(f.onChange, '')} />
                <div aria-hidden="true" className="my-4 h-px bg-foreground/10" />
                {f.options.map((o) => (
                  <Option key={o.value} className="px-12 py-10" label={o.label} count={o.count} active={f.value === o.value} onClick={() => pick(f.onChange, f.value === o.value ? '' : o.value)} />
                ))}
              </Dropdown>
              {selected && (
                <button type="button" aria-label={`Clear ${f.key}`} onClick={() => f.onChange('')} className="px-8 text-foreground-muted hover:bg-foreground/10 hover:text-foreground">
                  <XIcon size={12} aria-hidden="true" />
                </button>
              )}
              <Rule />
            </div>
          )
        })}

        {toggle && (
          <>
            <button type="button" aria-pressed={!!toggle.value} onClick={() => toggle.onChange(!toggle.value)} className={clsx(BUTTON, 'max-lg:hidden')}>
              <span>{toggle.label}</span>
              {toggle.value ? <Square /> : <span className="text-accent-2xs text-foreground-muted">{toggle.count}</span>}
            </button>
            <Rule className="hidden lg:block" />
          </>
        )}

        {search && (
          <label className="relative flex min-w-0 flex-1 items-stretch lg:w-[360px] lg:flex-initial">
            <MagnifyingGlassIcon size={16} weight="fill" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-12 -translate-y-1/2 text-foreground-muted" />
            <input
              ref={input}
              type="text"
              aria-label={search.placeholder ?? 'Search'}
              placeholder={search.placeholder ?? 'Search features...'}
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              className="h-full w-full bg-transparent pr-64 pl-36 text-body-sm placeholder:text-foreground-muted focus:outline-none"
            />
            <span className="absolute top-1/2 right-12 flex -translate-y-1/2 items-center gap-4 select-none">
              {search.value ? (
                <button type="button" aria-label="Clear search" onClick={() => search.onChange('')} className="flex size-20 items-center justify-center text-foreground-muted hover:text-foreground">
                  <XIcon size={12} aria-hidden="true" />
                </button>
              ) : (
                [isMac ? '⌘' : 'Ctrl', 'K'].map((k) => (
                  <kbd key={k} aria-hidden="true" className="flex h-20 min-w-20 items-center justify-center bg-foreground/10 px-4 font-sans text-accent-2xs font-medium text-foreground-muted">{k}</kbd>
                ))
              )}
            </span>
          </label>
        )}

        <Rule />
        <button type="button" aria-label="Open filters" onClick={() => setSheet(true)} className="flex items-center gap-8 px-16 text-accent-xs lg:hidden">
          <FunnelIcon size={16} weight="fill" aria-hidden="true" className="text-foreground-muted" />
          <span>Filter</span>
        </button>
        {filters[0]?.value && (
          <button type="button" aria-label="Clear filters" onClick={onReset ?? (() => filters[0].onChange(''))} className="flex items-center border-l px-12 text-foreground-muted lg:hidden">
            <XIcon size={14} aria-hidden="true" />
          </button>
        )}

        {sort && (
          <div className="hidden items-stretch lg:flex">
            <Dropdown open={menu === 'sort'} setOpen={open('sort')} label={sort.options.find((o) => o.value === sort.value)?.label ?? 'Recent'}>
              {sort.options.map((o) => (
                <Option key={o.value} className="px-12 py-10" label={o.label} active={sort.value === o.value} onClick={() => pick(sort.onChange, o.value)} />
              ))}
            </Dropdown>
          </div>
        )}

        {view && (
          <>
            <Rule className="hidden lg:block" />
            <div role="group" aria-label="View" className="relative hidden lg:flex">
              {viewIndex >= 0 && (
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-48 bg-foreground/10 transition-[translate] duration-400 ease-expo-in-out" style={{ translate: `${viewIndex * 48}px 0` }} />
              )}
              {view.options.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  aria-label={`${o.label} view`}
                  aria-pressed={view.value === o.value}
                  onClick={() => view.onChange(o.value)}
                  className={clsx('relative flex w-48 items-center justify-center transition-colors duration-400 ease-expo-out', view.value === o.value ? 'text-foreground' : 'text-foreground-muted hover:bg-foreground/5 hover:text-foreground')}
                >
                  {icon(o.icon, 16)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <Sheet open={sheet} onClose={() => setSheet(false)} filters={filters} toggle={toggle} sort={sort} view={view} />
    </div>
  )
}
