import { BrandLogo, Button, HeadingWipe, LineReveal, Section } from '../../components'
import { items } from '../../data/items'
import { testimonials } from '../../data/testimonials'
import { EndCta, FaqSection } from '../closers'
import { StackSlider } from '../stacks'
import { PricingCards } from './cards'
import { CapFigure } from './figures'
import { LibraryVsKit } from './library-vs-kit'
import { Roi } from './roi'

const shipped = items.slice(0, 20)

const faq = [
  { q: 'How does recruiter seat pricing work?', a: 'Recruiter and college plans are listed per seat. Prices, seat limits and any volume terms are to be confirmed. Write to [support@kareergrowth.com](mailto:support@kareergrowth.com) or [contact us](/contact) and we will share the details for your team.' },
  { q: 'Who is the platform built for?', a: 'KareerGrowth by SystemMindz serves candidates, recruiters and colleges: resumes and mock interviews for job seekers, screening and assessment for hiring teams, and placement tools for campuses.' },
  { q: 'What is the refund policy?', a: 'Refund terms are to be confirmed. See the [refund policy](/refund) page or write to us before you pay and we will tell you what applies to your plan.' },
  { q: 'Can I cancel any time?', a: 'Cancellation and renewal terms are to be confirmed. Write to support@kareergrowth.com with questions about your account and we will reply with the terms that apply.' },
  { q: 'Is a Team Suite part of candidate access?', a: 'No. A [Team Suite](/kits) for recruiters or colleges is separate from candidate access. Pricing and any bundle offers are to be confirmed.' },
  { q: 'Is there a free version?', a: 'Plan and trial terms are to be confirmed. You can [book a demo](/contact) to see the platform before you decide.' },
]

const LOGO_HEIGHT = { 'customer-6': 'h-16', 'customer-7': 'h-20' }

export function PricingPage() {
  return (
    <>
      <Section theme="light" className="pt-128 pb-96 lg:pt-120 lg:pb-160">
        <div className="wrap">
          <PricingCards titleAs="h1" />
        </div>
      </Section>

      <Roi />

      <Section theme="dark" className="overflow-hidden py-64 lg:py-160">
        <div className="wrap flex flex-col gap-16">
          <HeadingWipe text="-- features. -- new in the last 30 days." className="text-h2" />
          <LineReveal className="max-w-640 text-body-lg text-foreground-muted">
            Plan inclusions are to be confirmed for each. Click one to take a closer look.
          </LineReveal>
        </div>
        <div className="wrap mt-32 lg:mt-176">
          <StackSlider items={shipped} />
        </div>
      </Section>

      <Section theme="light" className="py-64 lg:py-160">
        <div className="wrap flex flex-col gap-48 lg:gap-80">
          <HeadingWipe text="From the people who use it." className="max-w-[20ch] text-h2" />
          <div className="grid grid-cols-12 gap-y-64 lg:gap-x-24">
            {testimonials.slice(0, 2).map((t) => (
              <figure key={t.name} className="col-span-12 flex flex-col gap-32 lg:col-span-6 lg:pr-48">
                <LineReveal as="blockquote" className="text-h4 font-normal!">{t.quote}</LineReveal>
                <figcaption className="flex items-center gap-16">
                  <img src={t.avatar} alt="" loading="lazy" className="size-56 shrink-0 object-cover" />
                  <div className="flex flex-col gap-2">
                    <span className="text-body-sm font-medium">{t.name}</span>
                    <span className="text-body-sm text-foreground-muted">{t.role}</span>
                  </div>
                  <a href={t.href} target="_blank" rel="noreferrer" className="ml-auto flex text-foreground-muted transition-colors duration-300 ease-expo-out hover:text-foreground">
                    <BrandLogo name={t.logo} title="Customer logo" className={LOGO_HEIGHT[t.logo]} />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <LibraryVsKit theme="dark" />

      <Section theme="light" className="py-64 lg:py-160">
        <div data-iso-host className="wrap flex flex-col items-center gap-32 text-center lg:gap-48">
          <div aria-hidden="true" className="h-140 w-full max-w-360 lg:h-260">
            <CapFigure />
          </div>
          <div className="flex flex-col items-center gap-32">
            <div className="flex flex-col items-center gap-16">
              <HeadingWipe text="Student pricing: TBC." className="max-w-[22ch] text-h2" />
              <LineReveal className="max-w-[46ch] text-body-lg text-foreground-muted">
                Studying at a college? Student offers for candidate plans are to be confirmed. Write to us with your college email and we will share the details when ready.
              </LineReveal>
            </div>
            <Button href="/students" theme="surface">Ask about offers</Button>
          </div>
        </div>
      </Section>

      <FaqSection items={faq} title={'Questions before\nyou pay.'} lead="Short answers to what people ask on this page." />
      <EndCta
        title="One platform. Pricing on request."
        text={null}
        actions={
          <>
            <Button href="/contact">Book a demo</Button>
            <Button href="https://candidate.kareergrowth.com/login" theme="surface">Get started</Button>
          </>
        }
      />
    </>
  )
}
