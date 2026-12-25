// /teams: one section per team; each group of features is an open row, illustration and text swapping sides.
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import clsx from 'clsx'
import { Button, PageHeader, Section } from '../../components'
import { scrollToTarget } from '../../lib/scroll'

const art = (name) => `/media/img/kits_${name}_cover.avif_width_960_format_auto.webp`

export const TEAMS = [
  {
    id: 'recruiters',
    name: 'Recruiters',
    text: 'Screening, assessment and ranking, built as one system. Shortlist applicants, test skills and schedule interviews.',
    groups: [
      ['Screening', 'reveal_logo-fill-cover_logo-fill-cover', 'Parse, rank, assess and shortlist applicants against the role.', ['Candidate Screening', 'Resume Ranking', 'Skills Assessment', 'Interview Scheduler', 'Video Evaluation', 'Hiring Analytics', 'Job Post Optimizer']],
      ['Hiring tools', 'reveal_grid-flash-cover_grid-flash-cover', 'Keep talent engaged, proctor tests and report on competencies.', ['Talent CRM', 'Recruiter Outreach', 'Workflow Automation', 'AI Proctoring', 'Competency Reports', 'Assessment Hub']],
    ],
  },
  {
    id: 'colleges',
    name: 'Colleges',
    text: 'Campus drives and placements, built as one system, from student registrations to audit-ready reports.',
    groups: [
      ['Run the season', 'reveal_tile-orb_tile-orb', 'Registrations, drives, assessments and practice in one placement workspace.', ['Placement Center', 'Campus Hiring', 'Skill Benchmarks', 'Placement Stats', 'Mock Interviews']],
      ['Ready students', 'menu_split-screen_split-screen', 'ATS-ready resumes and readiness scores show who needs more support early.', ['Resume Studio', 'Readiness Scores']],
      ['Link industry', 'menu_curtain_curtain', 'Align courses with hiring demand and work with corporate partners on drives.', ['Curriculum Planner', 'Corporate Portal']],
      ['Report on it', 'menu_preview-index_preview-index', 'Audit-ready reports on placement ratios, recruiter feedback and skill levels for accreditation.', ['Placement Audits']],
    ],
  },
]

export function TeamsPage() {
  const { hash } = useLocation()
  // old /kits/* links arrive by redirect with a hash, after the router's first-load hash jump has run
  useEffect(() => {
    if (!hash) return
    const timer = setTimeout(() => {
      const el = document.getElementById(hash.slice(1))
      if (el) scrollToTarget(el.getBoundingClientRect().top + window.scrollY - 96, { immediate: true })
    }, 300)
    return () => clearTimeout(timer)
  }, [hash])

  return (
    <Section>
      <title>Teams | KareerGrowth</title>
      <div className="wrap flex flex-col gap-64 pt-128 pb-96 lg:gap-96 lg:pt-160 lg:pb-160">
        <PageHeader
          title="Built for your team."
          actions={TEAMS.map((t) => <Button key={t.id} href={`#${t.id}`} theme="surface">{t.name}</Button>)}
        >
          Screen, assess and rank candidates as a recruiter, or run campus drives and placements as a college.
        </PageHeader>
        {TEAMS.map((team) => (
          <section key={team.id} id={team.id} aria-labelledby={`${team.id}-title`} className="flex flex-col items-center gap-48 border-t border-foreground/15 pt-48 text-center lg:gap-96 lg:pt-96">
            <div className="flex flex-col items-center gap-12">
              <h2 id={`${team.id}-title`} className="text-h2">{team.name}</h2>
              <p className="max-w-640 text-body text-balance text-foreground-muted">{team.text}</p>
            </div>
            {team.groups.map(([label, image, line, features], i) => (
              <div key={label} className="grid w-full items-center gap-32 text-left lg:grid-cols-2 lg:gap-96">
                <img src={art(image)} alt="" loading="lazy" className={clsx('aspect-[16/10] w-full object-cover', i % 2 && 'lg:order-last')} />
                <div className="flex flex-col gap-16">
                  <h3 className="text-h3 text-balance">{label}</h3>
                  <p className="max-w-[48ch] text-body-lg text-foreground-muted">{line}</p>
                  <ul className={clsx('list-disc pl-20 text-body', features.length > 3 && 'sm:columns-2 sm:gap-x-48')}>
                    {features.map((f) => <li key={f} className="break-inside-avoid py-4">{f}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </section>
        ))}
        <Button href="/contact" className="self-center">Book a demo</Button>
      </div>
    </Section>
  )
}
