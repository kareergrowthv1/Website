// All forms are inert: nothing is ever sent anywhere.
import clsx from 'clsx'
import { Button } from './Button'
import { ArrowLink } from './Links'

export const inert = (e) => e.preventDefault()

/** layout 'stacked': input, then consent + button row (free pack, footer). 'inline': input + button */
export function EmailForm({ button = 'Join', layout = 'stacked', consent = true, className }) {
  const input = (
    <input
      type="email"
      aria-label="Email"
      placeholder="you@company.com"
      className={clsx('w-full min-w-0 border-foreground/25 bg-transparent text-left outline-none placeholder:text-foreground-muted focus:border-foreground/60',
        layout === 'stacked' ? 'border-b pt-10 pb-20 text-body-lg' : 'border px-16 py-10 text-body-sm')}
    />
  )
  const submit = <Button type="submit" size="sm">{button}</Button>
  if (layout === 'inline') return <form onSubmit={inert} className={clsx('flex gap-8', className)}>{input}{submit}</form>
  return (
    <form onSubmit={inert} className={clsx('flex w-full flex-col gap-16', className)}>
      {input}
      <div className="flex flex-wrap items-center justify-between gap-16">
        {consent && (
          <label className="flex items-center gap-10 text-body-sm text-foreground-muted">
            <input type="checkbox" className="size-18 appearance-none border border-foreground/30 checked:border-brand checked:bg-brand" />
            <span className="inline-flex flex-wrap items-center gap-x-6">
              <span>I agree to the</span>
              <ArrowLink href="/privacy" className="text-foreground">privacy policy</ArrowLink>
            </span>
          </label>
        )}
        {submit}
      </div>
    </form>
  )
}
