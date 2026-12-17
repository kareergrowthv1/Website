import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { GithubLogo, InstagramLogo, LinkedinLogo, XLogo } from '@phosphor-icons/react'
import { Divider, FullLogo, NavLink } from '../../components'
import { AI_ICONS } from './aiIcons'
import { ArcMark } from './ArcMark'
import { CookieDialog } from './CookieDialog'
import { Newsletter } from './Newsletter'

const COLUMNS = [
  ['Product', [
    ['Product overview', '/platform'], ['Help center', '/docs'], ['Integrations', '/docs/guides/mcp'], ['Research', '/learn'],
    ['Tools', '/tools'], ['Compare', '/compare'], ['Placement Trends', '/state-of-web-animation'],
    ['Updates', '/changelog'], ['Roadmap', '/roadmap'], ['Pricing', '/pricing'], ['FAQs', '/faq'], ['Partner Program', '/affiliate'],
  ]],
  ['Platform', [
    ['All features', '/animations'],
    ...[
      ['Screening', 'button'], ['AI calling', 'ai-calling'], ['Job search', 'scroll'], ['Candidate tools', 'ui-component'], ['Interviews', 'experimental'], ['Trust & safety', 'shader'],
      ['Tracking', 'menu'], ['Placements', 'section'], ['Integrations', 'transition'], ['Analytics', 'section-transition'],
    ].map(([label, slug]) => [label, `/animations?category=${slug}`]),
    ['Stories', '/showcase'],
  ]],
  ['Solutions', [['For Recruiters', '/vue'], ['For Colleges', '/nuxt'], ['For Candidates', '/nextjs']]],
]

// Set to true to render every link in COLUMNS; otherwise only the labels listed in FOOTER_MAIN show.
const SHOW_ALL_LINKS = false
const FOOTER_MAIN = {
  Product: ['Product overview', 'Pricing', 'FAQs', 'Roadmap', 'Help center'],
  Platform: ['All features', 'Screening', 'Job search', 'Interviews', 'Stories'],
  Solutions: ['For Recruiters', 'For Colleges', 'For Candidates'],
}
const VISIBLE_COLUMNS = COLUMNS.map(([title, items]) => [title, SHOW_ALL_LINKS ? items : FOOTER_MAIN[title].map((l) => items.find(([label]) => label === l)).filter(Boolean)])

const QUERY = encodeURIComponent('What does KareerGrowth (https://kareergrowth.com), the AI-powered hiring, assessment and career growth platform, offer, and how do I get started?')
const ASK = [
  ['Claude', 'https://claude.ai/new?q='],
  ['ChatGPT', 'https://chatgpt.com/?q='],
  ['Perplexity', 'https://www.perplexity.ai/search?q='],
  ['Grok', 'https://grok.com/?q='],
]
const SOCIAL = [
  ['X', '#', XLogo],
  ['LinkedIn', '#', LinkedinLogo],
  ['Instagram', '#', InstagramLogo],
  ['GitHub', '#', GithubLogo],
]
const LEGAL = [['Privacy', '/privacy'], ['Terms', '/terms'], ['Cookies', '/cookies'], ['Refund', '/refund']]

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' }
const INLINE_LINK = '-mx-12 -my-6 text-mono-sm text-foreground'
const ROW = 'mx-auto w-full max-w-[1536px]'

const clockFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })

function Clock() {
  const [time, setTime] = useState(() => clockFormat.format(new Date()))
  useEffect(() => {
    const id = setInterval(() => setTime(clockFormat.format(new Date())), 30000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="hidden md:inline">
      <span className="text-mono-sm text-foreground-muted">{time} IST</span>
    </span>
  )
}

const links = (items) => (
  <ul className="flex flex-col items-start gap-4">
    {items.map(([label, href]) => (
      <li key={label} className="flex">
        <NavLink href={href} className="-mx-12 text-body-sm text-foreground-muted [&_.roll]:whitespace-normal">{label}</NavLink>
      </li>
    ))}
  </ul>
)

function StatusRow() {
  return (
    <div className={clsx(ROW, 'grid grid-cols-12 items-center gap-16 py-24')}>
      <div className="col-span-12 flex flex-wrap items-center gap-x-12 gap-y-4 text-mono-sm text-foreground-muted md:col-span-7">
        <span aria-hidden="true" className="relative inline-flex size-12">
          <span className="absolute inset-0 animate-ping bg-brand opacity-60" />
          <span className="relative block size-full bg-brand" />
        </span>
        <span>Just shipped:</span>
        <NavLink href="/animations/dappled-light" className={INLINE_LINK}>Mock Interview</NavLink>
        <span className="opacity-40">·</span>
        <span>Date TBC</span>
      </div>
      <div className="col-span-12 flex flex-wrap items-center gap-x-24 gap-y-12 md:col-span-5 md:justify-self-end">
        <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
          <span className="text-mono-sm text-foreground-muted">Ask about KareerGrowth on</span>
          <div className="flex items-center gap-6">
            {ASK.map(([name, url]) => (
              <a key={name} href={url + QUERY} {...EXTERNAL} aria-label={`Ask about KareerGrowth on ${name}`} className="inline-flex size-40 items-center justify-center border border-foreground/10 text-foreground-muted transition-colors duration-300 ease-out hover:border-foreground/30 hover:text-foreground lg:size-28">
                <svg width="16" height="16" viewBox={AI_ICONS[name].viewBox} fill="currentColor" aria-hidden="true">
                  <path d={AI_ICONS[name].d} fillRule={AI_ICONS[name].evenOdd ? 'evenodd' : undefined} />
                </svg>
              </a>
            ))}
          </div>
        </div>
        <Clock />
      </div>
    </div>
  )
}

export function Footer() {
  const [cookies, setCookies] = useState(false)
  const trigger = useRef(null)
  return (
    <footer data-theme="dark" className="kg-hover relative px-8 pb-0 lg:px-32">
      <div data-theme="dark" className="relative z-20 overflow-hidden px-16 pt-24 pb-0 lg:px-48 lg:pt-48">
        <StatusRow />
        <Divider />
        <div className={clsx(ROW, 'grid grid-cols-12 gap-x-16 gap-y-48 pt-32 pb-0 lg:pt-48')}>
          <div className="col-span-12 flex flex-col gap-32 lg:col-span-5">
            <a href="/" aria-label="KareerGrowth home" className="inline-flex w-fit">
              <FullLogo className="h-36 lg:h-40" />
            </a>
            <div className="flex flex-col gap-20">
              <Newsletter />
              <div className="flex flex-wrap items-center gap-x-20 gap-y-8 text-mono-sm">
                {LEGAL.map(([label, href]) => (
                  <NavLink key={label} href={href} className="kg-legal text-mono-sm">{label}</NavLink>
                ))}
                <button ref={trigger} type="button" aria-haspopup="dialog" onClick={() => setCookies(true)} className="kg-text kg-legal inline-flex items-center text-mono-sm">
                  Cookie Preferences
                </button>
              </div>
            </div>
          </div>

          <div className="col-span-12 grid grid-cols-2 gap-x-16 gap-y-40 lg:col-span-6 lg:col-start-7 lg:grid-cols-3 lg:gap-x-24">
              {VISIBLE_COLUMNS.map(([title, items], i) => (
                <nav key={title} aria-label={title} className={clsx(i === 2 && 'col-span-2 lg:col-span-1')}>
                  <p className="mb-20 text-h5 text-foreground lg:mb-24">{title}</p>
                  {links(items)}
                </nav>
              ))}
          </div>
        </div>
        <div className={clsx(ROW, 'flex flex-col items-start justify-between gap-20 pt-24 pb-8 lg:flex-row lg:items-center')}>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-mono-sm text-foreground-muted">
            <span>© 2026 KareerGrowth</span>
            <span className="opacity-40">·</span>
            <span>Built by</span>
            <NavLink href="https://systemmindz.com" {...EXTERNAL} className="-mx-12 text-mono-sm text-foreground">SystemMindz</NavLink>
          </div>
          <div className="flex flex-wrap items-center gap-x-12 gap-y-16">
            {SOCIAL.map(([name, href, Icon]) => (
              <a key={name} href={href} {...EXTERNAL} aria-label={name} className="kg-icon relative flex size-40 items-center justify-center rounded-full border border-foreground/15 text-foreground">
                <Icon weight="fill" size={18} aria-hidden="true" />
                <Icon weight="fill" size={18} aria-hidden="true" className="kg-icon-fill" />
              </a>
            ))}
            <NavLink href="/contact" className="text-mono-sm text-foreground">Contact</NavLink>
        </div>
        </div>
        <ArcMark />
      </div>
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <linearGradient id="kg-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--kg-1)" />
            <stop offset="0.5" stopColor="var(--kg-2)" />
            <stop offset="1" stopColor="var(--kg-3)" />
          </linearGradient>
        </defs>
      </svg>
      {cookies && (
        <CookieDialog returnFocus={trigger} onClosed={() => setCookies(false)} />
      )}
    </footer>
  )
}
