// The demo request: one store shared by the voice assistant, the popup and the contact form.
export const AUTO_SEND_SECONDS = 20
export const SUPPORT_EMAIL = 'hello@kareergrowth.co' // the address the contact page shows
// No demo backend exists in this project. Set VITE_DEMO_ENDPOINT to a URL that accepts the JSON
// below and answers {"ok":true}; until then nothing is sent and the popup says so.
const ENDPOINT = import.meta.env.VITE_DEMO_ENDPOINT || ''
export const connected = () => Boolean(ENDPOINT)

export const FIELDS = ['name', 'email', 'subject', 'message']
const empty = { name: '', email: '', subject: '', message: '' }
// status: collecting -> review (counting down) -> sending -> sent | unsent | failed
let state = { open: false, fields: empty, status: 'collecting', seconds: AUTO_SEND_SECONDS, paused: false, typing: false }
let timer = null
const listeners = new Set()

export const getBooking = () => state
export const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
const set = (patch) => {
  state = { ...state, ...patch }
  const counting = state.open && state.status === 'review' && !state.paused
  if (counting && !timer) timer = setInterval(tick, 1000)
  if (!counting && timer) {
    clearInterval(timer)
    timer = null
  }
  listeners.forEach((fn) => fn(state))
}
function tick() {
  if (document.hidden) return // nobody is reading
  // never send while they are in a field: the full time starts again when they leave it
  const typing = Boolean(document.activeElement?.matches('[data-booking] :is(input, textarea), main form :is(input, textarea)'))
  if (typing) return set({ typing, seconds: AUTO_SEND_SECONDS })
  if (state.typing) return set({ typing })
  if (state.seconds <= 1) return void send()
  set({ seconds: state.seconds - 1 })
}

export const isEmail = (v) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(v)
export const missing = (f = state.fields) => [!f.name.trim() && 'name', !isEmail(f.email.trim()) && 'email'].filter(Boolean)

const WORDS = {
  at: '@', dot: '.', period: '.', point: '.', underscore: '_', dash: '-', hyphen: '-', minus: '-', plus: '+',
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9',
}
/** "j o h n underscore two at gmail dot com" -> "john_2@gmail.com". Typed addresses pass through. */
export function spokenEmail(text) {
  const raw = String(text ?? '').trim().toLowerCase().replace(/[.,;!?]+$/, '')
  if (!/\s/.test(raw)) return raw
  const words = raw
    .replace(/\bat the rate( of)?\b/g, ' at ')
    .replace(/\bunder score\b/g, ' underscore ')
    .split(/[\s,]+/)
    .filter(Boolean)
  let out = ''
  let repeat = 1
  for (const word of words) {
    if (word === 'double' || word === 'triple') {
      repeat = word === 'double' ? 2 : 3
      continue
    }
    const w = word.replace(/^-+|-+$/g, '') || word
    // "j-o-h-n" or "j.o.h.n": spelled letters
    const spelled = /^([a-z0-9][-.])+[a-z0-9]\.?$/.test(w) ? w.replace(/[-.]/g, '') : null
    out += (spelled ?? WORDS[w] ?? w).repeat(repeat)
    repeat = 1
  }
  return out.replace(/\.{2,}/g, '.').replace(/\.+$/, '')
}

/** every character, so the assistant can read an address back */
export const spellOut = (email) => [...email].map((c) => ({ '@': 'at', '.': 'dot', _: 'underscore', '-': 'dash', '+': 'plus' })[c] ?? c).join(', ')

/** change details, from the voice or the keyboard. The countdown starts again after every change. */
export function update(patch) {
  const fields = { ...state.fields }
  for (const key of FIELDS) if (typeof patch[key] === 'string') fields[key] = patch[key].slice(0, key === 'message' ? 2000 : 254)
  if (state.status === 'sending') return
  set({ fields, status: missing(fields).length ? 'collecting' : 'review', seconds: AUTO_SEND_SECONDS, paused: false })
}
export function open() {
  const fresh = state.status === 'sent'
  const fields = fresh ? empty : state.fields
  if (state.open && !fresh) return
  set({ open: true, fields, status: missing(fields).length ? 'collecting' : 'review', seconds: AUTO_SEND_SECONDS, paused: false })
}
export const close = () => set({ open: false, paused: false })
export const hold = () => set({ paused: true })
export const resume = () => set({ paused: false, seconds: AUTO_SEND_SECONDS })
/** someone is talking: give them the full time again */
export const restartCountdown = () => state.status === 'review' && state.seconds !== AUTO_SEND_SECONDS && set({ seconds: AUTO_SEND_SECONDS })

export async function send() {
  if (state.status === 'sending' || state.status === 'sent') return state.status
  if (missing().length) return state.status
  if (!ENDPOINT) {
    set({ status: 'unsent', paused: false })
    return 'unsent'
  }
  set({ status: 'sending' })
  let status = 'failed'
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.fields),
      signal: AbortSignal.timeout(15000),
    })
    // only an explicit yes from the server counts
    if (res.ok && (await res.json()).ok === true) status = 'sent'
  } catch {
    /* network error or not JSON: failed */
  }
  set({ status })
  return status
}

export function mailto({ name, email, subject, message } = state.fields) {
  const body = `Name: ${name}\nEmail: ${email}\n\n${message || 'I would like to book a demo.'}`
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject || 'Demo request')}&body=${encodeURIComponent(body)}`
}
