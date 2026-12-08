import { useLayoutEffect, useRef, useState } from 'react'
import clsx from 'clsx'

/**
 * Tabs / toggle with one sliding pill.
 * options: [{ value, label, icon? }]. variant 'tabs' (fg 4% box, fg 10% pill) | 'invert' (bordered box, solid fg pill)
 */
export function Segmented({ options, value, onChange, variant = 'tabs', label, className }) {
  const box = useRef(null)
  const [pill, setPill] = useState(null)
  const invert = variant === 'invert'

  useLayoutEffect(() => {
    const measure = () => {
      const el = box.current?.querySelector('[aria-selected="true"]')
      if (el) setPill({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [value, options.length])

  const onKeyDown = (e) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const i = (options.findIndex((o) => o.value === value) + dir + options.length) % options.length
    onChange(options[i].value)
    box.current.querySelectorAll('[role="tab"]')[i].focus()
  }

  return (
    <div ref={box} role="tablist" aria-label={label} onKeyDown={onKeyDown} className={clsx('no-scrollbar relative inline-flex max-w-full overflow-x-auto', invert ? 'border border-foreground/15 p-4' : 'bg-foreground/4', className)}>
      {pill && <span aria-hidden="true" className={clsx('absolute transition-all duration-400 ease-expo-in-out', invert ? 'bg-foreground' : 'bg-foreground/10')} style={pill} />}
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={clsx(
              'relative z-10 flex shrink-0 items-center gap-8 text-mono-sm whitespace-nowrap transition-colors duration-300 ease-expo-out',
              invert ? 'px-24 py-12' : 'px-16 py-12',
              active ? (invert ? 'text-background' : 'text-foreground') : 'text-foreground-muted hover:text-foreground',
            )}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
