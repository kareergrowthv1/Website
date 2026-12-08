import { Button, HeadingWipe, LineReveal, Section } from '../../components'
import { getItem } from '../../data/items'
import { StackSlider } from './StackSlider'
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

export function SitesSection() {
  return (
    <Section theme="light" className="section-y overflow-clip">
      {/* same width as the front card below */}
      <div className="mx-auto flex w-[calc(100%-32px)] flex-wrap items-end justify-between gap-24 sm:w-[clamp(300px,60%,920px)]">
        <HeadingWipe text={'Stories from teams\nusing KareerGrowth'} className="text-h2" />
        <Button href="/showcase">See all stories</Button>
      </div>
      <div className="mt-64">
        <SitesStack />
      </div>
    </Section>
  )
}
