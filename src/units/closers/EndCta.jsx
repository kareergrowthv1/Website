// Closing call to action framed by slowly turning rings of component covers.
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { Button, FadeUp, HeadingWipe, LineReveal } from '../../components'
import { reducedMotion, useInView } from '../../lib/motion'
import { getItem } from '../../data/items'

const words = (s) => s.split(' ')
const HOME_SLUGS = words('card-fan project-wheel circular-slider scroll-mesh-bend photo-stack-gallery crossover-text step-wipe scatter-cluster stacking-cards torn-paper-transition process-list')
const PAGE_SLUGS = words(
  'paragraph-indent shape-reveal bubble-tabs card-transition word-stream crossover-text split-reveal preview-menu jiggly-button wipe-transition bend-slider section-stack color-shift mask-slider focus-tiles ' +
    'depth-stack image-handoff shape-stretch morph-gap horizon-gradient condensation card-expand pixel-wipe word-split-expand arc-carousel alternating-timeline dappled-light image-tabs hover-image-headline photo-pile',
)

// side column width of the 12-col container: every ring size derives from it
const G = '(max(32px, (100vw - 1920px) / 2) + 3 * (min(1920px, 100vw - 64px) - 264px) / 12 + 16px)'
const SIDE_R = `calc(${G} * var(--ring-overshoot) / 1.1)`
const SHIFT = `${G} * (var(--ring-overshoot) - 1 + var(--ring-push))`
const MOBILE_D = '(min(95vw, 480px) + 64px)'

function Ring({ side, covers, load }) {
  const center = side === 'center'
  const count = center ? 12 : 24
  const radius = center ? `calc(${MOBILE_D} / 2)` : SIDE_R
  const width = center ? `calc(${MOBILE_D} * 0.13)` : `calc(${SIDE_R} * 0.32)`
  const place = center
    ? { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }
    : side === 'left'
      ? { left: 0, top: '50%', transform: `translate(calc(-50% - ${SHIFT}), -50%)` }
      : { right: 0, top: '50%', transform: `translate(calc(50% + ${SHIFT}), -50%)` }

  return (
    <div
      aria-hidden="true"
      className={clsx('pointer-events-none absolute', center ? 'opacity-40 sm:hidden' : 'hidden sm:block')}
      style={{ width: `calc(${radius} * 2)`, height: `calc(${radius} * 2)`, ...place }}
    >
      <div data-ring className="relative h-full w-full">
        {Array.from({ length: count }, (_, i) => {
          const a = (360 / count) * i
          const turn = center ? -a : side === 'left' ? -90 : -270
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2"
              style={{
                width,
                height: `calc(${width} * 0.625)`,
                marginLeft: `calc(${width} / -2)`,
                marginTop: `calc(${width} * -0.3125)`,
                transform: `rotate(${a}deg) translateY(calc(${radius} * -1)) rotate(${turn}deg)`,
              }}
            >
              <div data-face={center ? '' : undefined} className="h-full w-full bg-foreground/6">
                {load && <img src={covers[i % covers.length]} alt="" decoding="async" className="block h-full w-full object-cover" />}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function EndCta({ title, text, eyebrow, actions, minimal = false, slugs }) {
  const ref = useRef(null)
  const near = useInView(ref, '25%')
  const [load, setLoad] = useState(false)
  const spins = useRef([])

  if (near && !load) setLoad(true)

  useEffect(() => {
    if (reducedMotion()) return
    const spin = (el, to) => el.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${to}deg)` }], { duration: 90000, iterations: Infinity })
    spins.current = [
      ...[...ref.current.querySelectorAll('[data-ring]')].map((el) => spin(el, 360)),
      ...[...ref.current.querySelectorAll('[data-face]')].map((el) => spin(el, -360)),
    ]
    spins.current.forEach((a) => a.pause())
    return () => spins.current.forEach((a) => a.cancel())
  }, [])

  useEffect(() => {
    spins.current.forEach((a) => (near ? a.play() : a.pause()))
  }, [near])

  const home = title === undefined
  const heading = title ?? 'Give your next hire\na smarter start.'
  const body = text ?? (home ? 'AI-powered hiring, assessment, and career growth for recruiters, colleges, and candidates.' : null)
  const covers = (slugs ?? (home ? HOME_SLUGS : PAGE_SLUGS)).map((s) => getItem(s)?.cover).filter(Boolean)
  const half = Math.ceil(covers.length / 2)

  return (
    <section
      ref={ref}
      data-theme="dark"
      className={clsx(
        'relative flex items-center overflow-x-clip [--ring-overshoot:1] [--ring-push:0.3] [clip-path:inset(-40vh_0_-100vh_0)] max-[1800px]:[--ring-overshoot:1.2] max-[1800px]:[--ring-push:0.15]',
        minimal ? 'min-h-[50vh]' : 'min-h-[66vh]',
      )}
    >
      <Ring side="left" covers={covers.slice(0, half)} load={load} />
      <Ring side="right" covers={covers.slice(half)} load={load} />
      <Ring side="center" covers={covers} load={load} />
      <div className={clsx('wrap relative py-128', minimal ? 'lg:py-160' : 'lg:py-200')}>
        <div className="grid grid-cols-12 gap-x-24">
          <div className="col-span-12 flex flex-col items-center gap-32 text-center lg:col-span-6 lg:col-start-4">
            {eyebrow && <p className="text-mono-sm text-foreground-muted">{eyebrow}</p>}
            <HeadingWipe key={heading} trigger={ref} start="top 85%" text={heading} className={minimal ? 'text-h1' : 'max-w-[18ch] text-h2'} />
            {body && (
              <LineReveal key={body} trigger={ref} start="top 85%" delay={0.2} className={clsx('text-foreground-muted', minimal ? 'max-w-[44ch] text-sub' : 'max-w-[44ch] text-body')}>
                {body}
              </LineReveal>
            )}
            <FadeUp trigger={ref} delay={0.2} className="mt-8 flex flex-wrap items-center justify-center gap-12">
              {actions ?? (
                <>
                  <Button href="/contact">Book a demo</Button>
                  <Button href="https://candidate.kareergrowth.com/login" theme="surface">
                    Get started
                  </Button>
                </>
              )}
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}
