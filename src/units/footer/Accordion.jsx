import { useId, useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

export function Accordion({ title, children }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const timeline = useRef(null)
  const id = useId()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      timeline.current = gsap
        .timeline({ paused: true, defaults: { duration: 0.5, ease: 'expo.inOut' } })
        .fromTo(q('[data-panel]'), { height: 0 }, { height: 'auto' }, 0)
        .to(q('svg'), { rotation: -180 }, 0)
        .to(q('[data-bar]'), { opacity: 0, duration: 0.25, ease: 'power2.inOut' }, 0.1)
    },
    { scope: root },
  )

  const toggle = () => {
    const tl = timeline.current
    setOpen(!open)
    if (reducedMotion()) return tl.progress(open ? 0 : 1)
    if (open) tl.reverse()
    else tl.play()
  }

  return (
    <div ref={root} className="border-b border-foreground/10 last:border-b-0">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={toggle} className="flex w-full items-center justify-between gap-16 py-20 text-left">
        <span className="text-mono-sm">{title}</span>
        <svg className="size-12 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true">
          <path data-bar d="M8 1V15" />
          <path d="M1 8H15" />
        </svg>
      </button>
      <div id={id} data-panel inert={!open} className="h-0 overflow-hidden">
        <div className="pb-20">{children}</div>
      </div>
    </div>
  )
}
