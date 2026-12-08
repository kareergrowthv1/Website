import { FadeUp, HeadingWipe, IsoFigure, LazyVideo, LineReveal, Section } from '../../components'
import { FaqLight } from '../closers'
import { MENU_GROUPS, SHOWREEL, SHOWREEL_POSTER } from './data'
import { menuFaq } from './faq'
import { BuyBar, StarterPrompt } from './overlays'
import { Cells, Code, FinalCta, Hero, Logos, Pricing } from './sections'
import { MenuStage } from './stages'

const SNIPPET = `// College Suite flow (illustrative)
const placementFlow = [
  "Employability Skill Benchmarking",
  "Intelligent Resume Studio",
  "AI-Powered Mock Interviews",
  "AI Industry Readiness Tracking",
  "AI Campus Recruitment Platform",
  "Smart Placement Command Center",
  "Automated Placement Audits",
];`

const FLOOR = [
  ['stack', 'Every student and recruiter stays in one view', 'Registrations, corporate invitations and application progress are tracked in one workspace, so officers see outcomes in real time.', [['Student profiles', 'Verified, with portfolios'], ['Recruiters', 'Direct and secure access']]],
  ['box', 'Readiness and practice just work', 'Assessments and AI mock interviews show who is ready and who needs support, without manual tracking.', [['Assessments', 'Domain, coding, aptitude and soft skills'], ['Mock interviews', 'Instant speech and delivery feedback']]],
  ['trio', 'Reports ready for every review, audits included', 'Placement ratios, recruiter feedback, packages and skill levels are collected into visual reports for accreditation.', [['Analytics', 'Company and branch performance'], ['Audits', 'Audit-ready placement reports']]],
]

function Floor() {
  return (
    <Section theme="light" className="py-64 lg:py-160">
      <div className="wrap grid grid-cols-12 gap-x-24 gap-y-48">
        <div className="col-span-12 lg:col-span-4 lg:col-start-2">
          <div className="flex flex-col gap-16 lg:sticky lg:top-152">
            <HeadingWipe text={'Placement season is\nwhere weeks go.'} className="text-h2" />
            <LineReveal className="max-w-423 text-body-lg text-foreground-muted">
              Posting a drive is the easy half. Tracking students, readiness and outcomes is where time goes, and the suite handles it.
            </LineReveal>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-6">
          {FLOOR.map(([figure, title, text, facts]) => (
            <FadeUp as="article" key={title} data-iso-host className="grid gap-24 border-b border-foreground/15 py-40 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[200px_1fr] md:gap-40">
              <div className="h-200">
                <IsoFigure variant={figure} />
              </div>
              <div>
                <h3 className="pt-8 text-h4">{title}</h3>
                <p className="mt-8 max-w-455 text-body text-foreground-muted">{text}</p>
                <dl className="mt-16 max-w-480 text-body-sm">
                  {facts.map(([term, value]) => (
                    <div key={term} className="flex flex-col gap-4 border-b border-foreground/15 py-10 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-24">
                      <dt className="shrink-0 text-foreground-muted">{term}</dt>
                      <dd className="sm:text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  )
}

const showreel = <LazyVideo src={SHOWREEL} poster={SHOWREEL_POSTER} aria-label="College Suite showreel" className="absolute inset-0 size-full object-cover" />

export function KitMenuPage() {
  return (
    <>
      <Hero
        title="Colleges"
        textClass="max-w-486"
        mockGap="mt-56 lg:mt-80"
        text="Campus drives and placements, built as one system. Ten tools for placement cells, from student registrations to audit-ready reports, all in one shared workspace."
      >
        <div className="relative aspect-video overflow-hidden bg-background">{showreel}</div>
      </Hero>
      <Logos />
      <MenuStage />
      <Cells
        title={'Four things a college\nsuite can do for you.'}
        text="Pick by what your campus needs: run the placement season, get students ready, work with industry partners or report on outcomes. The suite has all four, so the answer is already in it."
        groups={MENU_GROUPS}
      />
      <Floor />
      <Code
        title={'Each drive follows one\nclear flow.'}
        text="Everything sits in one place: benchmarking, resumes, mock interviews, readiness scores and drives. Invite recruiters, track applications and publish outcomes from the same placement workspace."
        code={SNIPPET}
        filename="college-flow.js"
      />
      <Pricing
        name="College Suite"
        media={showreel}
        bullets={[
          'All ten tools for placement cells, in one suite',
          'License and seat terms are still to be confirmed',
          'Update and renewal terms are to be confirmed',
          'One workspace across all ten - same students, same drives, same placement reports',
        ]}
      />
      <FaqLight items={menuFaq} />
      <FinalCta />
      <BuyBar name="College Suite" />
      <StarterPrompt storageKey="clone_kit_menu_prompt" kit="the College Suite" />
    </>
  )
}
