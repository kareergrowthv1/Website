// rendered at /__preview/closers
import { Button } from '../../components'
import { EndCta, FaqLight, FaqSection, FreePackSection } from '.'

export default function Preview() {
  return (
    <>
      <FreePackSection />
      <FaqSection />
      <EndCta />
      <FaqLight />
      <EndCta minimal title="Built for your team." text="One platform for every hiring round." actions={<Button>Book a demo</Button>} />
      <div className="h-[400px] bg-background" />
    </>
  )
}
