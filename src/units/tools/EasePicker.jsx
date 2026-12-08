// Ease dropdown with curve thumbnails (stagger playground).
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { CaretDown } from '@phosphor-icons/react'
import { DIRECTIONS, FAMILIES, HOUSE, easeFn } from './eases'

const cap = (s) => s[0].toUpperCase() + s.slice(1)

export function easeLabel(value) {
  if (HOUSE[value]) return HOUSE[value].label
  if (value === 'none') return 'Linear'
  const [family, dir] = value.split('.')
  return `${cap(family)} ${dir === 'inOut' ? 'in-out' : dir}`
}

function Mini({ value, className }) {
  const fn = easeFn(value)
  const ys = Array.from({ length: 49 }, (_, i) => fn(i / 48))
  const min = Math.min(0, ...ys)
  const max = Math.max(1, ...ys)
  const d = ys.map((y, i) => `${i ? 'L' : 'M'}${(3 + (38 * i) / 48).toFixed(1)},${(3 + (1 - (y - min) / (max - min)) * 20).toFixed(1)}`).join(' ')
  return (
    <svg viewBox="0 0 44 26" aria-hidden="true" className={clsx('h-16 w-28 shrink-0', className)}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function EasePicker({ value, onChange, className }) {
  const [open, setOpen] = useState(false)
  const [dir, setDir] = useState(() => value.split('.')[1] ?? 'out')
  const box = useRef(null)
  useEffect(() => {
    if (!open) return
    const outside = (e) => !box.current.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', outside)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', outside)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  const option = (v, label, house) => (
    <button
      key={v}
      type="button"
      role="option"
      aria-selected={v === value}
      onClick={() => {
        onChange(v)
        setOpen(false)
      }}
      className={clsx('flex min-w-0 flex-col items-center gap-4 border px-4 py-6 transition-colors', v === value ? 'border-foreground/40 bg-foreground/8 text-foreground' : 'border-foreground/6 bg-foreground/2 text-foreground-muted hover:bg-foreground/6 hover:text-foreground')}
    >
      <Mini value={v} className={house && v !== value ? 'text-brand/80' : undefined} />
      <span className="max-w-full truncate text-[11px] leading-none">{label}</span>
    </button>
  )

  return (
    <div ref={box} className={clsx('relative', className)}>
      <button type="button" aria-label="Ease" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex h-28 w-full items-center justify-between gap-8 border border-foreground/10 bg-foreground/5 px-10 text-[13px] transition-colors hover:bg-foreground/8">
        <span className="flex min-w-0 items-center gap-8">
          <Mini value={value} className="text-foreground-muted" />
          <span className="truncate">{easeLabel(value)}</span>
        </span>
        <CaretDown size={12} weight="fill" className={clsx('shrink-0 text-foreground-muted transition-transform duration-300 ease-expo-out', open && 'rotate-180')} />
      </button>
      {open && (
        <div role="listbox" aria-label="Ease" className="absolute top-[calc(100%+4px)] right-0 z-30 w-[264px] border border-foreground/10 bg-surface p-8">
          <div className="mb-8 flex gap-4">
            {DIRECTIONS.map((d) => (
              <button key={d.value} type="button" onClick={() => setDir(d.value)} className={clsx('flex-1 border px-8 py-4 text-[12px] transition-colors', dir === d.value ? 'border-foreground/30 bg-foreground/8 text-foreground' : 'border-transparent text-foreground-muted hover:text-foreground')}>
                {d.label}
              </button>
            ))}
          </div>
          <div className="mb-8 grid grid-cols-2 gap-4">{Object.entries(HOUSE).map(([v, h]) => option(v, h.label, true))}</div>
          <div className="mb-8 h-px bg-foreground/10" />
          <div className="grid grid-cols-3 gap-4">
            {FAMILIES.map((f) => option(`${f}.${dir}`, cap(f)))}
            {option('none', 'Linear')}
          </div>
        </div>
      )}
    </div>
  )
}
