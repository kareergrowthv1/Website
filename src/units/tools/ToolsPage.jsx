// /tools: the hiring and career tools, grouped by who uses them. Each card opens the tool's product page.
import { Button, PageHeader, Section } from '../../components'

// [name, what it does, product slug]
export const GROUPS = [
  ['For candidates', [
    ['Resume Studio', 'Build ATS-ready resumes with keyword suggestions and PDF export.', 'text-underline'],
    ['ATS Score Checker', 'See your resume’s ATS compatibility score and suggestions as you write.', 'rainbow-button'],
    ['Cover Letter', 'Generate a role-specific cover letter from the job description.', 'mask-slider'],
    ['AI Mock Interview', 'Practise communication, technical, aptitude and HR rounds with AI feedback.', 'dappled-light'],
    ['Practice Hub', 'Sharpen DSA, coding and aptitude skills with role-based practice sets.', 'image-fly-in'],
    ['Skill Gap Analysis', 'See which skills your target role needs and get a focused prep plan.', 'accordion'],
    ['Job Search', 'Search LinkedIn, Indeed and Naukri jobs from one dashboard with KareerGrowth Hunt.', 'focus-text'],
    ['Application Tracker', 'Jobs you apply to through KareerGrowth Hunt are logged automatically.', 'preview-menu'],
    ['Fake Offer Detection', 'Check job offers and get alerts on fraudulent postings before you apply.', 'focus-tiles'],
  ]],
  ['For recruiters', [
    ['Candidate Screening', 'Parse, analyse and shortlist applicants with AI screening.', 'magnetic-button'],
    ['Skills Assessment', 'Design technical tests, behavioural assessments and cognitive challenges.', 'rising-stats'],
    ['Interview Scheduling', 'Pick a slot, add panellists and book with a Google Calendar invite.', 'scale-slider'],
    ['Video Evaluation', 'Run recorded or live video interviews with speech-to-text transcripts.', 'random-rotate'],
    ['Talent CRM', 'Keep past applicants in a searchable, skill-tagged talent pool.', 'hide-header'],
    ['Job Posting Optimizer', 'Draft job descriptions with AI and publish them to job boards.', 'word-roller'],
  ]],
  ['For colleges', [
    ['Campus Drives', 'Coordinate campus drives and placement pipelines in one place.', 'word-stream'],
    ['Placement Command Center', 'Track student registrations and corporate invitations in one workspace.', 'arc-carousel'],
    ['Placement Analytics', 'View placement statistics, company selections and package distribution.', 'card-expand'],
  ]],
]

export function ToolsPage() {
  return (
    <Section>
      <title>Tools | KareerGrowth</title>
      <div className="wrap flex flex-col gap-64 pt-128 pb-96 lg:gap-96 lg:pt-160 lg:pb-160">
        <PageHeader title="Tools for every step of hiring." actions={<Button href="/contact">Book a demo</Button>}>
          Resume, interview practice and job search tools for candidates, and screening and placement tools for recruiters and colleges.
        </PageHeader>
        {GROUPS.map(([group, tools]) => (
          <section key={group} className="flex flex-col items-center gap-32">
            <h2 className="text-h3 text-center">{group}</h2>
            {/* flex, not grid: a row with fewer than three cards stays centred */}
            <ul className="flex w-full flex-wrap justify-center gap-24">
              {tools.map(([name, text, slug]) => (
                <li key={slug} className="flex w-full max-w-360 md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
                  <a href={`/products/${slug}`} className="group flex w-full flex-col gap-8 border border-foreground/15 bg-surface p-20 transition-colors duration-300 hover:border-brand">
                    <h3 className="text-h5">{name}</h3>
                    <p className="text-body-sm text-foreground-muted">{text}</p>
                    <span className="mt-auto pt-8 text-body-sm text-brand">View tool</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  )
}
