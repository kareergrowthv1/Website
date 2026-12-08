// Desktop (>=1024) dropdown panels.
import { useLayoutEffect, useRef, useState } from 'react'
import { LazyVideo, NavLink } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { NAV } from './data'

const PANELS = NAV.filter((n) => n.cols)
export const NewChip = () => <span className="ml-8 inline-block bg-brand px-6 py-2 align-middle text-accent-2xs text-black">New</span>

function Featured({ f, active, seen }) {
  const media = 'size-full object-cover transition-transform duration-300 ease-expo-out motion-safe:group-hover:scale-[1.04]'
  return (
    <a href={f.href} className="group flex flex-col gap-12">
      <div className="aspect-[16/10] w-full overflow-hidden bg-background-muted">
        {f.video ? (
          <LazyVideo src={f.video} poster={f.poster} active={active} className={media} />
        ) : (
          seen && <img src={reducedMotion() ? f.still : f.image} alt="" className={media} />
        )}
      </div>
      <div className="flex flex-col gap-4">
        {f.eyebrow && <p className="text-mono-sm text-foreground-muted">{f.eyebrow}</p>}
        <p className="text-body-sm underline decoration-transparent underline-offset-4 transition-colors duration-200 ease-expo-out group-hover:decoration-foreground/40">{f.title}</p>
      </div>
    </a>
  )
}

/** menu: label of the open panel or null. onShown(bool) drives the header's "open" state. navRef: for column alignment */
export function useMega({ menu, navRef, onShown, onEnter, onLeave, onClose }) {
  const box = useRef(null)
  const scrim = useRef(null)
  const groups = useRef({})
  const prev = useRef(null)
  const [seen, setSeen] = useState(false)

  // line the link columns up under the nav labels
  const align = (item) => {
    const wrap = groups.current[item.label].querySelector('[data-mm-cols]')
    const items = navRef.current.children
    const navLeft = navRef.current.getBoundingClientRect().left
    let x = wrap.getBoundingClientRect().left
    ;[...wrap.children].forEach((col, i) => {
      const target = navLeft + items[item.slots[i]].offsetLeft + 12
      const gap = Math.max(i ? 24 : 0, target - x)
      col.style.marginLeft = `${gap}px`
      x += gap + col.offsetWidth
    })
  }

  useLayoutEffect(() => {
    const from = prev.current
    prev.current = menu
    if (from === menu) return
    const k = reducedMotion() ? 0 : 1
    const all = Object.values(groups.current)
    const blocks = (g) => g.querySelectorAll('[data-mm-reveal]')

    if (!menu) {
      gsap.to(all, { autoAlpha: 0, duration: 0.15 * k, ease: 'power2.out', overwrite: true })
      gsap.to(box.current, {
        height: 0,
        duration: 0.3 * k,
        ease: 'expo.out',
        overwrite: true,
        onUpdate() {
          if (this.ratio >= 0.9) onShown(false)
        },
        onComplete: () => onShown(false),
      })
      gsap.to(scrim.current, { autoAlpha: 0, duration: 0.3 * k, ease: 'expo.out', overwrite: true })
      return
    }

    setSeen(true)
    onShown(true)
    const item = PANELS.find((p) => p.label === menu)
    const g = groups.current[menu]
    gsap.set(g, { x: 0 }) // measure without the slide offset
    align(item)
    const dir = from ? Math.sign(PANELS.indexOf(item) - PANELS.findIndex((p) => p.label === from)) : 0
    // close can interrupt a switch, so hide every other group, sliding only the one we leave
    all.forEach((other) => {
      if (other === g) return
      const leaving = other === groups.current[from]
      gsap.to(other, { autoAlpha: 0, x: leaving ? -16 * dir : 0, duration: (leaving ? 0.2 : 0) * k, ease: 'power2.out', overwrite: true })
    })
    gsap.set(g, { autoAlpha: 1, overwrite: true })
    gsap.fromTo(
      blocks(g),
      { autoAlpha: 0, x: 24 * dir, y: from ? 0 : 16 },
      { autoAlpha: 1, x: 0, y: 0, duration: (from ? 0.4 : 0.45) * k, ease: 'expo.out', stagger: (from ? 0.03 : 0.04) * k, delay: (from ? 0.06 : 0.04) * k, overwrite: true },
    )
    gsap.to(box.current, { height: g.offsetHeight, duration: (from ? 0.4 : 0.45) * k, ease: 'expo.out', overwrite: true })
    gsap.to(scrim.current, { autoAlpha: 1, duration: 0.4 * k, ease: 'expo.out', overwrite: true })
  }, [menu])

  useLayoutEffect(() => {
    if (!menu) return
    const onResize = () => {
      align(PANELS.find((p) => p.label === menu))
      gsap.set(box.current, { height: groups.current[menu].offsetHeight })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [menu])

  return {
    scrim: <div ref={scrim} aria-hidden="true" onClick={onClose} className="invisible fixed inset-0 z-50 bg-[#0a0a0a]/25 opacity-0 backdrop-blur-[4px] max-lg:hidden" />,
    panel: (
      <div className="absolute inset-x-0 top-full mt-8 max-lg:hidden">
        <div className="hd-open">
          <div ref={box} onPointerEnter={onEnter} onPointerLeave={onLeave} className="relative h-0 overflow-hidden bg-surface" style={{ pointerEvents: menu ? 'auto' : 'none' }}>
            {PANELS.map((p) => (
              <div key={p.label} ref={(el) => void (el ? (groups.current[p.label] = el) : null)} inert={menu !== p.label} className="invisible absolute inset-x-0 top-0 px-(--op) opacity-0">
                <div className="grid grid-cols-12 gap-x-16 py-32">
                  <div data-mm-reveal className="col-span-3 flex flex-col gap-16">
                    <p className="text-h4">{p.title}</p>
                    <p className="text-body-sm text-foreground-muted">{p.text}</p>
                    <NavLink href={p.cta[1]} onClick={onClose} className="-mx-12 w-fit text-mono-sm">
                      {p.cta[0]}
                    </NavLink>
                  </div>
                  <div data-mm-cols className="col-span-5 col-start-4 flex items-start">
                    {p.cols.map(([title, links]) => (
                      <div key={title} data-mm-reveal className="flex shrink-0 flex-col items-start">
                        <span className="mb-8 text-mono-sm text-foreground-muted">{title}</span>
                        {links.map(([label, href, isNew]) => (
                          <NavLink key={label} href={href} onClick={onClose} className="-mx-12 text-body-sm">
                            {label}
                            {isNew && <NewChip />}
                          </NavLink>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div data-mm-reveal className="col-span-3 col-start-10">
                    <Featured f={p.featured} active={menu === p.label} seen={seen} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  }
}
