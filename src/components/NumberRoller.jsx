import { useEffect, useState } from 'react'
import clsx from 'clsx'

/** rolling digits. value: string or number, non-digits are static */
export function NumberRoller({ value, duration = 0.8, stagger = 0.05, className }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setOn(true))
    return () => cancelAnimationFrame(id)
  }, [])
  const chars = [...String(value)]
  return (
    <span className={clsx('inline-flex leading-none tabular-nums', className)}>
      <span className="sr-only">{value}</span>
      {chars.map((c, i) => {
        const key = chars.length - i
        if (!/\d/.test(c)) return <span key={key} aria-hidden="true" className="whitespace-pre">{c}</span>
        return (
          <span key={key} aria-hidden="true" className="inline-block h-[1em] overflow-hidden">
            <span
              className="flex flex-col transition-transform ease-expo-in-out"
              style={{ transform: `translateY(${on ? -Number(c) : 0}em)`, transitionDuration: `${duration}s`, transitionDelay: `${(key - 1) * stagger}s` }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <span key={d} className="h-[1em]">{d}</span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
}
