// Cmd/Ctrl+K palette over every article page (nav-interactions.md section 10).
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { lockScroll } from '../../lib/scroll'
import { transitionTo } from '../../lib/transition'
import { nav } from './data'

const INDEX = [
  ['Help', nav.docs.flatMap((g) => g.items)],
  ['Research', nav.learn.flatMap((g) => g.items)],
  ['Use cases', nav.patterns],
  ['Integrations', nav.compare],
  ['More tools', nav.alternatives],
].flatMap(([group, items]) => items.map(([title, href]) => ({ group, title, href })))

export function Search({ onClose }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const list = useRef(null)
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? INDEX.filter((r) => `${r.title} ${r.group}`.toLowerCase().includes(q)) : INDEX
  }, [query])

  useEffect(() => {
    const previous = document.activeElement
    const unlock = lockScroll()
    return () => {
      unlock()
      previous?.focus?.({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const open = (href) => {
    onClose()
    transitionTo(href)
  }
  const onKeyDown = (e) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'Tab') e.preventDefault()
    else if (e.key === 'ArrowDown') (e.preventDefault(), setActive(Math.min(active + 1, results.length - 1)))
    else if (e.key === 'ArrowUp') (e.preventDefault(), setActive(Math.max(active - 1, 0)))
    else if (e.key === 'Enter' && results[active]) open(results[active].href)
  }

  return createPortal(
    <div className="fixed inset-0 z-[310] bg-ink/70 px-16 pt-[15vh] text-paper backdrop-blur-md" onPointerDown={(e) => e.target === e.currentTarget && onClose()} onKeyDown={onKeyDown}>
      <div data-theme="dark" aria-label="Search" className="mx-auto flex max-h-501 w-full max-w-560 flex-col border border-foreground/15 !bg-surface">
        <div className="flex h-49 shrink-0 items-center gap-12 border-b border-foreground/10 px-16">
          <MagnifyingGlassIcon size={16} className="shrink-0 text-foreground-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            placeholder="Search help, research, use cases, integrations..."
            aria-label="Search"
            className="min-w-0 flex-1 bg-transparent text-body-sm outline-none placeholder:text-foreground-muted"
          />
          <button type="button" onClick={onClose} className="bg-foreground/10 px-6 py-2 text-accent-2xs text-foreground-muted">ESC</button>
        </div>
        <div ref={list} role="listbox" data-lenis-prevent className="min-h-0 overflow-y-auto overscroll-contain py-8">
          {results.map((r, i) => (
            <div key={r.href}>
              {r.group !== results[i - 1]?.group && <p className="px-16 py-8 text-accent-xs text-foreground-muted">{r.group}</p>}
              <button type="button" role="option" aria-selected={i === active} onPointerMove={() => i !== active && setActive(i)} onClick={() => open(r.href)} className={clsx('flex h-40 w-full items-center justify-between gap-12 px-16 text-left text-body-sm', i === active && 'bg-foreground/10')}>
                <span className="truncate">{r.title}</span>
                <span className="shrink-0 text-accent-xs text-foreground-muted">{r.group}</span>
              </button>
            </div>
          ))}
          {!results.length && <p className="px-16 py-12 text-body-sm text-foreground-muted">No results.</p>}
        </div>
      </div>
    </div>,
    document.body,
  )
}
