import { useEffect, useRef } from 'react'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

/** rows with a cover that follows the mouse (library's ListView is fixed to /animations links) */
export function ListView({ sites, tile }) {
  const list = useRef(null)
  const box = useRef(null)
  const img = useRef(null)

  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = list.current
    const preview = box.current
    gsap.set(preview, { autoAlpha: 0, scale: 0.6 })
    const toX = gsap.quickTo(preview, 'x', { duration: 0.5, ease: 'power3.out' })
    const toY = gsap.quickTo(preview, 'y', { duration: 0.5, ease: 'power3.out' })
    let shown = false
    const hide = () => {
      shown = false
      gsap.to(preview, { autoAlpha: 0, scale: 0.6, duration: 0.25, ease: 'power2.out', overwrite: 'auto' })
    }
    const move = (e) => {
      const row = e.target.closest('[data-cover]')
      if (!row) return hide()
      const x = e.clientX + 24
      const y = e.clientY - 75
      // first appearance starts at the pointer: no fly-in
      toX(x, shown ? undefined : x)
      toY(y, shown ? undefined : y)
      img.current.src = row.dataset.cover
      if (!shown) gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', overwrite: 'auto' })
      shown = true
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', hide)
    window.addEventListener('scroll', hide, { passive: true })
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', hide)
      window.removeEventListener('scroll', hide)
      gsap.killTweensOf(preview)
    }
  }, [])

  return (
    <>
      <div ref={list} className="border-t">
        {sites.map((s, i) => (
          <div key={s.slug} {...tile(i)}>
            <a
              href={s.href}
              data-cover={s.cover}
              className="group grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-16 border-b px-16 py-20 transition-colors duration-400 ease-expo-out hover:bg-foreground/5 sm:grid-cols-[32px_minmax(0,1fr)_240px_8rem_32px]"
            >
              <span aria-hidden="true" className="text-accent-xs text-foreground-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="truncate text-h5">{s.title}</h3>
              <span className="max-sm:hidden" />
              <span className="truncate text-accent-xs text-foreground-muted">{s.industry}</span>
              <span aria-hidden="true" className="flex size-32 items-center justify-center text-foreground-muted opacity-0 transition-opacity duration-400 ease-expo-out group-hover:opacity-100 max-sm:hidden">
                <ArrowUpRightIcon size={16} weight="fill" />
              </span>
            </a>
          </div>
        ))}
      </div>
      <div ref={box} aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 z-50 h-150 w-240 overflow-hidden">
        <img ref={img} alt="" className="size-full object-cover" />
      </div>
    </>
  )
}
