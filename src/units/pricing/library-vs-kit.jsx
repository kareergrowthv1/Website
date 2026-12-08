import { Button, HeadingWipe, LineReveal, Section } from '../../components'
import { PlateFigure, SheetsFigure } from './figures'

const CELLS = [
  {
    title: 'The Platform',
    line: 'Every tool a job seeker needs, from resume building to offer checks, with new ones as they ship.',
    facts: [['Features', '-- and counting'], ['Price', 'From -- a month'], ['Users', 'Candidates']],
    cta: ['Explore the platform', '/animations'],
    figure: <SheetsFigure />,
  },
  {
    title: 'A Team Suite',
    line: "A deep, stand-alone suite for recruiters or colleges, built around a workflow you'd run by hand.",
    facts: [['Suites', 'Recruiter and College'], ['Price', '--, price TBC'], ['Users', 'Recruiters, Colleges']],
    cta: ['See the Teams', '/kits'],
    figure: <PlateFigure />,
  },
]

export function LibraryVsKit({ theme = 'dark' }) {
  return (
    <Section theme={theme} className="py-64 lg:py-160">
      <div className="wrap flex flex-col gap-48 lg:gap-64">
        <div className="grid grid-cols-12 items-end gap-y-24 lg:gap-x-24">
          <div className="col-span-12 flex flex-col gap-16 md:col-span-6">
            <HeadingWipe text={'The Platform goes\nbroad. A Suite goes deep.'} className="max-w-[22ch] text-h2" />
            <LineReveal className="max-w-[46ch] text-body-lg text-foreground-muted">
              Team Suites are separate products. Not bundled with candidate access or its plans.
            </LineReveal>
          </div>
          <LineReveal className="col-span-12 max-w-[46ch] text-body-lg md:col-span-6 md:col-start-7">
            Bundle offers are to be confirmed. Any discount across candidate access and Team Suites will be listed.
          </LineReveal>
        </div>
        <div className="grid grid-cols-12 gap-px border border-border bg-border">
          {CELLS.map(({ title, line, facts, cta, figure }) => (
            <article key={title} data-iso-host className="col-span-12 flex flex-col gap-32 bg-background p-24 md:col-span-6 lg:p-40">
              <div aria-hidden="true" className="flex h-140 items-center justify-center md:h-200">{figure}</div>
              <div className="flex flex-col gap-12">
                <h3 className="text-h4">{title}</h3>
                <p className="text-body text-foreground-muted">{line}</p>
              </div>
              <dl className="flex w-full max-w-420 flex-col text-body-sm">
                {facts.map(([term, value]) => (
                  <div key={term} className="flex items-baseline justify-between gap-24 border-b border-foreground/15 py-10 last:border-b-0">
                    <dt className="shrink-0 whitespace-nowrap text-foreground-muted">{term}</dt>
                    <dd className="text-right">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto">
                <Button href={cta[1]} theme="surface">{cta[0]}</Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
