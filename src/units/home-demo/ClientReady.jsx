import clsx from 'clsx'
import { Button, Container, FadeUp, HeadingWipe, Section } from '../../components'
import { Figure } from './Figure'

const CELLS = [
  ['towers', 'lg:col-span-5', 'Shortlists that win time', 'From job description to shortlist in days, not months, with AI screening and ranking.'],
  ['grid', 'lg:col-span-4', 'AI interviews done right', '4-round AI interview sim covering Communication, Technical, HR and Aptitude with instant feedback.'],
  ['trio', 'lg:col-span-3', 'Candidates to colleges', 'One intelligent platform for students, institutes and recruiters.'],
  ['slabs', 'lg:col-span-3', 'AI proctoring, built in', 'Real-time monitoring for tab shifting and webcam-based test integrity.'],
  ['stack', 'lg:col-span-4', 'Reports, not résumé guesses', 'Actionable insights from skill-based assessments for colleges and companies.'],
  ['sliders', 'lg:col-span-5', 'Offers you can verify', 'Instantly verify job offers and get alerts on fraudulent postings before you apply.'],
]

export function ClientReadySection() {
  return (
    <Section className="section-y">
      <Container className="flex flex-col gap-48 lg:gap-64">
        <HeadingWipe text={'Hiring-ready from\nthe very first day.'} className="max-w-[18ch] text-h2" />
        <div className="rail grid grid-cols-12 border-border [--rail-gap:0px] max-md:*:border-y max-md:*:border-r max-md:[&>:first-child]:border-l md:gap-px md:border md:bg-border">
          {CELLS.map(([variant, span, title, text]) => (
            <div key={variant} data-iso-host className={clsx('col-span-12 flex flex-col gap-32 bg-background p-24 md:col-span-6 lg:p-40', span)}>
              <div className="h-160 md:h-200 lg:h-260">
                <Figure variant={variant} />
              </div>
              <div className="flex flex-col gap-12">
                <h3 className="text-[16px] leading-[1.3] font-bold tracking-[-0.3px]">{title}</h3>
                <p className="max-w-[44ch] text-body-sm text-foreground-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <FadeUp className="flex justify-center">
          <Button href="/animations">Explore the product</Button>
        </FadeUp>
      </Container>
    </Section>
  )
}
