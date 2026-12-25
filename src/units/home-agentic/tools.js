// The things the assistant can do in the page: move around, look things up and fill the demo request.
import { transitionTo } from '../../lib/transition'
import { scrollToTarget } from '../../lib/scroll'
import { close, connected, FIELDS, getBooking, hold, missing, open, send, spellOut, spokenEmail, SUPPORT_EMAIL, update } from './booking'
import { findDestination, loadDestinations, search, words } from './knowledge'

const text = { type: 'string' }
const fn = (name, description, properties = {}, required = [], extra = {}) => ({ name, description, parameters: { type: 'object', properties, required }, ...extra })

export const FUNCTIONS = [
  fn('navigate_to', 'Open a page of this website, or scroll to a section. Use whenever the visitor asks to go to, open or see something.', {
    destination: { ...text, description: 'Page name or path, e.g. "contact", "Slack Alerts", "/courses/backend-development"' },
    section: { ...text, description: 'Optional heading to scroll to on that page' },
  }, ['destination']),
  fn('search_site', 'Search the text of this website. Use before answering any question about KareerGrowth.', { query: text }, ['query']),
  fn('read_current_page', 'Read the text of the page the visitor is looking at.'),
  fn('start_demo_booking', 'Call as soon as the visitor wants to book a demo or contact the team by voice. Opens the contact page, whose form you then fill.'),
  fn('update_demo_details', 'Put what the visitor said into the form on screen. Call after every detail or correction. Send only the fields they just gave.', {
    name: text,
    email: { ...text, description: 'Exactly as said, e.g. "john dot smith at gmail dot com". If spelled, the letters.' },
    subject: text,
    message: text,
  }),
  fn('send_demo_request', 'Send now. Only after the visitor has clearly confirmed the email address is correct.', {}, [], { defer_until_eot: true }),
  fn('hold_demo_request', 'Stop the automatic send for now: the visitor says wait, or something is wrong and not yet corrected.'),
  fn('cancel_demo_request', 'Drop the demo request without sending.'),
]

const pause = (ms) => new Promise((r) => setTimeout(r, ms))
const here = () => location.pathname + location.search + location.hash

async function until(test, ms) {
  for (let waited = 0; waited <= ms; waited += 100) {
    const found = test()
    if (found) return found
    await pause(100)
  }
  return null
}

async function go(path) {
  const url = new URL(path, location.origin)
  if (here() === path && !url.hash) return true
  // a transition already running ignores the request, so ask again until the address changes
  for (let i = 0; i < 4; i++) {
    transitionTo(path)
    if (await until(() => location.pathname === url.pathname && location.search === url.search, 900)) return true
  }
  return false
}

async function scrollTo(section, hash) {
  const wanted = words(section ?? '').join(' ')
  const el = await until(() => {
    if (!wanted) return document.getElementById(hash)
    return [...document.querySelectorAll('main h1, main h2, main h3, main h4, main summary, main dt')].find((h) => words(h.textContent).join(' ').includes(wanted))
  }, 4000)
  if (!el) return false
  scrollToTarget(el.getBoundingClientRect().top + window.scrollY - 96)
  return true
}

async function navigate({ destination, section }) {
  const { match, options } = findDestination(destination, await loadDestinations())
  if (!match) {
    // not a page of its own: perhaps a heading on the page in view
    if (await scrollTo(destination)) return { ok: true, scrolled_to: destination, on_page: here() }
    return { ok: false, error: 'No single page matches. Ask which one they mean, or say it is not on the site.', options }
  }
  if (!(await go(match.path))) return { ok: false, error: 'The page did not open. Ask them to try again.' }
  const hash = match.path.split('#')[1]
  const scrolled = section || hash ? await scrollTo(section, hash) : undefined
  return { ok: true, opened: match.path, title: match.title, ...(section ? { section_found: scrolled } : null) }
}

function readPage() {
  const main = document.querySelector('main')
  const lines = (main?.innerText ?? '').split('\n').map((l) => l.trim()).filter((l) => l && !/goes here|placeholder/i.test(l))
  return { page: here(), text: [...new Set(lines)].join('\n').slice(0, 6000) }
}

/** what the assistant is told about the request after each change */
function details() {
  const { fields, status } = getBooking()
  const need = missing()
  const instruction = need.length
    ? `Ask for their ${need[0] === 'name' ? 'name' : 'email address'}. One question only.`
    : `Read the email address back one character at a time and ask them to check it in the form on screen. ${connected() ? 'It sends by itself shortly unless they correct it or ask you to wait. Do not mention seconds or a timer.' : `Online booking is not connected, so nothing is sent automatically: they must press "Email these details" or write to ${SUPPORT_EMAIL}. Never say it is booked.`}`
  return { details: fields, email_spelled: fields.email && spellOut(fields.email), missing: need, status, can_send_online: connected(), instruction }
}

export function outcome(status) {
  if (status === 'sent') return 'Your request has been sent. The team will reply by email.'
  if (status === 'unsent') return `Nothing has been sent and no demo is booked, because online booking is not connected yet. Please press Email these details on screen, or write to ${SUPPORT_EMAIL}.`
  if (status === 'failed') return `I could not send that, so no demo is booked. Please try again, or write to ${SUPPORT_EMAIL}.`
  return ''
}

/** bring the field she just filled into view */
async function reveal(name) {
  const el = await until(() => document.querySelector(`main form [name="${name}"]`), 4000)
  if (el) scrollToTarget(Math.max(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3))
}

async function startBooking() {
  const moved = await go('/contact')
  open()
  await reveal('name')
  return { opened_contact_page: moved, ...details() }
}

const HANDLERS = {
  navigate_to: navigate,
  search_site: async ({ query }) => {
    const results = await search(query)
    return results.length ? { results } : { results, note: 'Nothing on the site about this. Say you do not know and suggest the contact page.' }
  },
  read_current_page: readPage,
  start_demo_booking: startBooking,
  update_demo_details: async (args) => {
    if (!getBooking().open || getBooking().status === 'sent') await startBooking()
    const patch = Object.fromEntries(FIELDS.filter((k) => typeof args[k] === 'string' && args[k].trim()).map((k) => [k, args[k].trim()]))
    if (patch.email) patch.email = spokenEmail(patch.email)
    // the address is what needs checking, so it wins when several arrive together
    const spoken = patch.email ? 'email' : (Object.keys(patch).at(-1) ?? '')
    update(patch, spoken)
    if (spoken) await reveal(spoken)
    return details()
  },
  send_demo_request: async () => {
    if (missing().length) return { sent: false, ...details() }
    if (!getBooking().open) return { sent: false, error: 'No booking is under way. Call start_demo_booking first.' }
    const status = await send()
    return { sent: status === 'sent', status, say: outcome(status) }
  },
  hold_demo_request: () => {
    hold()
    return { paused: true, ...details() }
  },
  cancel_demo_request: () => {
    close()
    return { cancelled: true, sent: getBooking().status === 'sent' }
  },
}

/** run one FunctionCallRequest entry; always resolves to the response content */
export async function runTool(name, args) {
  try {
    const handler = HANDLERS[name]
    if (!handler) return JSON.stringify({ error: `Unknown function ${name}` })
    return JSON.stringify(await handler((typeof args === 'string' ? JSON.parse(args || '{}') : args) ?? {}))
  } catch (e) {
    console.warn('Voice tool:', name, e.message)
    return JSON.stringify({ error: 'That did not work. Say so plainly.' })
  }
}

/** the page list for the prompt. The rest is reachable through search_site. */
export async function siteMap() {
  const all = await loadDestinations()
  const of = (kind) => all.filter((d) => d.kind === kind)
  const lines = [
    'Pages: ' + of('page').map((d) => `${d.title} (${d.path})`).join('; '),
    'Products and tools: ' + [...of('product'), ...of('tool')].map((d) => d.title).join('; '),
    'Integrations: ' + of('integration').map((d) => d.title).join('; '),
    'Courses: ' + of('course').map((d) => d.title).join('; '),
    'Help, research and legal pages: ' + of('article').map((d) => d.title).join('; '),
  ]
  return lines.join('\n').slice(0, 14000)
}
