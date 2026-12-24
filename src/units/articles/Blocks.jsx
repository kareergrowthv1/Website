import { useState, useSyncExternalStore, useEffect, useRef } from 'react'
import clsx from 'clsx'
import { CheckIcon, CopyIcon } from '@phosphor-icons/react'
import { Button, CodeBlock, Segmented, inert } from '../../components'
import { getItem } from '../../data/items'
import { Inline } from './Inline'
import { Figure } from './Figure'
import { FlowFigure } from '../flow-figures'
import { CARD_FIGURES } from './cardFigures'
import { Demo } from './Demos'

/* ---- framework choice, remembered across docs ---- */
const subs = new Set()
const memory = {}
const readTab = (key) => {
  try {
    return memory[key] ?? Number(localStorage.getItem(key) || 0)
  } catch {
    return memory[key] ?? 0
  }
}
export function setTab(key, value) {
  memory[key] = value
  try {
    localStorage.setItem(key, value)
  } catch {
    /* private mode */
  }
  subs.forEach((f) => f())
}
const subscribe = (f) => {
  subs.add(f)
  return () => subs.delete(f)
}
const tabKey = (labels) => `kg-tab:${labels.join('|')}`
function useTab(labels) {
  const key = tabKey(labels)
  const i = useSyncExternalStore(subscribe, () => readTab(key))
  return [i < labels.length ? i : 0, (v) => setTab(key, v)]
}
function Tabs({ labels, value, onChange }) {
  return <Segmented label="Framework" options={labels.map((l, i) => ({ value: i, label: l }))} value={value} onChange={onChange} className="self-start" />
}

const CARD = 'group flex h-full flex-col border border-foreground/10 transition-colors duration-300 ease-expo-out hover:border-foreground/30'
const TITLE = 'transition-colors duration-300 group-hover:text-brand'

function Img({ src, className }) {
  return <img src={src} alt="" loading="lazy" decoding="async" className={className} />
}

/** the card's own topic animation, or the generic box when its title has none */
function CardArt({ title, href }) {
  const spec = CARD_FIGURES[title]
  return spec ? <FlowFigure slug={title} spec={spec} /> : <Figure name={href} />
}

function Grid({ b }) {
  if (b.six)
    return (
      <ol className="grid grid-cols-2 gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-3">
        {b.items.map((c) => (
          <li key={c.title + c.href} className="min-w-0 bg-background">
            <a href={c.href} data-iso-host data-flow-host className="group flex h-full flex-col gap-12 p-16">
              <span className="flex size-24 items-center justify-center border border-foreground/20 text-accent-xs text-foreground-muted transition-colors duration-200 group-hover:border-brand group-hover:text-brand">{c.num}</span>
              <span className="flex items-center justify-center">
                <CardArt title={c.title} href={c.href} />
              </span>
              <span className="flex flex-col gap-4">
                <span className="text-body-sm font-medium break-words transition-colors duration-200 group-hover:text-brand">{c.title}</span>
                <span className="line-clamp-2 text-body-sm text-foreground-muted"><Inline c={c.desc} /></span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    )
  return (
    <ul className={clsx('grid grid-cols-1 gap-12 sm:grid-cols-2', !b.two && (b.xl ? 'xl:grid-cols-3' : 'lg:grid-cols-3'))}>
      {b.items.map((c) => (
        <li key={c.title + c.href} className="min-w-0">
          <a href={c.href} data-iso-host data-flow-host className={CARD}>
            {c.fig && (
              <span className="block border-b border-foreground/10 p-8">
                <CardArt title={c.title} href={c.href} />
              </span>
            )}
            {c.img && b.white && (
              <span className="flex h-132 items-center justify-center border-b border-foreground/10 bg-white">
                <Img src={c.img} className="max-h-64 max-w-[60%] object-contain" />
              </span>
            )}
            {c.img && !b.white && (
              <span className="block aspect-video overflow-hidden border-b border-foreground/10 bg-foreground/4">
                <Img src={c.img} className="size-full object-cover" />
              </span>
            )}
            <span className="flex flex-col gap-6 px-16 py-14">
              <span className={clsx('text-body-sm font-medium break-words', TITLE)}>{c.title}</span>
              <span className="line-clamp-2 text-body-sm text-foreground-muted"><Inline c={c.desc} /></span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function EmailBox({ title, text, side }) {
  return (
    <aside className={clsx('flex flex-col gap-12 bg-foreground/4', side ? 'p-20' : 'p-24 lg:p-32')}>
      <p className={side ? 'text-body-sm font-medium' : 'text-h4'}>{title}</p>
      {text && <p className={side ? 'text-body-sm text-foreground-muted' : 'max-w-[60ch] text-prose text-foreground-reading'}>{text}</p>}
      <form onSubmit={inert} className="mt-8 flex flex-col gap-12">
        <label className="flex flex-col gap-8 text-mono-sm">
          Your email address
          <input type="email" placeholder="you@company.com" className="w-full min-w-0 border border-foreground/25 bg-transparent px-16 py-10 text-body-sm outline-none placeholder:text-foreground-muted focus:border-foreground/60" />
        </label>
        <div className={clsx('flex gap-12', side ? 'flex-col' : 'flex-wrap items-center justify-between')}>
          <p className="text-mono-sm text-foreground-muted">
            By signing up you agree to the <a href="/privacy" className="text-link text-foreground">privacy policy</a>.
          </p>
          <Button type="submit" size="sm" full={side}>Get started</Button>
        </div>
      </form>
    </aside>
  )
}

function Cta({ b }) {
  const [primary, secondary] = b.links
  return (
    <aside className="flex flex-col items-start gap-12 bg-foreground/4 p-24">
      <p className="text-body font-medium">{b.title}</p>
      {b.text && <p className="text-body-sm leading-relaxed text-foreground-reading"><Inline c={b.text} /></p>}
      <div className="mt-8 flex flex-wrap items-center gap-x-24 gap-y-12">
        {primary && <Button href={primary[1]} size="sm">{primary[0]}</Button>}
        {secondary && <a href={secondary[1]} className="text-link text-body-sm">{secondary[0]}</a>}
      </div>
    </aside>
  )
}

function Pager({ b }) {
  const { next, prev, related } = b
  return (
    <nav aria-label="Pagination" className="flex flex-col gap-20">
      {next && (
        <a href={next.href} data-iso-host data-flow-host className={clsx('group grid border border-foreground/10 transition-colors duration-300 ease-expo-out hover:border-foreground/30', next.fig && 'sm:grid-cols-[240px_1fr]')}>
          {next.fig && (
            <span className="flex items-center justify-center border-b border-foreground/10 p-8 sm:border-r sm:border-b-0">
              <CardArt title={next.title} href={next.href} />
            </span>
          )}
          <span className="flex min-w-0 flex-col justify-center gap-6 px-20 py-18">
            <span className="text-accent-xs text-foreground-muted">{next.label}</span>
            <span className={clsx('text-h5', TITLE)}>{next.title}</span>
            <span className="line-clamp-2 text-body-sm text-foreground-muted">{next.desc}</span>
          </span>
        </a>
      )}
      <div className="flex flex-col gap-12 sm:flex-row sm:items-baseline sm:justify-between">
        {prev ? (
          <a href={prev[1]} className="text-body-sm text-foreground-muted transition-colors duration-200 hover:text-foreground">
            Previous: <span className="text-foreground">{prev[0]}</span>
          </a>
        ) : <span />}
        {related && (
          <p className="flex flex-wrap items-baseline gap-x-12 gap-y-6 text-body-sm text-foreground-muted">
            Related:
            {related.map(([t, h]) => (
              <Inline key={h} c={{ a: h, k: [{ b: [t] }], term: 1 }} />
            ))}
          </p>
        )}
      </div>
    </nav>
  )
}

function Cmd({ code }) {
  const [done, setDone] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(code)
    setDone(true)
    setTimeout(() => setDone(false), 1500)
  }
  return (
    <div className="flex items-center gap-8 border border-foreground/12 bg-background-muted py-8 pr-8 pl-12">
      <code className="min-w-0 flex-1 font-mono text-[13px] break-all whitespace-pre-wrap">{code}</code>
      <button type="button" aria-label="Copy" onClick={copy} className="flex size-24 shrink-0 items-center justify-center text-foreground-muted transition-colors duration-300 hover:text-foreground">
        {done ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
      </button>
    </div>
  )
}

function TabBlock({ b, pageKey }) {
  const [i, set] = useTab(b.labels)
  return (
    <div className="flex flex-col gap-20">
      <Tabs labels={b.labels} value={i} onChange={set} />
      <div role="tabpanel" className="flex min-w-0 flex-col gap-16">
        <Blocks list={b.panels?.[i] || []} pageKey={pageKey} />
      </div>
    </div>
  )
}

/** numbered walkthrough: >=1024 a sticky code panel follows the active step */
function Steps({ b }) {
  const [i, set] = useTab(b.labels)
  const [active, setActive] = useState(0)
  const list = useRef(null)
  useEffect(() => {
    const spy = () => {
      let current = 0
      list.current.querySelectorAll(':scope > li').forEach((li, k) => li.getBoundingClientRect().top < window.innerHeight * 0.5 && (current = k))
      setActive(current)
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true })
    return () => window.removeEventListener('scroll', spy)
  }, [])
  const code = (k) => <Blocks key={`${i}-${k}`} list={b.items[k].code[i] ?? []} />
  return (
    <div className="grid gap-x-48 gap-y-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="lg:hidden">
        <Tabs labels={b.labels} value={i} onChange={set} />
      </div>
      <ol ref={list} className="flex min-w-0 flex-col">
        {b.items.map((step, k) => (
          <li key={step.h} className="flex gap-20">
            <div className="flex flex-col items-center">
              <span className={clsx('flex size-28 shrink-0 items-center justify-center border text-accent-xs transition-colors duration-200', k === active ? 'border-brand text-brand' : 'border-foreground/20 text-foreground-muted')}>0{k + 1}</span>
              {k < b.items.length - 1 && <span aria-hidden="true" className="w-px flex-1 bg-foreground/10" />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-16 pt-4 pb-48">
              <h3 className="text-h5">{step.h}</h3>
              <Blocks list={step.c} />
              <div className="flex min-w-0 flex-col gap-10 lg:hidden">{code(k)}</div>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden min-w-0 lg:block">
        <div data-sticky className="sticky top-[var(--sticky-top)] flex flex-col gap-12">
          <div className="flex items-center justify-between">
            <Tabs labels={b.labels} value={i} onChange={set} />
            <span className="text-accent-xs text-foreground-muted">Step {active + 1} of {b.items.length}</span>
          </div>
          {code(active)}
        </div>
      </div>
    </div>
  )
}

function Start({ b }) {
  return (
    <section data-iso-host className="grid border border-foreground/10 lg:grid-cols-2">
      <div className="flex flex-col gap-16 p-24 lg:p-32">
        <h2 className="text-h4">{b.h}</h2>
        <p className="text-prose text-foreground-reading">{b.p}</p>
        <div className="mt-8 flex flex-wrap gap-8">
          {b.links.map(([label, href], i) => (
            <Button key={label} href={href} size="sm" theme={i ? 'surface' : 'brand'} onClick={() => setTab(tabKey(b.links.map((l) => l[0])), i)}>{label}</Button>
          ))}
        </div>
      </div>
      <div className="flex h-200 items-center justify-center border-t border-foreground/10 px-24 py-20 lg:h-auto lg:border-t-0 lg:border-l">
        <div className="h-full max-h-200 w-full max-w-360">
          <Figure name="/docs#start" />
        </div>
      </div>
    </section>
  )
}

const SECTION_BODY = 'mt-24 flex min-w-0 flex-col gap-24 lg:mt-32'
export const H2 = 'scroll-mt-96 text-h3'

function Tracks({ b }) {
  const [filter, setFilter] = useState('All')
  return (
    <div className="flex flex-col gap-40 border-t border-foreground/10 pt-32">
      <div className="flex flex-wrap gap-8">
        {b.chips.map(([label, count]) => (
          <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)} className={clsx('flex items-baseline gap-6 border px-12 py-6 text-body-sm transition-colors duration-300 ease-expo-out', filter === label ? 'border-foreground bg-foreground text-background' : 'border-foreground/15 text-foreground-muted hover:text-foreground')}>
            {label}
            <span className="text-accent-xs opacity-60">{count}</span>
          </button>
        ))}
      </div>
      {b.c.map((t) => (
        <section key={t.id} className={clsx('flex-col gap-16', filter === 'All' || filter === t.h2 ? 'flex' : 'hidden')}>
          <div className="flex flex-col gap-6">
            <h2 id={t.id} className={H2}>{t.h2}</h2>
            <p className="max-w-[64ch] text-prose text-foreground-reading">{t.intro}</p>
          </div>
          <Blocks list={t.c} />
        </section>
      ))}
    </div>
  )
}

function Block({ b, pageKey }) {
  switch (b.t) {
    case 'section':
      return (
        <section className="min-w-0">
          <h2 id={b.id} className={H2}>{b.h2}</h2>
          <div className={SECTION_BODY}>
            <Blocks list={b.c} pageKey={pageKey} />
          </div>
        </section>
      )
    case 'p':
      return <p className={clsx(b.k === 'sm' ? 'text-body-sm text-foreground-muted' : b.k === 'xs' ? 'text-accent-xs text-foreground-muted' : 'max-w-[663px] text-prose text-foreground-reading', 'break-words')}><Inline c={b.c} /></p>
    case 'h3':
      return <h3 className="mt-16 text-h5"><Inline c={b.c} /></h3>
    case 'ul':
      return (
        <ul className="flex flex-col gap-10">
          {b.items.map((c, i) => (
            <li key={i} className="flex max-w-[663px] gap-12 text-prose text-foreground-reading">
              <span aria-hidden="true" className="mt-[0.875em] block h-px w-10 shrink-0 bg-foreground/40" />
              <span className="min-w-0 break-words"><Inline c={c} /></span>
            </li>
          ))}
        </ul>
      )
    case 'callout':
      return (
        <div className={clsx('border-l-2 bg-foreground/4 px-16 py-12', b.brand ? 'border-brand' : 'border-foreground/20')}>
          {b.title && <p className="text-body-sm font-medium">{b.title}</p>}
          <div className="mt-4 text-body-sm leading-relaxed break-words text-foreground-reading"><Inline c={b.c} /></div>
        </div>
      )
    case 'code':
      return <CodeBlock code={b.code} filename={b.label} maxHeight={pageKey?.startsWith('docs/') ? 256 : undefined} />
    case 'cmd':
      return <Cmd code={b.code} />
    case 'tabs':
      return <TabBlock b={b} pageKey={pageKey} />
    case 'steps':
      return <Steps b={b} />
    case 'demo':
      return <Demo pageKey={pageKey} />
    case 'grid':
      return <Grid b={b} />
    case 'solve':
      return (
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {b.items.map((c) => (
            <a key={c.title + c.href} href={c.href} className={clsx(CARD, 'bg-foreground/2')}>
              <span className="relative block aspect-[16/10] overflow-hidden bg-foreground/4">
                <Img src={c.img || getItem(c.href.split('/').pop())?.cover} className="absolute inset-0 size-full object-cover" />
              </span>
              <span className="flex flex-col px-16 py-12">
                <span className={clsx('text-body-sm font-medium', TITLE)}>{c.title}</span>
                {c.desc && <span className="mt-6 text-body-sm leading-relaxed break-words text-foreground-muted"><Inline c={c.desc} /></span>}
              </span>
            </a>
          ))}
        </div>
      )
    case 'rows':
      return (
        <dl className="flex flex-col border-t border-foreground/10">
          {b.items.map(([term, parts], i) => (
            <div key={i} className="grid grid-cols-12 gap-x-24 gap-y-8 border-b border-foreground/10 py-20">
              <dt className="col-span-12 text-body font-medium md:col-span-4"><Inline c={term} /></dt>
              <dd className="col-span-12 flex min-w-0 flex-col gap-6 md:col-span-8">
                {parts.map((p, j) => (
                  <span key={j} className={clsx('break-words', p.w ? 'text-body-sm font-medium' : 'text-prose text-foreground-reading')}><Inline c={p.c} /></span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'faq':
      return (
        <dl className="flex flex-col gap-40 lg:gap-48">
          {b.items.map(([q, a]) => (
            <div key={q}>
              <dt className="text-prose font-medium">{q}</dt>
              <dd className="mt-8 max-w-[663px] text-prose break-words text-foreground-reading"><Inline c={a} /></dd>
            </div>
          ))}
        </dl>
      )
    case 'cta':
      return <Cta b={b} />
    case 'email':
      return <EmailBox title={b.title} text={b.text} />
    case 'pager':
      return <Pager b={b} />
    case 'next2':
      return (
        <div className="grid gap-12 border-t border-foreground/10 pt-32 sm:grid-cols-2">
          {b.items.map((c) => (
            <a key={c.title + c.href} href={c.href} className={clsx(CARD, 'bg-foreground/2 px-16 py-12')}>
              <span className="text-accent-xs text-foreground-muted">{c.label}</span>
              <span className={clsx('mt-4 text-body-sm font-medium', TITLE)}>{c.title}</span>
              <span className="mt-6 text-body-sm text-foreground-muted">{c.desc}</span>
            </a>
          ))}
        </div>
      )
    case 'start':
      return <Start b={b} />
    case 'tracks':
      return <Tracks b={b} />
    default:
      return null
  }
}

export function Blocks({ list, pageKey }) {
  return list.map((b, i) => <Block key={i} b={b} pageKey={pageKey} />)
}
