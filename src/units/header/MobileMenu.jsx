// <1024 panel: wipes open under the bar; one accordion group open at a time.
import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { Button } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { NAV } from './data'
import { NewChip } from './Mega'

function Row({ i, open, children }) {
  return (
    <div
      className={clsx(
        'transition-[opacity,translate] duration-300 ease-expo-out motion-reduce:translate-y-0 motion-reduce:transition-none',
        open ? 'opacity-100' : 'translate-y-8 opacity-0',
      )}
      style={{ transitionDelay: open ? `${120 + i * 30}ms` : '0ms' }}
    >
      {children}
    </div>
  )
}

const ROW = 'text-h4 w-full border-b border-border-muted py-16'

function Group({ item, open, onToggle }) {
  const scramble = (el) => {
    if (reducedMotion()) return
    gsap.to(el, { duration: 0.5, scrambleText: { text: item.label, chars: 'upperAndLowerCase', oldClass: 'text-brand' }, overwrite: true })
  }
  return (
    <div className="border-b border-border-muted">
      <button
        type="button"
        aria-expanded={open}
        onClick={(e) => {
          if (!open) scramble(e.currentTarget.firstElementChild)
          onToggle()
        }}
        className="text-h4 flex w-full items-center justify-between py-16"
      >
        <span>{item.label}</span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true" className={clsx('size-14 shrink-0 transition-[rotate] duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)]', open && '-rotate-180')}>
          <path d="M8 1V15" className={clsx('transition-opacity duration-[350ms]', open && 'opacity-0')} />
          <path d="M1 8H15" />
        </svg>
      </button>
      <div className="hd-collapse" data-open={open} inert={!open}>
        <div>
          <div className="flex flex-col pb-16">
            {item.cols.flatMap(([, links]) => links).map(([label, href, isNew]) => (
              <a key={label} href={href} className="text-body py-8 text-foreground-muted transition-colors hover:text-foreground">
                {label}
                {isNew && <NewChip />}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function MobileMenu({ open, onClose }) {
  const [group, setGroup] = useState(null)
  useEffect(() => {
    if (!open) setGroup(null)
  }, [open])

  return (
    <div className="absolute inset-x-0 top-full lg:hidden">
      <div className="hd-open">
        <div id="mobile-menu" className="hd-collapse" data-open={open} inert={!open} style={{ pointerEvents: open ? 'auto' : 'none' }}>
          <div>
            <div data-lenis-prevent className="h-[calc(100svh-104px)] overflow-y-auto overscroll-contain bg-surface" onClick={(e) => e.target.closest('a') && onClose()}>
              <div className="flex min-h-full flex-col px-16 pt-8 pb-24">
                {NAV.map((item, i) => (
                  <Row key={item.label} i={i} open={open}>
                    {item.cols ? (
                      <Group item={item} open={group === item.label} onToggle={() => setGroup(group === item.label ? null : item.label)} />
                    ) : (
                      <a href={item.href} className={clsx(ROW, 'block')}>
                        {item.label}
                      </a>
                    )}
                  </Row>
                ))}
                <div className="mt-auto flex items-center justify-between gap-20 pt-32">
                  <a href="https://candidate.kareergrowth.com/login" className="text-body py-12 text-foreground-muted">
                    Login
                  </a>
                  <Button href="/contact" size="sm">
                    Book a demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
