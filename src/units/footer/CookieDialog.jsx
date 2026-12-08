// Visual replica only: choices live in component state and are thrown away on close. Nothing is stored.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { X } from '@phosphor-icons/react'
import { Button } from '../../components'
import { lockScroll } from '../../lib/scroll'

const GROUPS = [
  { id: 'essential', name: 'Essential', required: true, text: 'Sign-in, payments, and your own preferences. Always on.', services: 'Sign-in cookies · Payment gateway' },
  { id: 'analytics', name: 'Analytics', text: 'Analytics details to be confirmed. Nothing is collected by this local build.', services: 'Provider to be confirmed' },
  { id: 'functional', name: 'Functional', text: 'Support chat details to be confirmed for this placeholder setting.', services: 'To be confirmed' },
]

function Switch({ checked, disabled, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={clsx(
        'relative h-24 w-44 shrink-0 border transition-colors duration-300 ease-expo-out',
        disabled ? 'border-foreground/25 bg-foreground/10' : checked ? 'border-brand bg-brand' : 'border-foreground/25 hover:border-foreground/45',
      )}
    >
      <span className={clsx('absolute top-3 left-0 size-16 transition-[translate,background-color] duration-300 ease-expo-out', checked ? 'translate-x-[22px]' : 'translate-x-[2px]', disabled ? 'bg-foreground/40' : checked ? 'bg-background' : 'bg-foreground/70')} />
    </button>
  )
}

export function CookieDialog({ returnFocus, onClosed }) {
  const ref = useRef(null)
  const [closing, setClosing] = useState(false)
  const [on, setOn] = useState({ essential: true, analytics: false, functional: false })
  const close = () => setClosing(true)
  const all = (value) => {
    setOn({ essential: true, analytics: value, functional: value })
    close()
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    dialog.querySelector('[data-close]').focus()
    const unlock = lockScroll()
    return () => {
      unlock()
      dialog.close()
      // after close(), so the page is no longer inert. Safari does not focus buttons on click, hence explicit
      returnFocus.current?.focus({ preventScroll: true })
    }
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      return close()
    }
    if (e.key !== 'Tab') return
    const items = ref.current.querySelectorAll('a[href], button:not(:disabled)')
    const edge = e.shiftKey ? items[0] : items[items.length - 1]
    if (document.activeElement !== edge) return
    e.preventDefault()
    items[e.shiftKey ? items.length - 1 : 0].focus()
  }

  return createPortal(
    <dialog ref={ref} aria-labelledby="cookie-title" onKeyDown={onKeyDown} onCancel={(e) => { e.preventDefault(); close() }} className="fixed inset-0 m-0 grid size-full max-h-none max-w-none place-items-center overflow-hidden bg-transparent p-16 backdrop:bg-transparent">
      <div aria-hidden="true" onClick={close} className={clsx('absolute inset-0 bg-ink/50 backdrop-blur-[12px] transition-opacity duration-150 starting:opacity-0', closing && 'opacity-0')} />
      <div
        data-theme="dark"
        data-lenis-prevent
        onTransitionEnd={(e) => closing && e.target === e.currentTarget && onClosed()}
        className={clsx('relative max-h-full w-full max-w-[560px] overflow-y-auto border border-foreground/15 p-32 transition-[opacity,translate] duration-800 ease-[ease] starting:translate-y-16 starting:opacity-0 lg:p-40', closing && 'translate-y-16 opacity-0')}
      >
        <button type="button" data-close aria-label="Close" onClick={close} className="group absolute top-16 right-16 inline-flex size-40 items-center justify-center border border-foreground/15 text-foreground/70 transition-colors duration-300 ease-expo-out hover:border-foreground/40 hover:text-foreground">
          <X size={18} aria-hidden="true" className="transition-[rotate] duration-300 ease-back-out group-hover:rotate-90" />
        </button>
        <div className="flex flex-col gap-12">
          <p className="text-mono-sm text-foreground/55">Cookie preferences</p>
          <h2 id="cookie-title" className="text-h3 leading-tight">What you let us store.</h2>
          <p className="text-body text-foreground-muted">
            Nothing non-essential is stored on your device until you toggle it on here. Read the{' '}
            <a href="/cookies" onClick={close} className="text-link underline-offset-4">cookie policy</a> for the full breakdown.
          </p>
        </div>
        <ul className="mt-24 flex flex-col divide-y divide-foreground/10 border-y border-foreground/10">
          {GROUPS.map((g) => (
            <li key={g.id} className="flex items-start gap-24 py-20">
              <div className="flex flex-1 flex-col gap-6">
                <div className="flex items-baseline gap-12 text-accent-xs">
                  <span>{g.name}</span>
                  {g.required && <span className="text-foreground/45">Required</span>}
                </div>
                <p className="text-body-sm text-foreground-muted">{g.text}</p>
                <p className="text-accent-xs text-foreground/45">{g.services}</p>
              </div>
              <Switch checked={on[g.id]} disabled={g.required} label={`Toggle ${g.name}`} onChange={(v) => setOn({ ...on, [g.id]: v })} />
            </li>
          ))}
        </ul>
        <div className="mt-24 flex flex-col gap-8">
          <div className="flex gap-8">
            <Button theme="light" size="xs" className="flex-1" onClick={() => all(true)}>Accept all</Button>
            <Button theme="surface" size="xs" className="flex-1" onClick={() => all(false)}>Decline all</Button>
          </div>
          <Button size="xs" full onClick={close}>Save preferences</Button>
        </div>
      </div>
    </dialog>,
    document.body,
  )
}
