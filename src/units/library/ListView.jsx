import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { badgeClass, categoryLabel } from './MediaCard'

const W = 240
const H = 150

/** cover preview that follows the mouse over [data-cover] rows */
function useCursorPreview(list, box) {
  useEffect(() => {
    const el = list.current
    const preview = box.current
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    gsap.set(preview, { autoAlpha: 0, scale: 0.6 })
    const toX = gsap.quickTo(preview, 'x', { duration: 0.5, ease: 'power3.out' })
    const toY = gsap.quickTo(preview, 'y', { duration: 0.5, ease: 'power3.out' })
    let pointer = null
    let current = null
    let z = 0

    const hide = () => {
      if (!current) return
      current = null
      gsap.to(preview, { autoAlpha: 0, scale: 0.6, duration: 0.25, ease: 'power2.out', overwrite: 'auto', onComplete: () => preview.replaceChildren() })
    }
    const show = (src) => {
      const x = pointer.x + 24
      const y = pointer.y - H / 2
      if (!current) {
        // start at the pointer: no fly-in
        toX(x, x)
        toY(y, y)
        gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', overwrite: 'auto' })
      } else {
        toX(x)
        toY(y)
      }
      if (src === current) return
      current = src
      const prev = preview.lastElementChild
      const img = new Image()
      img.src = src
      img.alt = ''
      img.className = 'absolute inset-0 size-full object-cover'
      img.style.zIndex = ++z
      preview.append(img)
      while (preview.children.length > 4) preview.firstElementChild.remove()
      if (prev) {
        gsap.to(prev, { filter: 'brightness(0.7)', duration: 0.5, ease: 'power3.out' })
        gsap.fromTo(img, { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power3.out' })
      }
    }
    const hit = (target) => {
      const row = target?.closest?.('[data-cover]')
      if (row && el.contains(row)) show(row.dataset.cover)
      else hide()
    }
    const move = (e) => {
      pointer = { x: e.clientX, y: e.clientY }
      hit(e.target)
    }
    const scroll = () => pointer && hit(document.elementFromPoint(pointer.x, pointer.y))
    const leave = () => {
      pointer = null
      hide()
    }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', scroll)
      gsap.killTweensOf(preview)
      preview.replaceChildren()
    }
  }, [])
}

export function ListView({ items, tile }) {
  const list = useRef(null)
  const box = useRef(null)
  useCursorPreview(list, box)

  return (
    <>
      <div ref={list} className="border-t">
        {items.map((item, i) => (
          <div key={item.slug} {...tile(i)}>
            <a
              href={`/animations/${item.slug}`}
              data-cover={item.cover}
              className="group grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-16 border-b px-16 py-20 transition-colors duration-400 ease-expo-out hover:bg-foreground/5 sm:grid-cols-[32px_minmax(0,1fr)_240px_8rem_32px]"
            >
              <span className="text-accent-xs text-foreground-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="truncate text-h5">{item.title}</span>
              <span className="flex gap-8 max-sm:hidden">
                {item.badges.map((b) => (
                  <span key={b} className={clsx(badgeClass(b), 'py-4')}>{b}</span>
                ))}
              </span>
              <span className="text-accent-xs text-foreground-muted">{categoryLabel(item.category)}</span>
              <ArrowUpRightIcon size={16} weight="fill" aria-hidden="true" className="text-foreground-muted opacity-0 transition-opacity duration-400 ease-expo-out group-hover:opacity-100 max-sm:hidden" />
            </a>
          </div>
        ))}
      </div>
      <div ref={box} aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 z-50 overflow-hidden" style={{ width: W, height: H }} />
    </>
  )
}
