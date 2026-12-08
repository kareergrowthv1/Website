// Right column: free-pack box, Customize panel (values change nothing) and the locked promo.
import { useState } from 'react'
import { LockSimpleIcon } from '@phosphor-icons/react'
import { SelectRow, SliderRow } from '../../components'
import { MailBox, PackStrip, Toggle, Unlock } from './parts'

function Slider({ label, value: initial, fill, decimals }) {
  const [value, setValue] = useState(initial)
  const max = fill ? initial / fill : 10
  return <SliderRow label={label} value={value} min={0} max={max} step={10 ** -decimals} onChange={setValue} format={(v) => v.toFixed(decimals)} />
}

function Row({ control }) {
  const [value, setValue] = useState(control.value)
  if (control.type === 'slider') return <Slider {...control} />
  if (control.type === 'toggle') return <Toggle label={control.label} />
  return <SelectRow label={control.label} value={value} options={[control.value]} onChange={setValue} />
}

function Customize({ controls, more }) {
  const open = controls.slice(0, 3)
  const locked = controls.slice(3, 5)
  return (
    <div>
      <p className="mb-12 text-h4">Customize</p>
      <ul className="flex flex-col gap-8">
        {open.map((c) => (
          <li key={c.label}><Row control={c} /></li>
        ))}
      </ul>
      <div className="relative mt-8">
        <ul inert aria-hidden="true" className="flex flex-col gap-8 opacity-70">
          {locked.map((c) => (
            <li key={c.label}><Row control={c} /></li>
          ))}
        </ul>
        {/* spacer below the locked rows so the message sits clear of them */}
        <div className="h-96" />
        <div className="absolute inset-0 flex flex-col items-start justify-end gap-10 bg-linear-to-b from-transparent to-background to-62%">
          <p className="text-body-sm">{more}</p>
          <Unlock className="items-start" />
        </div>
      </div>
    </div>
  )
}

export function Aside({ item, page }) {
  const custom = page.controls.length > 0
  return (
    <>
      <div data-sticky className="lg:sticky lg:top-[var(--sticky-top)] lg:pb-72">
        {item.free && (
          <div className="mb-24 hidden flex-col items-center border-b border-foreground/10 pb-24 text-center lg:flex">
            <span className="flex h-24 items-center bg-brand px-8 text-accent-xs font-medium text-ink">Core</span>
            <p className="mt-10 text-body font-medium">{item.title} is part of KareerGrowth.</p>
            <p className="mt-10 mb-20 text-body-sm text-foreground-muted">Create an account to try it in your workspace, whether you are a candidate, recruiter or college.</p>
            <MailBox button="Send me the details" />
          </div>
        )}
        {custom && <Customize controls={page.controls} more={page.more} />}
      </div>
      {!item.free && (
        <div className="sticky bottom-16 mt-auto hidden bg-background pt-16 lg:block">
          <div className="flex flex-col items-center gap-20 border-t border-foreground/10 pt-20 text-center">
            <span className="flex size-32 items-center justify-center border border-foreground/15">
              <LockSimpleIcon size={14} weight="fill" className="text-foreground-muted" />
            </span>
            <p className="text-body font-medium">The full details of {item.title} are locked.</p>
            <p className="text-body-sm text-foreground-muted">Get started as a candidate, recruiter or college. Screening, assessment, interview and placement tools in one platform.</p>
            <PackStrip pack={page.pack} />
            <MailBox button="Get started" />
            <div className="mt-16 flex w-full flex-col items-center gap-10 border-t border-foreground/10 pt-32">
              <Unlock className="items-center" />
              <blockquote className="flex flex-col gap-6">
                <p className="text-body-sm text-foreground-muted">“Customer quote goes here. Replace with an approved quote from a real customer. Replace with an approved quote.”</p>
                <footer className="text-accent-xs text-foreground-muted">Customer name 1 · Role, Company name</footer>
              </blockquote>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
