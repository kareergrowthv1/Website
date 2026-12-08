import { useState } from 'react'
import { ArrowClockwise } from '@phosphor-icons/react'
import { EmailForm, FadeUp, HeadingWipe, IsoFigure, LazyVideo, LineReveal, Section } from '../../components'
import { FaqLight, TileWall } from '../closers'
import { HEROES, PRELOADERS, REVEAL_GROUPS } from './data'
import { revealFaq } from './faq'
import { BuyBar, StarterPrompt } from './overlays'
import { Cells, Code, FinalCta, Hero, Logos, Pricing } from './sections'
import { Handoff, RevealStage } from './stages'

const SNIPPET = `// Recruiter Suite flow (illustrative)
const hiringFlow = [
  "AI Candidate Screening",
  "Smart Resume Match & Ranking",
  "Intelligent Skills Assessment",
  "Automated Interview Scheduler",
  "Predictive Hiring Analytics",
  "Hiring Workflow Automation",
];`

function FreeBand() {
  return (
    <Section theme="light" data-buybar-hide="" className="overflow-hidden py-64 lg:py-160">
      <TileWall />
      <div className="wrap relative">
        <FadeUp data-iso-host className="mx-auto flex max-w-688 flex-col items-center gap-16 border border-foreground/15 bg-background p-24 text-center lg:p-56">
          <div className="h-220 w-full max-w-280">
            <IsoFigure variant="box" />
          </div>
          <HeadingWipe text="Start your career tools today." className="mt-16 text-h2" />
          <LineReveal className="text-body text-foreground-muted">
            AI Resume Studio, 4-round AI mock interviews, smart job search, an application tracker, Practice Hub and fake offer detection, all in one place for candidates.
          </LineReveal>
          <EmailForm button="Get started" className="mt-16 max-w-576" />
        </FadeUp>
      </div>
    </Section>
  )
}

export function KitRevealPage() {
  const [run, setRun] = useState(0)
  return (
    <>
      <Hero
        title="Recruiters"
        fill
        textClass="max-w-460"
        mockGap="mt-56"
        text="Screening, assessment and ranking, built as one system. Shortlist applicants, test skills and schedule interviews, so your hiring funnel runs as a single move."
        bar={
          <button type="button" onClick={() => setRun(run + 1)} className="flex shrink-0 items-center gap-6 bg-foreground px-10 py-6 text-accent-xs text-background transition-opacity hover:opacity-90">
            <ArrowClockwise size={12} /> Replay
          </button>
        }
      >
        <Handoff key={run} preloader={PRELOADERS[0]} hero={HEROES[2]} className="h-[clamp(600px,57vw,820px)] bg-background lg:-mb-120" />
      </Hero>
      <Logos />
      <RevealStage />
      <Cells title="Everything you get." text="All 13 features, from screening to assessment reports, ready for your hiring team." groups={REVEAL_GROUPS} />
      <FreeBand />
      <Code
        title={'Steps you would have\nrun by hand anyway.'}
        text="Screen, rank, assess, schedule and report. AI handles the repetitive steps so your team can spend its time with the people on the shortlist."
        code={SNIPPET}
        filename="recruiter-flow.js"
      />
      <Pricing
        name="Recruiter Suite"
        media={<LazyVideo src={HEROES[3].video} poster={HEROES[3].cover} aria-label="Recruiter Suite preview" className="absolute inset-0 size-full object-cover" />}
        bullets={[
          'All 13 features for recruiting teams, in one suite',
          'License and seat terms are still to be confirmed',
          'Update and renewal terms are to be confirmed',
          'One system: screening, assessment and ranking all work together',
        ]}
      />
      <FaqLight items={revealFaq} />
      <FinalCta />
      <BuyBar name="Recruiter Suite" />
      <StarterPrompt storageKey="clone_kit_reveal_prompt" kit="Recruiter Suite" />
    </>
  )
}
