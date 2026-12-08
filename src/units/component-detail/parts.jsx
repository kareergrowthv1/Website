import { useState } from 'react'
import clsx from 'clsx'
import { BrandLogo, Button, Marquee, inert } from '../../components'
import { FRAMEWORKS } from './data'

export function Guides({ slug }) {
  return (
    <div className="flex shrink-0 flex-col items-start gap-1 lg:items-end">
      <span className="self-start text-accent-2xs text-foreground-muted">Guides</span>
      <div className="flex border border-foreground/10 bg-foreground/4">
        {FRAMEWORKS.map((f) => (
          <a key={f.id} href={`/animations/${slug}/${f.id}`} aria-label={`${f.label} guide`} title={`${f.label} guide`} className="flex h-28 w-36 items-center justify-center border-l border-foreground/10 text-foreground-muted transition-colors duration-400 ease-expo-out first:border-l-0 hover:bg-foreground/10 hover:text-foreground">
            <BrandLogo name={f.logo} title={f.label} className="h-12" />
          </a>
        ))}
      </div>
    </div>
  )
}

/** inert email + consent + button, button on the right */
export function MailBox({ button, size = 'sm' }) {
  return (
    <form onSubmit={inert} className="flex w-full flex-col text-left">
      <input type="email" aria-label="Your email" placeholder="you@company.com" className="w-full border-b border-foreground/20 bg-transparent pt-8 pb-16 text-body outline-none placeholder:text-foreground-muted/70 focus:border-foreground/60" />
      <div className={clsx('mt-16 flex gap-12', size === 'xs' ? 'items-center justify-between' : 'flex-col items-start')}>
        <label className={clsx('flex items-center gap-8 text-foreground-muted', size === 'xs' ? 'text-mono-sm' : 'text-body-sm')}>
          <input type="checkbox" className="size-18 shrink-0 appearance-none border border-foreground/30 checked:border-brand checked:bg-brand" />
          <span>
            I agree to the <a href="/privacy" className="ml-2 text-foreground">privacy policy</a>
          </span>
        </label>
        <Button type="submit" size={size} className={clsx('shrink-0', size !== 'xs' && 'self-end')}>{button}</Button>
      </div>
    </form>
  )
}

/** looping strip of feature covers */
export function PackStrip({ pack }) {
  if (!pack.length) return null
  return (
    <Marquee speed={30} className="w-full [mask-image:linear-gradient(to_right,transparent,#000_20%,#000_80%,transparent)]">
      {pack.map((i) => (
        <figure key={i.slug} className="flex w-140 shrink-0 flex-col gap-6 pr-12">
          <div className="h-80 border border-foreground/10 bg-foreground/4">
            <img src={i.cover} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
          </div>
          <figcaption className="truncate text-center text-accent-2xs text-foreground-muted">{i.title}</figcaption>
        </figure>
      ))}
    </Marquee>
  )
}

export function Toggle({ label }) {
  const [on, setOn] = useState(false)
  return (
    <div className="flex h-40 items-center justify-between gap-12 border border-foreground/8 bg-foreground/4 pr-6 pl-12 text-[13px]">
      <span>{label}</span>
      <button type="button" aria-pressed={on} aria-label={label} onClick={() => setOn(!on)} className="h-28 w-48 border border-foreground/10 bg-foreground/5 transition-colors hover:bg-foreground/8">
        {on ? 'On' : 'Off'}
      </button>
    </div>
  )
}

export const Unlock = ({ className }) => (
  <div className={clsx('flex flex-col gap-10', className)}>
    <Button theme="surface" size="xs">Unlock everything - --/mo</Button>
    <p className="text-accent-xs text-foreground-muted">Terms and pricing to be confirmed</p>
  </div>
)
