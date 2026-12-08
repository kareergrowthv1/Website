// Page-level overlays of the kit detail pages: cursor-follow preview, buy bar, starter-pack prompt.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from '@phosphor-icons/react'
import { Button, EmailForm } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion, useInView, useMediaQuery } from '../../lib/motion'
import { lockScroll } from '../../lib/scroll'

const SHUT = 'inset(50% 50% 50% 50%)'
const OPEN = 'inset(0% 0% 0% 0%)'

/** a 320px clip that trails the cursor while it is over a [data-hfp-index] row inside containerRef */
export function HoverPreview({ containerRef, items }) {
  const box = useRef(null)
  const near = useInView(containerRef, '0px')
  const hover = useMediaQuery('(hover: hover)')
  const enabled = hover && !reducedMotion()

  useEffect(() => {
    if (!enabled) return
    const host = containerRef.current
    const el = box.current
    const videos = [...el.querySelectorAll('video')]
    gsap.set(el, { opacity: 0, scale: 0.5 })
    gsap.set(videos, { clipPath: SHUT })
    const toX = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
    const toY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
    let current = -1
    let layer = 0
    let point = null

    const hide = () => {
      if (current < 0) return
      current = -1
      gsap.to(el, {
        opacity: 0,
        scale: 0.6,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => {
          videos.forEach((v) => v.pause())
          gsap.set(videos, { clipPath: SHUT, filter: 'brightness(1)', zIndex: 0 })
          layer = 0
        },
      })
    }
    const show = (i) => {
      if (i === current) return
      const x = point.x + 24
      const y = point.y - el.offsetHeight / 2
      if (current < 0) {
        gsap.set(el, { x, y })
        gsap.fromTo(el, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', overwrite: 'auto' })
      } else {
        videos[current].pause()
        gsap.to(videos[current], { filter: 'brightness(0.7)', duration: 0.5, ease: 'power3.out' })
      }
      current = i
      const v = videos[i]
      gsap.set(v, { zIndex: ++layer, filter: 'brightness(1)' })
      gsap.fromTo(v, { clipPath: SHUT }, { clipPath: OPEN, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
      v.currentTime = 0
      v.play().catch(() => {})
    }
    const check = () => {
      if (!point) return
      const row = document.elementFromPoint(point.x, point.y)?.closest('[data-hfp-index]')
      if (row && host.contains(row)) show(Number(row.dataset.hfpIndex))
      else hide()
      toX(point.x + 24)
      toY(point.y - el.offsetHeight / 2)
    }
    const move = (e) => {
      point = { x: e.clientX, y: e.clientY }
      check()
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', check, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', check)
      gsap.killTweensOf([el, ...videos])
    }
  }, [enabled])

  if (!enabled) return null
  return createPortal(
    <div ref={box} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-50 aspect-[16/10] w-320 overflow-hidden bg-[#141314] opacity-0">
      {items.map((i) => (
        <video key={i.slug} src={near ? i.video : undefined} poster={i.cover} muted loop playsInline preload="metadata" className="absolute inset-0 size-full object-cover [clip-path:inset(50%)]" />
      ))}
    </div>,
    document.body,
  )
}

/** slides up whenever no [data-buybar-hide] block (or the footer) is on screen */
export function BuyBar({ name }) {
  const bar = useRef(null)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    const seen = new Set()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      setHidden(seen.size > 0)
    })
    // the footer is lazy: look again after it has had time to mount
    const observe = () => document.querySelectorAll('[data-buybar-hide], footer').forEach((el) => io.observe(el))
    observe()
    const late = setTimeout(observe, 1500)
    gsap.set(bar.current, { yPercent: 250 })
    return () => {
      clearTimeout(late)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    gsap.to(bar.current, { yPercent: hidden ? 250 : 0, duration: reducedMotion() ? 0 : 0.3, ease: 'expo.out', overwrite: true })
  }, [hidden])

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-10 flex justify-center px-16 lg:bottom-32">
      <div ref={bar} data-theme="dark" data-buybar inert={hidden} className="pointer-events-auto flex w-full items-center justify-between gap-16 border border-foreground/15 bg-surface! px-16 py-12 lg:w-auto lg:justify-start">
        <div className="flex flex-col">
          <span className="text-mono-sm">{name}</span>
          <span className="text-body-sm text-foreground-muted">
            -- <s>--</s>
          </span>
        </div>
        <span aria-hidden="true" className="h-32 w-px bg-foreground/15 max-lg:hidden" />
        <Button href="/contact" size="sm">Book a demo</Button>
      </div>
    </div>,
    document.body,
  )
}

/** shown once, 30s after arriving. The form is inert. */
export function StarterPrompt({ storageKey, kit }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (localStorage.getItem(storageKey)) return
    const id = setTimeout(() => setOpen(true), 30000)
    return () => clearTimeout(id)
  }, [storageKey])

  const close = () => {
    localStorage.setItem(storageKey, '1')
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    const key = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', key)
    return () => {
      unlock()
      window.removeEventListener('keydown', key)
    }
  }, [open])

  if (!open) return null
  return createPortal(
    <div onClick={(e) => e.target === e.currentTarget && close()} className="fixed inset-0 z-[310] flex items-center justify-center bg-black/40 p-16 backdrop-blur-md">
      <div role="dialog" aria-modal="true" aria-label="Get started" data-theme="dark" data-lenis-prevent className="relative flex max-h-[90vh] w-full max-w-560 flex-col gap-16 overflow-y-auto border border-foreground/15 p-32 lg:p-40">
        <button type="button" autoFocus aria-label="Close" onClick={close} className="absolute top-16 right-16 flex size-40 items-center justify-center border border-foreground/15 transition-colors hover:border-brand">
          <X size={16} />
        </button>
        <p className="text-mono-sm text-foreground-muted">Get started</p>
        <p className="max-w-420 text-h4 font-bold">Not ready for a full suite? Start with candidate tools.</p>
        <p className="max-w-420 text-body text-foreground-muted">
          {`Resume studio, mock interviews and job search - the same platform behind ${kit}. Leave your email and we will write to you.`}
        </p>
        <EmailForm button="Send it to me" />
      </div>
    </div>,
    document.body,
  )
}
