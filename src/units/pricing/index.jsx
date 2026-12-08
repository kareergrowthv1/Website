// unit "pricing": plan cards, home pricing section, Library vs Kit, /pricing page.
import { Section } from '../../components'
import { PricingCards } from './cards'

export { PricingCards }
export { LibraryVsKit } from './library-vs-kit'
export { PricingPage } from './page'

export function PricingSection() {
  return (
    <Section theme="light" id="pricing" className="scroll-mt-96 py-64 lg:py-160">
      <div className="wrap">
        <PricingCards />
      </div>
    </Section>
  )
}
