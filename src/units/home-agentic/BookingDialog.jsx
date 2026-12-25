// The demo request popup. Not modal: the page form and the voice button stay usable beside it.
import { useEffect, useSyncExternalStore } from 'react'
import { AUTO_SEND_SECONDS, close, connected, getBooking, hold, isEmail, mailto, resume, send, subscribe, SUPPORT_EMAIL, update } from './booking'

export const useBooking = () => useSyncExternalStore(subscribe, getBooking)

const INPUT = 'w-full min-w-0 border-b border-foreground/25 bg-transparent py-6 text-body-sm text-foreground outline-none focus:border-foreground'
const LABELS = { name: 'Your name', email: 'Email', subject: 'Subject (optional)', message: 'Message (optional)' }
const BUTTON = 'h-40 cursor-pointer px-14 text-body-sm font-medium disabled:cursor-default disabled:opacity-40'

export function BookingDialog() {
  const { open, fields, status, seconds, paused, typing } = useBooking()
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  if (!open) return null

  const ready = fields.name.trim() && isEmail(fields.email.trim())
  const done = status === 'sent'
  return (
    <div
      role="dialog"
      aria-labelledby="demo-title"
      data-theme="dark"
      data-lenis-prevent
      data-booking={status}
      className="fixed inset-x-8 bottom-84 z-[160] flex max-h-[calc(100dvh-100px)] flex-col gap-12 overflow-y-auto border border-foreground/20 bg-background p-20 text-foreground shadow-2xl sm:inset-x-auto sm:right-96 sm:bottom-20 sm:w-400"
    >
      <div className="flex items-start justify-between gap-12">
        <h2 id="demo-title" className="text-h5">Book a demo</h2>
        <button type="button" onClick={close} className="cursor-pointer text-body-sm text-foreground-muted underline">Close</button>
      </div>
      {!connected() && !done && (
        <p className="border border-brand/60 p-10 text-body-sm">Online booking is not connected yet, so this form cannot send by itself. You can email these details to us.</p>
      )}
      {!done && Object.entries(LABELS).map(([key, label]) => {
        const props = {
          name: key,
          value: fields[key],
          onChange: (e) => update({ [key]: e.target.value }),
          disabled: status === 'sending',
          className: key === 'email' ? `${INPUT} text-body-lg break-all` : INPUT,
        }
        return (
          <label key={key} className="flex flex-col text-mono-sm text-foreground-muted">
            {label}
            {key === 'message' ? <textarea rows={2} {...props} className={`${props.className} resize-none`} /> : <input type={key === 'email' ? 'email' : 'text'} autoComplete={key === 'email' || key === 'name' ? key : 'off'} {...props} />}
          </label>
        )
      })}

      <div role="status" aria-live="polite" className="text-body-sm">
        {status === 'collecting' && <p>{fields.email && !isEmail(fields.email.trim()) ? 'That email address is not complete yet. Please correct it.' : 'Please give your name and email, by voice or by typing.'}</p>}
        {status === 'review' && (
          <p>
            <strong>Please check your email address is correct.</strong>{' '}
            {paused ? 'Timer paused.' : typing ? 'Timer waits while you are in a field.' : <span data-countdown aria-live="off">{connected() ? `Sending in ${seconds} seconds.` : `${seconds} seconds to review.`}</span>}
          </p>
        )}
        {status === 'sending' && <p>Sending...</p>}
        {status === 'sent' && <p>Your request was sent. We will use {fields.email} to reply.</p>}
        {status === 'unsent' && <p><strong>Not sent. No demo is booked.</strong> Nobody has received these details. Email them to {SUPPORT_EMAIL} with the button below.</p>}
        {status === 'failed' && <p><strong>Could not send. No demo is booked.</strong> Try again, or email {SUPPORT_EMAIL}.</p>}
      </div>
      {status === 'review' && !paused && (
        <div aria-hidden="true" className="h-2 shrink-0 bg-foreground/15"><div className="h-full bg-brand" style={{ width: `${(seconds / AUTO_SEND_SECONDS) * 100}%` }} /></div>
      )}

      {!done && (
        <div className="flex flex-wrap gap-8">
          {connected() && <button type="button" onClick={send} disabled={!ready || status === 'sending'} className={`${BUTTON} bg-brand text-ink`}>{status === 'failed' ? 'Try again' : 'Send now'}</button>}
          {ready && <a href={mailto(fields)} onClick={hold} className={`${BUTTON} flex items-center ${connected() ? 'border border-foreground/25' : 'bg-brand text-ink'}`}>Email these details</a>}
          {status === 'review' && <button type="button" onClick={paused ? resume : hold} className={`${BUTTON} border border-foreground/25`}>{paused ? 'Restart timer' : 'Pause'}</button>}
        </div>
      )}
    </div>
  )
}
