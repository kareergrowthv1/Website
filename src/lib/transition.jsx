// Page transitions. Units use plain <a href="/path">; clicks are intercepted here (no <Link>).
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { gsap } from './gsap'
import { setPageReady, whenPageReady } from './page'
import { reducedMotion } from './motion'
import { scrollToTarget } from './scroll'

let mounted = null
/** rendered inside the route's Suspense boundary: resolves once the new page is on screen */
export function RouteReady() {
  useEffect(() => {
    mounted?.()
    mounted = null
  }, [])
  return null
}

let go = null
/** programmatic navigation with the same transition as links */
export const transitionTo = (to) => go?.(to)

const APP = /^\/(products|changelog)(\/|$)/
// article pages share one shell: only the column changes, so no cover and no remount
const ARTICLE = /^\/(docs|developers|learn|patterns|compare|integrations|terms|privacy|cookies|legal-notice)(\/|$)/
const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
const routeMounted = () =>
  new Promise((r) => {
    mounted = r
    setTimeout(r, 1500)
  })
const scrollToHash = (hash, opts) => {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (el) scrollToTarget(el.getBoundingClientRect().top + window.scrollY - 96, opts)
}
const tween = (el, vars) => new Promise((r) => gsap.to(el, { ...vars, overwrite: true, onComplete: r }))

export function PageTransition() {
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const cover = useRef(null)
  const busy = useRef(false)
  const here = useRef(pathname)
  here.current = pathname

  useEffect(() => {
    go = async (to, keepScroll) => {
      const url = new URL(to, window.location.href)
      const next = url.pathname + url.search + url.hash
      if (url.pathname === here.current) {
        navigate(next)
        if (url.hash) scrollToHash(url.hash)
        else if (!url.search) scrollToTarget(0)
        return
      }
      if (busy.current) return
      if (ARTICLE.test(here.current) && ARTICLE.test(url.pathname)) {
        navigate(next)
        if (!keepScroll && !url.hash) scrollToTarget(0, { immediate: true })
        return
      }
      if (reducedMotion()) {
        scrollToTarget(0, { immediate: true })
        const ready = routeMounted()
        navigate(next)
        if (url.hash) {
          await ready
          await frames()
          scrollToHash(url.hash, { immediate: true })
        }
        return
      }
      busy.current = true
      const app = APP.test(here.current) && APP.test(url.pathname)
      let el = cover.current
      if (app) el = document.querySelector('[data-transition-content]')
      else el.style.background = '#141314'
      await tween(el, { autoAlpha: app ? 0 : 1, duration: 0.3, ease: app ? 'power4.out' : 'expo.out' })
      setPageReady(false)
      scrollToTarget(0, { immediate: true })
      const ready = routeMounted()
      navigate(next)
      await ready
      await frames()
      if (url.hash) scrollToHash(url.hash, { immediate: true })
      setPageReady(true)
      await tween(el, { autoAlpha: app ? 1 : 0, duration: 0.4, ease: app ? 'power4.out' : 'expo.out' })
      busy.current = false
    }

    // bubble phase: component handlers run first and may preventDefault() to cancel
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a[href]')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname.startsWith('/media/')) return
      e.preventDefault()
      go(a.href, !!a.closest('[data-keep-scroll]'))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate])

  // initial load with a #hash
  useEffect(() => {
    if (hash) return whenPageReady(() => scrollToHash(hash, { immediate: true }))
  }, [])

  return <div ref={cover} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[299] opacity-0" />
}
