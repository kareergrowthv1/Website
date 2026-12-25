import { useEffect, useSyncExternalStore } from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { ArrowLink, Button, FadeUp, HeadingWipe, LineReveal, Section } from '../../components'
import { EndCta } from '../closers'
import { close, connected, getBooking, hold, isEmail, mailto, send, subscribe, SUPPORT_EMAIL, update } from '../home-agentic/booking'

const LINKS = [
  ['FAQ', 'Common questions are answered here.', '/faq'],
  ['Help', 'Guides, walkthroughs, requirements.', '/docs'],
]

const FIELD =
  'w-full min-w-0 border-b border-foreground/20 bg-transparent pt-8 pb-16 text-body-sm text-foreground outline-none transition-colors duration-300 ease-expo-out placeholder:text-foreground-muted/60 focus:border-foreground data-[spoken=true]:border-brand data-[spoken=true]:bg-brand/10'

/** what is happening to the request, said beside the form */
function BookingStatus({ open, fields, status }) {
  const badEmail = fields.email && !isEmail(fields.email.trim())
  const ready = fields.name.trim() && fields.email && !badEmail
  let text = null
  if (status === 'sending') text = 'Sending...'
  else if (status === 'sent') text = 'Your request was sent. We will reply by email.'
  else if (status === 'unsent') text = <><strong>Not sent. No demo is booked.</strong> Online booking is not connected yet. Email your details to {SUPPORT_EMAIL}.</>
  else if (status === 'failed') text = <><strong>Could not send. No demo is booked.</strong> Try again, or email {SUPPORT_EMAIL}.</>
  else if (badEmail && (open || status === 'invalid')) text = 'That email address is not complete yet. Please correct it.'
  else if (open && status === 'review')
    text = <><strong>Please check your email address is correct.</strong> {connected() ? 'It will be sent automatically unless you change it or stop it.' : 'Online booking is not connected yet, so this form cannot send by itself.'}</>
  const email = ready && (status === 'unsent' || status === 'failed' || (open && status === 'review' && !connected()))
  return (
    <div role="status" data-booking={status} className="flex flex-col items-start gap-8 text-body-sm empty:hidden">
      {text && <p>{text}</p>}
      {email && <ArrowLink href={mailto(fields)} className="text-brand">Email these details</ArrowLink>}
      {open && status === 'review' && connected() && <button type="button" onClick={hold} className="cursor-pointer underline">Do not send yet</button>}
    </div>
  )
}

export function ContactPage() {
  // shared with the voice assistant, so spoken details appear in these fields
  const booking = useSyncExternalStore(subscribe, getBooking)
  const { fields, spoken } = booking
  const bind = (key) => ({ name: key, value: fields[key], 'data-spoken': spoken === key, onChange: (e) => update({ [key]: e.target.value }) })
  const submit = (e) => {
    e.preventDefault()
    send()
  }
  useEffect(() => close, []) // nothing is sent from a form that is no longer on screen
  return (
    <>
      <Section>
        <div className="wrap grid grid-cols-12 gap-y-48 pt-144 pb-64 lg:gap-x-24 lg:pt-200 lg:pb-96">
          <div className="col-span-12 flex flex-col items-start gap-24 lg:col-span-5">
            <HeadingWipe as="h1" mode="enter" text="Book a demo." className="text-h1 text-balance" />
            <LineReveal mode="enter" delay={0.2} className="max-w-[44ch] text-body-lg text-foreground-muted">
              Discover how our smart proctoring and assessment pipeline speeds up your hiring. Write to our team in Bangalore, India.
            </LineReveal>
            <FadeUp as="ul" mode="enter" delay={0.35} stagger={0.08} className="mt-16 w-full border-t border-foreground/15">
              {LINKS.map(([title, text, href]) => (
                <li key={href}>
                  <a href={href} className="group flex flex-wrap items-baseline gap-x-24 gap-y-4 border-b border-foreground/15 py-16">
                    <span className="text-body font-medium transition-colors duration-300 group-hover:text-brand">{title}</span>
                    <span className="order-last block flex-1 basis-full text-body-sm text-foreground-muted sm:order-none sm:basis-0">{text}</span>
                    <ArrowRightIcon
                      size={16}
                      weight="fill"
                      aria-hidden="true"
                      className="ml-auto shrink-0 self-center text-brand transition-[opacity,translate] duration-300 ease-expo-out lg:-translate-x-8 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </FadeUp>
          </div>

          <FadeUp mode="enter" delay={0.35} className="col-span-12 lg:col-span-6 lg:col-start-7">
            <form onSubmit={submit} className="flex flex-col gap-32 bg-foreground/4 py-24 pr-72 pl-16 lg:gap-40 lg:py-40 lg:pr-88 lg:pl-40">
              <div className="flex flex-col gap-32 sm:flex-row sm:gap-16">
                <input aria-label="Name" placeholder="Your name" autoComplete="name" required {...bind('name')} className={FIELD} />
                <input aria-label="Email" type="email" placeholder="you@company.com" autoComplete="email" required {...bind('email')} className={FIELD} />
              </div>
              <input aria-label="Subject (optional)" placeholder="Subject (optional)" {...bind('subject')} className={FIELD} />
              <textarea aria-label="Message" rows={4} placeholder="How can we help?" {...bind('message')} className={`${FIELD} resize-none`} />
              <p className="text-body-sm text-foreground-muted">
                By sending this you agree to our <ArrowLink inline href="/privacy">privacy policy</ArrowLink>.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-x-24 gap-y-16">
                <p className="text-mono-sm text-foreground-muted">
                  Prefer email or phone? <ArrowLink href="mailto:hello@kareergrowth.co" className="text-foreground">hello@kareergrowth.co</ArrowLink> <ArrowLink href="tel:+917829730090" className="text-foreground">+91 78297 30090</ArrowLink>
                </p>
                <Button type="submit" size="sm">Send message</Button>
              </div>
              <BookingStatus {...booking} />
            </form>
          </FadeUp>
        </div>
      </Section>

      <EndCta
        title="It's all in one place."
        text="Hiring, assessments, placements and career tools live in one connected platform. Take a look around, or book a live demo."
        actions={
          <>
            <Button href="/products">Explore features</Button>
          </>
        }
      />
    </>
  )
}
