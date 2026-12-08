import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AvatarRow, BrandLogo, Button, FadeUp, HeadingWipe, LineReveal, Section } from '../../components'
import { gsap } from '../../lib/gsap'
import { whenPageReady } from '../../lib/page'
import { useReducedMotion, reducedMotion } from '../../lib/motion'
import { transitionTo } from '../../lib/transition'
import { getItem } from '../../data/items'
import { createWall } from './wall'
import './hero.css'

const WALL = ['card-fan', 'project-wheel', 'circular-slider', 'scroll-mesh-bend', 'photo-stack-gallery', 'crossover-text', 'step-wipe', 'scatter-cluster', 'stacking-cards', 'torn-paper-transition', 'process-list'].map(getItem)

const LOGOS = [
  ['customer-1', 'Customer logo 1', 'h-24'],
  ['customer-2', 'Customer logo 2', 'h-14'],
  ['customer-4', 'Customer logo 3', 'h-12'],
  ['customer-3', 'Customer logo 4', 'h-28'],
  ['customer-5', 'Customer logo 5', 'h-40'],
]

// the original hero buttons stay 14px at every width (shared md goes to 16px on desktop)

export function HomeHero() {
  const section = useRef(null)
  const block = useRef(null) // headline + copy + logos: rises into place
  const group = useRef(null) // the part that starts vertically centred
  const wallBox = useRef(null)
  const wallRoot = useRef(null)
  const wall = useRef(null)
  const logos = useRef(null)
  const [noGl, setNoGl] = useState(false)
  const still = useReducedMotion()

  useEffect(() => {
    if (noGl) return
    wall.current = createWall(wallRoot.current, { items: WALL, copy: block.current, still, onOpen: (item) => transitionTo(`/animations/${item.slug}`) })
    if (!wall.current) setNoGl(true)
    return () => {
      wall.current?.destroy()
      wall.current = null
    }
  }, [still, noGl])

  const centre = () => {
    const outer = section.current.getBoundingClientRect()
    const inner = group.current.getBoundingClientRect()
    const y = Number(gsap.getProperty(block.current, 'y')) || 0
    // measured on the original: it centres in a full viewport height below the banner, not in the shorter section
    gsap.set(block.current, { y: outer.top + Math.max(outer.height, window.innerHeight) / 2 - (inner.top - y + inner.height / 2) })
  }

  useLayoutEffect(() => {
    if (reducedMotion()) {
      gsap.set(wallBox.current, { autoAlpha: 1 })
      return
    }
    centre()
    gsap.set(logos.current.querySelectorAll('[data-slide]'), { yPercent: 100 })
  }, [])

  useEffect(() => {
    if (reducedMotion()) return
    let tl
    const off = whenPageReady(() => {
      centre()
      tl = gsap
        .timeline()
        .to(block.current, { y: 0, duration: 1.1, ease: 'kgInOut' }, 0.4)
        .to(logos.current.querySelectorAll('[data-slide]'), { yPercent: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, 0.73)
        .fromTo(wallBox.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, 0.95)
        .call(() => wall.current?.startIntro(), null, 0.95)
    })
    return () => {
      off()
      tl?.kill()
    }
  }, [])

  return (
    <Section ref={section} className="flex h-[calc(100svh-var(--banner-h))] min-h-680 flex-col overflow-hidden pt-112 lg:pt-136">
      <div ref={wallBox} className="invisible absolute inset-0">
        {noGl ? (
          <>
            <div className="absolute inset-0 grid grid-cols-2 content-center gap-px overflow-hidden lg:grid-cols-4">
              {WALL.map((i) => (
                <a key={i.slug} href={`/animations/${i.slug}`} tabIndex={-1} aria-hidden="true">
                  <img src={i.cover} alt="" className="block aspect-[1280/804] w-full object-cover" />
                </a>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[85%] bg-linear-to-b from-background via-background/90 to-transparent" />
          </>
        ) : (
          <div ref={wallRoot} data-wall className="absolute inset-0 cursor-grab touch-pan-y select-none data-dragging:!cursor-grabbing" />
        )}
      </div>

      <div ref={block} className="wrap pointer-events-none relative z-10 shrink-0 text-center">
        <div ref={group}>
          <HeadingWipe as="h1" mode="enter" text={'Assess smarter & hire\nsharper, place faster.'} className="hero-heading mx-auto max-w-[22ch] text-h1 leading-none text-balance" />
          <LineReveal mode="enter" delay={0.4} className="mx-auto mt-24 max-w-[736px] text-body-lg text-foreground-reading">
            From job description to shortlist in days, not months. One AI platform for recruiters, colleges and candidates.
          </LineReveal>
          <FadeUp mode="enter" delay={0.55} className="pointer-events-auto mt-32 flex flex-wrap items-center justify-center gap-12">
            <Button href="/contact">Book a demo</Button>
            <Button href="https://candidate.kareergrowth.com/login" theme="surface">
              Get started
            </Button>
          </FadeUp>
          <AvatarRow mode="enter" delay={0.65} className="mt-24 justify-center text-foreground-reading" />
        </div>
        <div className="mt-32 flex flex-wrap items-center justify-center gap-x-24 gap-y-12 lg:mt-40">
          <FadeUp as="p" mode="enter" delay={0.7} className="text-body-sm text-foreground-reading">
            Customer logos here
          </FadeUp>
          <ul ref={logos} className="flex flex-wrap items-center justify-center gap-24">
            {LOGOS.map(([name, title, height]) => (
              <li key={name} className="overflow-hidden text-foreground-reading opacity-90">
                <span data-slide className="flex">
                  <BrandLogo name={name} title={title} className={height} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="sr-only">
        {WALL.map((i) => (
          <li key={i.slug}>
            <a href={`/animations/${i.slug}`}>{i.title}</a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
