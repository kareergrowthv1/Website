// "Customize" panel rows and selects (home try-it, component detail, tools).
import clsx from 'clsx'
import { NumberRoller } from './NumberRoller'

const ROW = 'relative flex h-40 items-center justify-between gap-12 border border-foreground/8 bg-foreground/4 pr-6 pl-12 text-[14px]'

export function SliderRow({ label, value, min = 0, max = 1, step = 0.01, onChange, format = (v) => v, disabled }) {
  const f = (value - min) / (max - min || 1)
  return (
    <div className={clsx(ROW, 'transition-[scale,background-color] duration-400 ease-back-out hover:bg-foreground/5.5 has-[input:active]:scale-y-90', disabled && 'pointer-events-none')}>
      <span aria-hidden="true" className="absolute inset-2 origin-left bg-foreground/7 transition-transform duration-300 ease-back-out" style={{ transform: `scaleX(${f})` }} />
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <span key={i} aria-hidden="true" className="absolute top-1/2 h-10 w-px -translate-y-1/2 bg-foreground/12" style={{ left: `${i * 12.5}%` }} />
      ))}
      <span aria-hidden="true" className="absolute top-1/2 h-13 w-4 -translate-y-1/2 bg-foreground/50 transition-[left] duration-300 ease-back-out" style={{ left: `calc(${f * 100}% - ${f * 8 - 2}px)` }} />
      <span className="relative">{label}</span>
      <span className="relative pr-6 text-foreground"><NumberRoller value={format(value)} duration={0.4} stagger={0} /></span>
      <input type="range" aria-label={label} min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange?.(Number(e.target.value))} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
    </div>
  )
}

/** options: strings or { value, label } */
export function Select({ value, options, onChange, label, className }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange?.(e.target.value)} className={clsx('h-28 border border-foreground/10 bg-foreground/5 px-10 text-[13px] text-foreground transition-colors hover:bg-foreground/8', className)}>
      {options.map((o) => {
        const v = typeof o === 'string' ? { value: o, label: o } : o
        return <option key={v.value} value={v.value} className="bg-surface">{v.label}</option>
      })}
    </select>
  )
}

export function SelectRow({ label, ...props }) {
  return (
    <div className={ROW}>
      <span>{label}</span>
      <Select label={label} {...props} />
    </div>
  )
}
