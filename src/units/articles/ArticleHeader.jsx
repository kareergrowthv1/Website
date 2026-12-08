import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowSquareOutIcon, CaretDownIcon, CaretRightIcon, CheckIcon, CopyIcon, FileMdIcon } from '@phosphor-icons/react'
import { Button, LogoMark } from '../../components'
import { getItem } from '../../data/items'
import { MediaCard } from '../library'
import { nav } from './data'
import { Inline, plain } from './Inline'
import { Figure } from './Figure'
import { Picker } from './Demos'
import { Blocks, EmailBox } from './Blocks'

/* ---- Copy page ---- */
const md = (b) => {
  if (b.t === 'section' || b.t === 'track') return [`## ${b.h2}`, ...(b.intro ? [b.intro] : []), ...b.c.map(md)].join('\n\n')
  if (b.t === 'p' || b.t === 'h3') return `${b.t === 'h3' ? '### ' : ''}${plain(b.c)}`
  if (b.t === 'ul') return b.items.map((i) => `- ${plain(i)}`).join('\n')
  if (b.t === 'code' || b.t === 'cmd') return `\`\`\`\n${b.code}\n\`\`\``
  if (b.t === 'callout') return `> **${b.title ?? ''}** ${plain(b.c)}`
  if (b.t === 'faq') return b.items.map(([q, a]) => `**${q}**\n${plain(a)}`).join('\n\n')
  if (b.t === 'rows') return b.items.map(([t, parts]) => `**${plain(t)}**\n${parts.map((p) => plain(p.c)).join('\n')}`).join('\n\n')
  if (b.t === 'grid' || b.t === 'solve') return b.items.map((c) => `- ${c.title}: ${plain(c.desc)}`).join('\n')
  if (b.t === 'tabs') return (b.panels?.[0] ?? []).map(md).join('\n\n')
  if (b.t === 'steps') return b.items.map((s) => [`### ${s.h}`, ...s.c.map(md), ...(s.code[0] ?? []).map(md)].join('\n\n')).join('\n\n')
  if (b.t === 'tracks') return b.c.map(md).join('\n\n')
  return ''
}
const markdown = (data) => [`# ${data.head.h1}`, plain(data.head.lead), ...data.body.map(md)].filter(Boolean).join('\n\n')

const BTN = 'inline-flex h-32 items-center gap-8 border border-foreground/15 bg-background text-accent-xs text-foreground-muted transition-colors duration-400 ease-power3-out hover:border-foreground/30 hover:text-foreground'
const ITEM = 'flex w-full items-center gap-10 px-12 py-8 text-left text-accent-xs transition-colors hover:bg-foreground/6'

function CopyPage({ data, menu, path }) {
  const [done, setDone] = useState(false)
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    if (!open) return
    const away = (e) => (e.type === 'keydown' ? e.key === 'Escape' : !box.current.contains(e.target)) && setOpen(false)
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', away)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', away)
    }
  }, [open])
  const copy = () => {
    navigator.clipboard?.writeText(markdown(data))
    setOpen(false)
    setDone(true)
    setTimeout(() => setDone(false), 1500)
  }
  const view = () => {
    setOpen(false)
    window.open(URL.createObjectURL(new Blob([markdown(data)], { type: 'text/plain;charset=utf-8' })), '_blank', 'noopener')
  }
  const ask = `?q=${encodeURIComponent(`Read https://kareergrowth.com${path} and help me with it.`)}`
  return (
    <div ref={box} className="relative inline-flex shrink-0">
      <button type="button" onClick={copy} className={clsx(BTN, 'px-12')}>
        {done ? <CheckIcon size={12} /> : <CopyIcon size={12} weight="fill" />}
        {done ? 'Copied' : 'Copy page'}
      </button>
      {menu && (
        <button type="button" aria-label="More copy options" aria-expanded={open} onClick={() => setOpen(!open)} className={clsx(BTN, '-ml-px w-30 justify-center')}>
          <CaretDownIcon size={12} weight="fill" className={clsx('transition-transform duration-400 ease-power3-out', open && 'rotate-180')} />
        </button>
      )}
      {open && (
        <div className="absolute top-full right-0 z-30 mt-4 w-220 border border-foreground/15 bg-background py-4">
          <button type="button" onClick={copy} className={ITEM}><CopyIcon size={12} />Copy as Markdown</button>
          <button type="button" onClick={view} className={ITEM}><FileMdIcon size={12} />View as Markdown</button>
          <div className="my-4 h-px bg-foreground/10" />
          <a href={`https://claude.ai/new${ask}`} target="_blank" rel="noreferrer" className={ITEM}><ArrowSquareOutIcon size={12} />Open in Claude</a>
          <a href={`https://chatgpt.com/${ask}`} target="_blank" rel="noreferrer" className={ITEM}><ArrowSquareOutIcon size={12} />Open in ChatGPT</a>
        </div>
      )}
    </div>
  )
}

/* ---- integration pages: the tool next to KareerGrowth ---- */
const LOGOS = nav.logos
/** text placeholder in place of a partner logo */
const monogram = (name) => {
  const [a, b] = name.split(/[ .]+/)
  const letters = (b && b !== 'com' ? a[0] + b[0] : a.slice(0, 2)).toUpperCase()
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><text x="48" y="62" font-family="sans-serif" font-size="42" font-weight="700" text-anchor="middle" fill="#111">${letters}</text></svg>`)}`
}

function Versus({ logos, path }) {
  const at = LOGOS.findIndex((l) => l.href === path)
  const around = (offset) => LOGOS[(at + offset + LOGOS.length * 2) % LOGOS.length]
  const side = (dir) =>
    Array.from({ length: 5 }, (_, i) => (dir < 0 ? -(5 - i) : i + 1)).map((o) => {
      const l = around(o)
      return (
        <a key={o} href={l.href} aria-label={l.title} className="flex size-56 shrink-0 items-center justify-center bg-white opacity-[var(--fade)] lg:size-64 transition-opacity duration-300 hover:opacity-100" style={{ '--fade': 0.55 - Math.abs(o) * 0.06 }}>
          <img src={monogram(l.title)} alt="" className="max-h-1/2 max-w-1/2 object-contain grayscale" />
        </a>
      )
    })
  return (
    <div className="mt-12 flex h-220 items-center justify-center overflow-hidden border border-foreground/10 bg-foreground/3 lg:h-280">
      <div className="flex items-center justify-center gap-12 [mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)] lg:gap-16">
        {side(-1)}
        <div className="flex items-center gap-16 px-4 lg:gap-24 lg:px-8">
          <span className="flex size-88 shrink-0 items-center justify-center bg-white opacity-55 lg:size-112">
            <img src={logos.cur} alt={logos.name} className="max-h-1/2 max-w-1/2 object-contain grayscale" />
          </span>
          <span className="text-body text-foreground-muted">+</span>
          <span className="flex size-88 shrink-0 items-center justify-center bg-white text-ink lg:size-112">
            <LogoMark className="h-22 w-auto lg:h-28" />
          </span>
        </div>
        {side(1)}
      </div>
    </div>
  )
}

function Facts({ facts, grid }) {
  return (
    <dl className={clsx('flex flex-col text-body-sm', grid ? 'mt-32' : 'mt-24 max-w-480')}>
      {facts.map(([k, v]) => (
        <div key={k} className={clsx('border-b border-foreground/15 py-10 last:border-b-0', grid ? 'flex flex-col gap-4 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-16' : 'flex items-baseline justify-between gap-24')}>
          <dt className="shrink-0 whitespace-nowrap text-foreground-muted">{k}</dt>
          <dd className={clsx('min-w-0', !grid && 'text-right')}>
            {Array.isArray(v) && v.every((p) => p.a) ? (
              <span className="inline-flex flex-wrap justify-end gap-x-10">
                <Inline c={v} />
              </span>
            ) : (
              <Inline c={v} />
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function ArticleHeader({ data, path }) {
  const h = data.head
  const media = h.picker || h.fig || h.card
  const listed = nav.alternatives.some((a) => a[1] === path)
  return (
    <header className="flex min-w-0 flex-col">
      <div className="flex items-center justify-between gap-16">
        {h.crumbs.length ? (
          <nav aria-label="Breadcrumb" className="min-w-0 text-mono-sm text-foreground-muted">
            <ol className="flex flex-wrap items-center gap-x-10 gap-y-6">
              {h.crumbs.map(([label, href], i) => (
                <li key={label} className="flex items-center gap-x-10">
                  {i > 0 && <CaretRightIcon size={8} weight="fill" className="text-foreground-muted/60" />}
                  {href ? <a href={href} className="transition-colors duration-400 hover:text-foreground">{label}</a> : <span className="text-foreground">{label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        ) : <span />}
        {h.copy > 0 && <CopyPage data={data} menu={h.copy > 1} path={path} />}
      </div>
      {h.logos && listed && <Versus logos={h.logos} path={path} />}
      <div className={clsx(h.logos ? 'mt-32' : 'mt-12', media && 'grid gap-32 lg:grid-cols-2 lg:items-start')}>
        <div className="flex min-w-0 flex-col">
          <h1 className="text-h2 break-words">{h.h1}</h1>
          {h.lead && <p className={clsx('mt-16 text-body break-words text-foreground-reading', !h.logos && 'max-w-[64ch]')}><Inline c={h.lead} /></p>}
          {h.actions && (
            <div className="mt-24 flex flex-wrap items-center gap-x-24 gap-y-12">
              <Button href="/animations" size="sm">Explore the product</Button>
              <a href="/pricing" className="text-link text-body-sm">See pricing</a>
            </div>
          )}
          {h.facts && <Facts facts={h.facts} grid={h.factsGrid} />}
          {h.updated && <p className="mt-16 text-accent-xs text-foreground-muted">{h.updated}</p>}
          {h.after && <div className="mt-24 flex flex-col gap-24"><Blocks list={h.after} /></div>}
        </div>
        {media && (
          <div className="min-w-0">
            {h.picker ? (
              <Picker key={path} lines={h.picker} name={path} />
            ) : h.card ? (
              <MediaCard item={getItem(h.card.href.split('/').pop())} href={h.card.href} cover={h.card.img} title={h.card.title} meta={h.card.cat} chip={h.card.chip} badges={[]} />
            ) : (
              <div data-iso-host className="flex h-200 items-center justify-center border border-foreground/10 px-24 py-20 lg:h-220">
                <div className="h-full w-full max-w-420">
                  <Figure name={path} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {h.email && (
        <div className="mt-48">
          <EmailBox title={h.email.title} text={h.email.text} />
        </div>
      )}
    </header>
  )
}
