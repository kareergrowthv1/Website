// Tilted wall of covers: each column drifts at its own speed plus its own scroll factor.
import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import { gsap } from '../../lib/gsap'
import { reducedMotion, useInView } from '../../lib/motion'
import { getItem } from '../../data/items'

const POOL = (
  'gooey-preloader hover-index diagonal-gallery floating-navbar stacking-cards echo-headline rotating-words magnetic-tag-cloud elastic-divider process-rail split-flap-board ' +
  'pricing ascii-overlay feature-dialog curtain-slider scale-slider image-fly-in multi-level-drawer-menu dual-scramble accordion text-reveal'
).split(' ')
const SPEED = [25, 18, 26, 14, 30, 20, 24, 16, 28, 22, 17] // px per second
const FACTOR = [0.18, 0.12, 0.22, 0.08, 0.3, 0.16, 0.26, 0.1, 0.2, 0.14, 0.24] // of scrollY
const PERIOD = 6 * ((260 * 804) / 1280 + 16)

export function TileWall({ className }) {
  const ref = useRef(null)
  const time = useRef(0)
  const inView = useInView(ref, '200px')

  useEffect(() => {
    const columns = ref.current.querySelectorAll('[data-column]')
    const place = () => columns.forEach((c, i) => (c.style.transform = `translate3d(0, ${-((time.current * SPEED[i] + window.scrollY * FACTOR[i]) % PERIOD)}px, 0)`))
    if (reducedMotion() || !inView) return
    const tick = (_, delta) => {
      time.current += delta / 1000
      place()
    }
    place()
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [inView])

  return (
    <div ref={ref} aria-hidden="true" className={clsx('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 -rotate-15 gap-16">
        {SPEED.map((_, k) => (
          <div key={k} data-column className="flex w-[260px] shrink-0 flex-col gap-16">
            {Array.from({ length: 24 }, (_, j) => (
              <div key={j} className="relative aspect-[1280/804] w-full overflow-hidden bg-surface">
                <img src={getItem(POOL[(3 * k + (j % 6)) % POOL.length])?.cover} alt="" loading="lazy" draggable="false" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-background/80" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,transparent_35%,transparent_65%,var(--background)_100%)]" />
    </div>
  )
}
