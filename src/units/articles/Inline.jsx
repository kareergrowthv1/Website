import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { terms } from './data'
import { Figure } from './Figure'

const CHIP = 'bg-foreground/6 px-6 py-1 font-mono text-[0.9em] text-foreground'
const LINK = 'text-foreground underline decoration-foreground/30 underline-offset-[3px] transition-[text-decoration-color] duration-200 hover:decoration-brand'
const DOTTED = 'text-foreground underline decoration-dotted decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:decoration-foreground'

/** glossary link with a hover card (mouse only), closes on scroll */
export function TermLink({ href, className, children }) {
  const [at, setAt] = useState(null)
  const term = terms[href]
  useEffect(() => {
    if (!at) return
    const close = () => setAt(null)
    window.addEventListener('scroll', close, { passive: true })
    return () => window.removeEventListener('scroll', close)
  }, [at])
  const show = (e) => {
    if (e.pointerType !== 'mouse' || !term) return
    const r = e.currentTarget.getBoundingClientRect()
    const below = window.innerHeight - r.bottom > 226
    setAt({ left: Math.max(8, Math.min(r.left, window.innerWidth - 288)), ...(below ? { top: r.bottom + 8 } : { bottom: window.innerHeight - r.top + 8 }) })
  }
  return (
    <>
      <a href={href} className={className} onPointerEnter={show} onPointerLeave={() => setAt(null)}>
        {children}
      </a>
      {at &&
        createPortal(
          <span role="tooltip" data-theme="dark" style={at} className="pointer-events-none fixed z-[310] block w-280 border border-foreground/15 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
            <span className="flex h-96 items-center justify-center border-b border-foreground/10 p-12">
              <Figure name={href} hover={false} />
            </span>
            <span className="flex flex-col gap-4 px-14 py-12">
              <span className="text-body-sm font-medium">{term[0]}</span>
              <span className="line-clamp-3 text-body-sm text-foreground-muted">{term[1]}</span>
            </span>
          </span>,
          document.body,
        )}
    </>
  )
}

/** machine files and app deeplinks stay inert: this replica serves neither */
const INERT = /^(\/(api|\.well-known)\/|\/[\w-]+\.(json|txt|md|xml)$|cursor:)/

export function Inline({ c }) {
  if (c == null) return null
  if (typeof c === 'string') return c
  if (Array.isArray(c)) return c.map((part, i) => <Inline key={i} c={part} />)
  if (c.c != null) return <code className={CHIP}>{c.c}</code>
  if (c.b) return <strong className="font-medium text-foreground"><Inline c={c.b} /></strong>
  if (c.i) return <em><Inline c={c.i} /></em>
  const label = <Inline c={c.k} />
  if (INERT.test(c.a)) return <span className={LINK}>{label}</span>
  const className = c.m ? `${CHIP} underline decoration-dotted decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:decoration-foreground` : c.term ? DOTTED : LINK
  if (c.term) return <TermLink href={c.a} className={className}>{label}</TermLink>
  const external = /^(https?:|mailto:)/.test(c.a)
  return (
    <a href={c.a} className={className} {...(external ? { target: '_blank', rel: 'noreferrer' } : null)}>
      {label}
    </a>
  )
}

export const plain = (c) => (c == null ? '' : typeof c === 'string' ? c : Array.isArray(c) ? c.map(plain).join('') : plain(c.c ?? c.b ?? c.i ?? c.k))
