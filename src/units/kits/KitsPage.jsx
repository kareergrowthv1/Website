import { useEffect, useRef, useState } from 'react'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { Button, FadeUp, HeadingWipe, IsoFigure, LineReveal, Section, Segmented } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion, useMediaQuery } from '../../lib/motion'
import { LibraryVsKit } from '../pricing'
import { EndCta, FaqSection } from '../closers'
import { HEROES, MENU_ITEMS, PRELOADERS, SHOWREEL } from './data'
import { kitsFaq } from './faq'

const PANELS = [
  { name: 'Recruiter Suite', line: 'Screening, assessment and ranking, built as one system.', count: '13', users: 'Recruiting teams', href: '/kits/reveal', cover: HEROES[5].cover, video: HEROES[4].video },
  { name: 'College Suite', line: 'Campus drives and placements, built as one system.', count: '10', users: 'Placement cells', href: '/kits/menu', cover: MENU_ITEMS[4].cover, video: SHOWREEL },
]

function Panel({ panel, active, panelRef, onEnter, onTap }) {
  const video = useRef(null)
  useEffect(() => {
    if (active && !reducedMotion()) video.current.play().catch(() => {})
    else video.current.pause()
  }, [active])

  return (
    <article
      ref={panelRef}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onEnter()}
      onClick={(e) => !e.target.closest('a') && onTap()}
      className="relative grid min-h-480 min-w-0 grid-rows-[1fr_auto] overflow-hidden bg-black md:min-h-560 lg:min-h-[max(520px,calc(100svh-280px))] lg:grow lg:basis-0"
    >
      <img src={panel.cover} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-[linear-gradient(transparent_35%,rgb(0_0_0/0.9)_68%,rgb(0_0_0/0.95))]" />
      {/* the preview takes whatever height the copy below leaves free */}
      <div className="relative">
        <div className="absolute inset-x-24 top-24 bottom-0 flex items-center justify-center lg:inset-x-40 lg:top-40">
          <div className="aspect-[16/10] h-full max-h-288 max-w-full">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-black">
              <video ref={video} src={`${panel.video}#t=0.001`} muted loop playsInline preload="metadata" aria-label={`${panel.name} preview`} className="absolute inset-0 size-full object-cover" />
            </div>
          </div>
        </div>
      </div>
      <div className="relative flex flex-col items-start gap-16 p-24 lg:p-40">
        <div className="flex flex-col gap-8">
          <h2 className="text-h3">{panel.name}</h2>
          <p className="max-w-380 text-body text-foreground-muted">{panel.line}</p>
        </div>
        <dl className="w-full max-w-420 text-body-sm">
          {[['Features', panel.count], ['Built for', panel.users], ['Price', '--, price TBC']].map(([term, value]) => (
            <div key={term} className="flex justify-between gap-24 border-b border-foreground/15 py-10 last:border-b-0">
              <dt className="text-foreground-muted">{term}</dt>
              <dd className="text-right">{value}</dd>
            </div>
          ))}
        </dl>
        <Button href={panel.href}>{`See ${panel.name}`}</Button>
      </div>
    </article>
  )
}

function SplitHero() {
  const [active, setActive] = useState(null)
  const panels = useRef([])
  const wide = useMediaQuery('(width >= 1024px)')
  const noHover = useMediaQuery('(hover: none)')

  useEffect(() => {
    if (!wide) {
      gsap.set(panels.current, { clearProps: 'flexGrow' })
      return
    }
    panels.current.forEach((el, i) => gsap.to(el, { flexGrow: active === i ? 1.5 : 1, duration: reducedMotion() ? 0 : 0.45, ease: 'kgInOut', overwrite: true }))
  }, [active, wide])

  return (
    <Section theme="light" className="pt-96 pb-96 lg:pt-112 lg:pb-160">
      <div className="wrap">
        <div data-theme="dark" onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)} className="rail flex gap-12 bg-transparent! [--rail-item:85%] md:flex-col lg:flex-row">
          {PANELS.map((panel, i) => (
            <Panel
              key={panel.name}
              panel={panel}
              active={active === i}
              panelRef={(el) => (panels.current[i] = el)}
              onEnter={() => setActive(i)}
              onTap={() => noHover && setActive(active === i ? null : i)}
            />
          ))}
        </div>
      </div>
      <div className="wrap grid gap-16 pt-32 lg:grid-cols-2 lg:gap-12 lg:pt-40">
        <HeadingWipe as="h1" text={'Assess smarter, hire\nsharper, place faster.'} className="text-h2" />
        <LineReveal className="max-w-550 text-body-lg text-foreground-muted">
          Each Team Suite is a deep, stand-alone AI toolset built around one hiring workflow, for recruiting teams screening talent and colleges placing students.
        </LineReveal>
      </div>
    </Section>
  )
}

const STEP = (12 * Math.PI) / 180

/** kit covers riding a large circle: drag, snap, arrows */
function CoverArc({ items }) {
  const stage = useRef(null)
  const cards = useRef([])
  const api = useRef(null)

  useEffect(() => {
    const el = stage.current
    const n = items.length
    const pos = { p: 0 }
    let target = 0
    let tween, drag
    let width = 0
    let radius = 1

    const render = () => {
      cards.current.slice(0, n).forEach((card, i) => {
        const d = gsap.utils.wrap(-n / 2, n / 2, i - pos.p)
        const a = d * STEP
        card.style.visibility = Math.abs(d) > 3 ? 'hidden' : ''
        card.style.transform = `translate(${radius * Math.sin(a)}px, ${radius * (1 - Math.cos(a))}px) rotate(${a}rad)`
      })
    }
    const go = (to) => {
      target = to
      tween?.kill()
      tween = gsap.to(pos, { p: to, duration: reducedMotion() ? 0 : 0.8, ease: 'kgDrift', onUpdate: render })
    }
    const spacing = () => radius * Math.sin(STEP)
    const down = (e) => {
      if (e.button !== 0 || e.target.closest('button')) return
      tween?.kill()
      el.setPointerCapture(e.pointerId)
      drag = { x: e.clientX, p: pos.p, last: e.clientX, t: e.timeStamp, v: 0 }
    }
    const move = (e) => {
      if (!drag) return
      pos.p = drag.p - (e.clientX - drag.x) / spacing()
      const dt = e.timeStamp - drag.t
      if (dt > 0) drag.v = (e.clientX - drag.last) / dt
      drag.last = e.clientX
      drag.t = e.timeStamp
      render()
    }
    const up = (e) => {
      if (!drag) return
      const v = e.timeStamp - drag.t > 80 ? 0 : drag.v
      drag = null
      go(Math.round(pos.p - gsap.utils.clamp(-3, 3, (v * 220) / spacing())))
    }
    const ro = new ResizeObserver(() => {
      width = el.clientWidth
      const card = width * (width < 768 ? 0.642 : 0.36)
      radius = card * 5.38
      el.style.setProperty('--card', `${card}px`)
      render()
    })
    ro.observe(el)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    api.current = { step: (dir) => go(Math.round(tween?.isActive() ? target : pos.p) + dir) }
    return () => {
      ro.disconnect()
      tween?.kill()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [items])

  const arrow =
    'flex size-48 items-center justify-center border border-foreground bg-surface transition-[background-color,color,scale] duration-350 ease-drift hover:bg-foreground hover:text-background active:scale-95'
  return (
    <div ref={stage} role="group" aria-label="Suite features" className="relative h-[clamp(280px,43.33vw,624px)] cursor-grab touch-pan-y overflow-hidden bg-[#f2f2ef] select-none active:cursor-grabbing">
      {items.map((item, i) => (
        <div
          key={item.slug}
          ref={(el) => (cards.current[i] = el)}
          data-card
          className="absolute top-[calc(50%-var(--card,300px)*0.3125)] left-[calc(50%-var(--card,300px)/2)] aspect-[16/10] w-[var(--card,300px)] bg-[#fafaf8]"
        >
          <img src={item.cover} alt={item.name} draggable="false" loading="lazy" className="size-full object-cover" />
        </div>
      ))}
      <div className="absolute bottom-34 left-1/2 flex -translate-x-1/2 gap-12 lg:bottom-36 lg:gap-20">
        <button type="button" aria-label="Previous feature" onClick={() => api.current.step(-1)} className={arrow}>
          <CaretLeft size={16} />
        </button>
        <button type="button" aria-label="Next feature" onClick={() => api.current.step(1)} className={arrow}>
          <CaretRight size={16} />
        </button>
      </div>
    </div>
  )
}

// the reference centres Stacked Drawer, with Push-Down to its left and Preview Index to its right
const ARC_ORDER = ['stacked-drawer', 'preview-index', 'split-screen', 'accordion', 'tile-grid', 'curtain', 'island', 'context-shift', 'pillar', 'push-down']
const KITS = { menu: ARC_ORDER.map((slug) => MENU_ITEMS.find((i) => i.slug === slug)), reveal: [...PRELOADERS, ...HEROES] }

function Browse() {
  const [kit, setKit] = useState('menu')
  return (
    <Section theme="light" className="overflow-hidden pb-176 lg:pb-240">
      <div className="wrap relative z-10 flex flex-col items-center gap-16 text-center">
        <HeadingWipe text={'See every feature\nbefore you decide.'} className="text-h2" />
        <LineReveal className="max-w-486 text-body-lg text-foreground-muted">Pick a team and drag through every feature that comes with it.</LineReveal>
        <FadeUp className="mt-16">
          <Segmented label="Team" value={kit} onChange={setKit} options={[{ value: 'menu', label: 'Colleges' }, { value: 'reveal', label: 'Recruiters' }]} />
        </FadeUp>
      </div>
      <FadeUp className="mt-[calc(20vw-112px)] md:mt-[calc(24px-7.65vw)]">
        <CoverArc key={kit} items={KITS[kit]} />
      </FadeUp>
    </Section>
  )
}

const REASONS = [
  ['cluster', 'One system, not loose tools', 'Every feature in a suite is built to work with the others. Screening, assessments and interview scheduling share one candidate view from start to finish.'],
  ['pyramid', 'The hard parts, done properly', 'AI screening, proctored assessments and deep-competency reports replace manual sorting and résumé guesses.'],
  ['row', 'Ready for every drive', 'Use it for every role and campus drive. Price and renewal terms are to be confirmed.'],
]

function Reasons() {
  return (
    <Section className="py-64 lg:py-160">
      <div className="wrap flex flex-col gap-48 lg:gap-64">
        <HeadingWipe text={'From job description\nto shortlist, in days.'} className="text-h2" />
        <FadeUp className="grid gap-px border border-border bg-border lg:grid-cols-3">
          {REASONS.map(([figure, title, text]) => (
            <div key={title} data-iso-host className="flex flex-col gap-32 bg-background p-24 lg:p-40">
              <div className="h-160 lg:h-260">
                <IsoFigure variant={figure} />
              </div>
              <div className="flex flex-col gap-8">
                <h3 className="text-body font-bold">{title}</h3>
                <p className="max-w-365 text-body-sm text-foreground-muted">{text}</p>
              </div>
            </div>
          ))}
        </FadeUp>
      </div>
    </Section>
  )
}

export function KitsPage() {
  return (
    <>
      <SplitHero />
      <Browse />
      <Reasons />
      <LibraryVsKit theme="light" />
      <FaqSection items={kitsFaq} title={'Questions before\nyou book a demo.'} lead={'Short answers to what people ask\nabout Teams.'} />
      <EndCta
        title={'Pick a suite and skip the\nweeks of manual sorting.'}
        text="Pricing for each suite is available on request."
        actions={
          <>
            <Button href="/kits/menu">See College Suite</Button>
            <Button href="/kits/reveal" theme="surface">See Recruiter Suite</Button>
          </>
        }
      />
    </>
  )
}
