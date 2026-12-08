// Static picture of the members-only timeline panel. Only stacking-cards had one in the capture.
import { useState } from 'react'
import clsx from 'clsx'
import { CaretDownIcon } from '@phosphor-icons/react'
import { Unlock } from './parts'

export const TIMELINES = {
  'stacking-cards': {
    bars: ['Screening, then assessment', 'Assessment, then interview', 'Interview, then shortlist'],
    more: 3,
    concepts: [
      ['Tracker', '/learn/timeline/gsap-timeline'],
      ['Stage mapping', '/learn/scroll/scrolltrigger'],
      ['Resume', '/learn/scroll/scrub'],
    ],
  },
}
const COLORS = ['96 165 250', '167 139 250', '232 121 249']

function Bar({ label, i }) {
  return (
    <div className="relative h-28">
      <div className="absolute top-2 flex h-24 w-1/4 items-center border" style={{ left: `${i * 25}%`, background: `rgb(${COLORS[i]} / ${i ? 0.1 : 0.25})`, borderColor: `rgb(${COLORS[i]} / 0.3)` }}>
        <span className="pl-8 text-accent-xs whitespace-nowrap text-foreground/90">{label}</span>
      </div>
    </div>
  )
}

export function Timeline({ data }) {
  const [open, setOpen] = useState(false)
  const [first, ...gated] = data.bars
  return (
    <div className="flex flex-col">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex items-center justify-between mt-12 border border-foreground/10 px-16 py-12 text-body-sm lg:hidden">
        Timeline
        <CaretDownIcon size={14} weight="fill" className={clsx('transition-transform duration-300 ease-expo-out', open && 'rotate-180')} />
      </button>
      <div className={clsx('overflow-hidden border border-foreground/10 mt-12 lg:block', !open && 'hidden')}>
        <div className="relative">
          <div className="relative h-24 border-b border-foreground/10">
            <span className="absolute inset-y-0 left-0 flex items-center pl-8 text-accent-2xs text-foreground-muted">Timeline</span>
            {Array.from({ length: 11 }, (_, i) => (
              <span key={i} className="absolute bottom-0 h-8 w-px bg-foreground/10" style={{ left: `${i * 10}%` }} />
            ))}
          </div>
          <Bar label={first} i={0} />
          <div className="relative h-132">
            <div aria-hidden="true">
              {gated.map((label, i) => (
                <Bar key={label} label={label} i={i + 1} />
              ))}
            </div>
            <div className="absolute inset-0 flex flex-col items-start justify-end gap-10 p-12" style={{ background: 'linear-gradient(to bottom, color-mix(in srgb, var(--background) 45%, transparent) 0%, var(--background) 55%)' }}>
              <p className="text-body-sm">Members see every step - {data.more} more in this workflow.</p>
              <Unlock className="items-start" />
            </div>
          </div>
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-brand">
            <span className="absolute top-0 -left-[2.5px] size-6 bg-brand" />
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-8 border-t border-foreground/10 px-12 py-8">
          <span className="mr-8 text-accent-2xs text-foreground-muted">Concepts</span>
          {data.concepts.map(([label, href]) => (
            <a key={href} href={href} className="bg-foreground/5 px-10 py-6 text-accent-xs text-foreground-muted transition-colors hover:text-foreground">{label}</a>
          ))}
        </div>
      </div>
    </div>
  )
}
