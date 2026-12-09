import { useState } from 'react'
import { Button, HeadingWipe, LineReveal, Section } from '../../components'
import { getItem } from '../../data/items'
import { StackSlider } from './StackSlider'
import { useReducedMotion } from '../../lib/motion'
import { showcase } from '../../data/showcase'
import { SitesSplit } from './SitesSplit'
import { SitesStack } from './SitesStack'

export { StackSlider, SitesStack }

// front card first, then to the right; the last ones wrap round to the left
const SHIPPED = [
  'gooey-preloader', 'shape-reveal', 'bubble-tabs', 'card-transition', 'word-stream',
  'wipe-transition', 'bend-slider', 'edge-carousel', 'split-reveal', 'section-stack',
  'color-shift', 'mask-slider', 'focus-tiles', 'depth-stack', 'image-handoff',
  'shape-stretch', 'morph-gap', 'horizon-gradient', 'condensation', 'card-expand',
].map(getItem).filter(Boolean)

export function JustShippedSection() {
  return (
    <Section className="section-y overflow-clip">
      <div className="wrap flex flex-col gap-16">
        <HeadingWipe text="Just shipped" className="text-h2" />
        <LineReveal delay={0.25} className="max-w-[40rem] text-body-lg text-foreground-muted">
          Explore our features. Click any card to take a closer look.
        </LineReveal>
      </div>
      <div className="wrap">
        <div className="mt-32 lg:mt-176">
          <StackSlider items={SHIPPED} />
        </div>
      </div>
    </Section>
  )
}

// Scroll-pinned story sequence. Set to false to get the old free-running stack.
const PIN = true
// 'split' = big media box left + story copy right; 'stack' = the previous card stack
const LAYOUT = 'split'
const STEP = 50 // svh of scroll per story

function SitesHead() {
  return (
    <div className="mx-auto flex w-[calc(100%-32px)] flex-wrap items-end justify-between gap-24 sm:w-[clamp(300px,60%,920px)]">
      <HeadingWipe text={'Stories from teams\nusing KareerGrowth'} className="text-h2" />
      <Button href="/showcase">See all stories</Button>
    </div>
  )
}

export function SitesSection() {
  const reduced = useReducedMotion()
  const [track, setTrack] = useState(null)
  const n = Math.min(8, showcase.filter((s) => s.image).length)

  if (!PIN || reduced) {
    return (
      <Section theme="light" className="section-y overflow-clip">
        <SitesHead />
        <div className={reduced ? 'wrap mt-64 grid gap-24 sm:grid-cols-2 lg:grid-cols-4' : 'mt-64'}>
          {reduced ? (
            showcase.filter((s) => s.image).map((s) => (
              <a key={s.slug} href={s.href || `/showcase/${s.slug}`} className="block">
                <img src={s.thumb || s.image} alt="" loading="lazy" className="aspect-[1.6] w-full object-cover object-top" />
                <span className="mt-8 block text-small">{s.title}</span>
              </a>
            ))
          ) : (
            <SitesStack />
          )}
        </div>
      </Section>
    )
  }

  return (
    <Section theme="light" className="overflow-clip">
      <div ref={setTrack} style={{ height: `calc(100svh + ${(n - 1) * STEP}svh)` }}>
        <div className="sticky top-0 box-border flex h-svh flex-col gap-24 pt-[calc(var(--header-h)+16px)] pb-16 lg:gap-32">
          {LAYOUT === 'stack' && <SitesHead />}
          <div className="min-h-0 flex-1">
            {track && (LAYOUT === 'split' ? <SitesSplit track={track} /> : <SitesStack track={track} />)}
          </div>
        </div>
      </div>
    </Section>
  )
}
