// rendered at /__preview/stacks
import { Section } from '../../components'
import { items } from '../../data/items'
import { JustShippedSection, SitesSection, StackSlider } from '.'

const FEW = items.slice(0, 5) // exercises the repeat-to-20 path

export default function Preview() {
  return (
    <>
      <JustShippedSection />
      <SitesSection />
      <Section theme="light" className="section-y overflow-clip">
        <StackSlider items={FEW} />
      </Section>
    </>
  )
}
