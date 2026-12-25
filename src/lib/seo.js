import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { HOME, ORIGIN, PAGES } from '../data/seo'

const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value)

/** keeps the head in step with the route; a page's own <title> (React puts it first) still wins */
export function useSeo() {
  const { pathname } = useLocation()
  const first = useRef(pathname)
  useEffect(() => {
    const path = pathname.replace(/(.)\/+$/, '$1')
    const url = ORIGIN + path
    const page = PAGES[path]
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) link = document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'canonical' }))
    link.href = url
    set('meta[property="og:url"]', 'content', url)
    // the built page already carries the right text for the address it was opened on
    if (!page && pathname === first.current) return
    first.current = null
    const { title, description } = page ?? HOME
    const own = document.head.querySelector('title[data-static]')
    if (own) own.textContent = title
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
  }, [pathname])
}
