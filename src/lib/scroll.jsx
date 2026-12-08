import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from './gsap'
import { reducedMotion } from './motion'

let lenis = null
let locks = 0
export const getLenis = () => lenis

/** target: number, element or selector. opts are Lenis scrollTo options (offset, duration, immediate) */
export function scrollToTarget(target, opts = {}) {
  if (lenis) {
    lenis.resize() // its limit is stale right after a route change
    return lenis.scrollTo(target, { force: true, ...opts })
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target
  const y = typeof el === 'number' ? el : el ? el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(el).scrollMarginTop) + (opts.offset || 0) : 0
  window.scrollTo(0, y)
}

/** lock page scroll (menus, sheets, dialogs). Returns the unlock function, so: useEffect(() => open ? lockScroll() : undefined, [open]) */
export function lockScroll() {
  locks++
  document.documentElement.classList.add('scroll-locked')
  lenis?.stop()
  let done = false
  return () => {
    if (done) return
    done = true
    if (--locks > 0) return
    document.documentElement.classList.remove('scroll-locked')
    lenis?.start()
  }
}

const APP = /^\/(animations|learn|patterns|compare|alternatives|tools|docs|developers|changelog|whats-new|roadmap|showcase\/)/

export function SmoothScroll({ children }) {
  const { pathname } = useLocation()
  const lerp = APP.test(pathname) ? 0.5 : 0.2

  useEffect(() => {
    if (reducedMotion()) return
    lenis = new Lenis({ lerp, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 2, autoRaf: false })
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', ScrollTrigger.update)
    if (locks > 0) lenis.stop()
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenis = null
    }
  }, [lerp])

  // lazy chunks and images change the page height: keep trigger positions right
  useEffect(() => {
    let t
    let height = 0
    const ro = new ResizeObserver(([e]) => {
      if (Math.abs(e.contentRect.height - height) < 2) return
      height = e.contentRect.height
      clearTimeout(t)
      t = setTimeout(() => {
        lenis?.resize()
        ScrollTrigger.refresh()
      }, 150)
    })
    ro.observe(document.body)
    return () => {
      clearTimeout(t)
      ro.disconnect()
    }
  }, [])

  return children
}
