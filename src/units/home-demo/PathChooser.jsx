import { useRef, useState } from 'react'
import clsx from 'clsx'
import { ArrowRight, Briefcase, CalendarCheck, ChartLineUp, ClipboardText, FileText, GraduationCap, Handshake, MagnifyingGlass, Microphone, ListChecks, Student, UsersThree, Buildings } from '@phosphor-icons/react'
import { ArrowLink, Button } from '../../components'

// "Choose your path": pick who you are, see a 3-step journey, 3 benefits and one call to action.
// Every line below comes from the site's own feature lists (features/data.js) and landings/copy.json.
// CTAs only use routes that exist in routes.jsx (no candidate./admin.kareergrowth.com links).

const PATHS = [
  {
    id: 'job',
    label: "I'm looking for a job",
    hint: 'Students and job seekers',
    Icon: Student,
    steps: [
      { Icon: FileText, title: 'Build your resume', text: 'Edit resume templates with AI writing help and download a PDF.' },
      { Icon: MagnifyingGlass, title: 'Find and track jobs', text: 'Collect openings from several job boards and follow each application.' },
      { Icon: Microphone, title: 'Practise interviews', text: 'Run an AI mock interview and read your report.' },
    ],
    benefits: ['Follow a milestone roadmap towards your target role', 'Generate a cover letter for the role you want', 'Share your profile through your own public link'],
    cta: { label: 'Explore candidate tools', href: '/nextjs' },
    link: { label: 'See pricing', href: '/pricing' },
  },
  {
    id: 'hire',
    label: "I'm hiring",
    hint: 'Recruiters and hiring teams',
    Icon: Briefcase,
    steps: [
      { Icon: ClipboardText, title: 'Create the job', text: 'Draft it with AI, or bulk upload jobs from a spreadsheet.' },
      { Icon: ListChecks, title: 'Screen candidates', text: 'Score resumes against the job and run AI or proctored interviews.' },
      { Icon: CalendarCheck, title: 'Schedule and decide', text: 'Book interviews with Meet or Teams links and review scored reports.' },
    ],
    benefits: ['Move candidates through stages with notes and audit history', 'Give vendors their own portal to submit candidates', 'See recruiting analytics and export tables to Excel'],
    cta: { label: 'Book a demo', href: '/contact' },
    link: { label: 'See recruiter features', href: '/vue' },
  },
  {
    id: 'college',
    label: 'I run a college',
    hint: 'Institutes and placement cells',
    Icon: GraduationCap,
    steps: [
      { Icon: UsersThree, title: 'Add your students', text: 'Add student cohorts, branches and your placement season details.' },
      { Icon: Handshake, title: 'Prepare and connect', text: 'Use assessments, mock interviews and the corporate placement portal.' },
      { Icon: ChartLineUp, title: 'Follow outcomes', text: 'Track readiness scores and placement outcomes as the season runs.' },
    ],
    benefits: ['Registrations, invitations and outcomes tracked together', 'Readiness scores from grades, assessments and mock interviews', 'Coordinators and recruiting partners connected in one portal'],
    cta: { label: 'Book a demo', href: '/contact' },
    link: { label: 'See the colleges page', href: '/nuxt' },
  },
]

const ease = 'ease-[cubic-bezier(0.16,1,0.3,1)]'

function Journey({ path, active, compact }) {
  const ms = (i) => ({ transitionDelay: active ? `${120 + i * 90}ms` : '0ms' })
  const reveal = (i) => clsx('transition-[opacity,transform] duration-500 motion-reduce:transition-none', ease, active ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0')
  return (
    <div className={clsx('grid gap-24 lg:grid-cols-12 lg:gap-32', compact ? 'pt-16' : 'rounded-[16px] border border-foreground/10 bg-foreground/[0.03] p-24 lg:p-28')}>
      <ol className="grid gap-16 sm:grid-cols-3 sm:gap-20 lg:col-span-7">
        {path.steps.map((s, i) => (
          <li key={s.title} className={clsx('relative flex gap-12 sm:flex-col sm:gap-10', reveal(i))} style={ms(i)}>
            <span className="flex size-40 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-brand/10 text-brand">
              <s.Icon size={20} weight="light" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-4">
              <p className="text-[15px] font-medium text-foreground"><span className="mr-6 text-brand">{i + 1}.</span>{s.title}</p>
              <p className="text-body-sm text-foreground-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className={clsx('flex flex-col gap-16 lg:col-span-5 lg:border-l lg:border-foreground/10 lg:pl-32', reveal(3))} style={ms(3)}>
        <ul className="flex flex-col gap-8">
          {path.benefits.map((b) => (
            <li key={b} className="flex items-start gap-10 text-body-sm text-foreground/85">
              <span aria-hidden="true" className="mt-7 size-6 shrink-0 rounded-full bg-brand" />
              {b}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-20 gap-y-12">
          <Button href={path.cta.href} tabIndex={active ? 0 : -1}>{path.cta.label}</Button>
          <ArrowLink inline href={path.link.href} className="text-body-sm" tabIndex={active ? 0 : -1}>{path.link.label}</ArrowLink>
        </div>
      </div>
    </div>
  )
}

export function PathChooser() {
  const [sel, setSel] = useState(0)
  const refs = useRef([])
  const choose = (i) => setSel(i)

  const onKey = (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next = null
    if (e.key in keys) next = (sel + keys[e.key] + PATHS.length) % PATHS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = PATHS.length - 1
    if (next === null) return
    e.preventDefault()
    setSel(next)
    refs.current[next]?.focus()
  }

  // hover preview only for a real mouse on desktop, where the journey panel sits below the cards
  const hover = (i) => (e) => { if (e.pointerType === 'mouse' && window.innerWidth >= 1024) setSel(i) }

  return (
    <div className="flex w-full flex-col gap-24 lg:gap-20 lg:[@media(max-height:800px)]:gap-14">
      <div className="flex flex-col items-start gap-8 sm:items-center sm:text-center">
        <h2 id="path-title" className="text-h3">Where do you want to start?</h2>
        <p className="text-body text-foreground-muted">Pick your path and see how KareerGrowth works for you.</p>
      </div>

      <div role="radiogroup" aria-labelledby="path-title" onKeyDown={onKey} className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
        {PATHS.map((p, i) => {
          const on = i === sel
          return (
            <div key={p.id} className={clsx('flex flex-col', i === 2 && 'sm:col-span-2 lg:col-span-1')}>
              <button
                ref={(el) => (refs.current[i] = el)}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                onPointerEnter={hover(i)}
                className={clsx(
                  'group flex min-h-64 w-full cursor-pointer items-center gap-14 rounded-[14px] border px-16 py-12 text-left outline-none transition-[border-color,background-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:min-h-72 lg:px-20',
                  on ? 'border-brand/70 bg-brand/10 shadow-[0_10px_30px_-14px_rgba(253,85,29,0.6)]' : 'border-foreground/12 bg-foreground/[0.04] hover:border-foreground/30 hover:bg-foreground/[0.07]'
                )}
              >
                <span className={clsx('flex size-44 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-300', on ? 'bg-brand text-ink' : 'bg-foreground/8 text-foreground')}>
                  <p.Icon size={24} weight="light" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[17px] leading-tight font-medium text-foreground">{p.label}</span>
                  <span className="text-body-sm text-foreground-muted">{p.hint}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" className={clsx('shrink-0 transition-[transform,opacity] duration-300 sm:hidden', on ? 'rotate-90 text-brand' : 'text-foreground-muted')} />
              </button>

              {/* phone: the journey opens directly under its card */}
              <div className={clsx('grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none sm:hidden', ease, on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')} aria-live={on ? 'polite' : undefined} inert={on ? undefined : true}>
                <div className="min-h-0 overflow-hidden"><Journey path={p} active={on} compact /></div>
              </div>
            </div>
          )
        })}
      </div>

      {/* tablet and desktop: one panel below the cards; the three journeys share a cell so the height never jumps */}
      <div className="hidden sm:grid" aria-live="polite">
        {PATHS.map((p, i) => (
          <div key={p.id} className={clsx('col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none', i === sel ? 'opacity-100' : 'pointer-events-none opacity-0')} aria-hidden={i === sel ? undefined : true} inert={i === sel ? undefined : true}>
            <Journey path={p} active={i === sel} />
          </div>
        ))}
      </div>
    </div>
  )
}
