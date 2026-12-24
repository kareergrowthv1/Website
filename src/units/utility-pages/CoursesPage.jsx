// /courses lists the courses; /courses/:slug is one course. All course content is in public/data/courses.
import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import clsx from 'clsx'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Button, Section, PageHeader } from '../../components'
import { scrollToTarget } from '../../lib/scroll'

const BASE = `${import.meta.env.BASE_URL}data/courses/`

async function getJson(name, signal) {
  const res = await fetch(`${BASE}${name}.json`, { signal })
  if (!res.ok) throw new Error(`${name}.json: ${res.status}`)
  return res.json()
}

// index.json lists the courses; each course is its own file
const loadCourses = async (signal) => Promise.all((await getJson('index', signal)).map((id) => getJson(id, signal)))

function useCourses() {
  const [{ courses, error }, setState] = useState({})
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const request = new AbortController()
    setState({})
    loadCourses(request.signal).then(
      (courses) => setState({ courses }),
      (error) => !request.signal.aborted && setState({ error }),
    )
    return () => request.abort()
  }, [attempt])
  return { courses, error, retry: () => setAttempt((n) => n + 1) }
}

function Page({ className = 'pt-144 lg:pt-200', children }) {
  return (
    <Section>
      <div className={clsx('wrap flex min-h-[70svh] flex-col items-start gap-48 pb-96 lg:pb-160', className)}>{children}</div>
    </Section>
  )
}

function Status({ error, retry }) {
  if (!error) return <p role="status" className="text-body-lg text-foreground-muted">Loading courses...</p>
  return (
    <div role="alert" className="flex flex-col items-start gap-16">
      <p className="text-body-lg text-foreground-muted">We could not load the courses.</p>
      <Button onClick={retry}>Try again</Button>
    </div>
  )
}

const counts = (c) => `${c.modules.length} modules · ${c.projects.length} projects`
const CARD = 'border border-foreground/15 p-24'

export function CoursesPage() {
  const { courses, error, retry } = useCourses()
  return (
    <Page className="pt-128 lg:pt-160">
      <PageHeader title="Learn to build for the web, front to back.">
        Start with the basics, work through one module at a time, and finish with projects you build yourself: websites on the frontend, APIs on the backend.
      </PageHeader>
      {!courses ? (
        <Status error={error} retry={retry} />
      ) : (
        // flex, not grid: a row with fewer than three cards stays centred
        <ul className="flex w-full flex-wrap justify-center gap-24">
          {courses.map((c) => (
            <li key={c.id} className="flex w-full max-w-360 md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
              <a href={`/courses/${c.id}`} className="flex w-full flex-col gap-12 border border-foreground/15 bg-surface p-20 transition-colors duration-300 hover:border-brand">
                <span className="text-mono-sm text-brand">{counts(c)}</span>
                <span className="text-h5 text-balance">{c.title}</span>
                <span className="text-body-sm text-foreground-muted">{c.description}</span>
                <ul className="flex list-disc flex-col gap-4 pl-20 text-body-sm">
                  {c.modules.map((m) => <li key={m.name}>{m.name}</li>)}
                </ul>
                <span className="mt-auto flex h-40 shrink-0 items-center justify-center bg-brand text-body-sm font-medium text-ink">Open course</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </Page>
  )
}

/** the last section whose top has passed under the header */
function useScrollSpy(ids) {
  const [active, setActive] = useState()
  const key = ids.join()
  useEffect(() => {
    const spy = () => {
      const list = key.split(',')
      setActive(list.findLast((id) => document.getElementById(id)?.getBoundingClientRect().top <= 240) ?? list[0])
    }
    spy()
    window.addEventListener('scroll', spy, { passive: true })
    return () => window.removeEventListener('scroll', spy)
  }, [key])
  return active
}

const jump = (id) => scrollToTarget(document.getElementById(id).getBoundingClientRect().top + window.scrollY - (window.innerWidth < 1024 ? 180 : 112))

const sectionsOf = (course) => [
  ...(course.about ? [{ id: 'about', label: 'About this course', text: course.about, topics: [] }] : []),
  ...(course.learn ? [{ id: 'learn', label: 'What you will learn', topics: course.learn }] : []),
  ...course.modules.map((m, i) => ({ id: `module-${i + 1}`, label: m.name, title: `Module ${i + 1}: ${m.name}`, topics: m.topics })),
  { id: 'projects', label: 'Projects you will build', topics: course.projects.map((p) => p.name) },
]

/** desktop: search + index, the current section opens its topics. Phones: a sticky row of chips. */
function CourseNav({ sections, active }) {
  const [query, setQuery] = useState('')
  const chips = useRef(null)
  const q = query.trim().toLowerCase()
  const shown = sections.filter((s) => !q || [s.label, s.text, ...s.topics].join(' ').toLowerCase().includes(q))
  useEffect(() => {
    const row = chips.current
    const chip = row?.querySelector('[aria-current]')
    if (chip) row.scrollLeft = chip.offsetLeft - 16
  }, [active])
  return (
    <>
      <nav aria-label="Course sections" ref={chips} className="no-scrollbar sticky top-[var(--sticky-top)] z-10 -mx-16 flex gap-8 overflow-x-auto bg-background px-16 py-12 lg:hidden">
        {sections.map((s) => (
          <button key={s.id} type="button" aria-current={s.id === active ? 'location' : undefined} onClick={() => jump(s.id)} className={clsx('relative shrink-0 border px-12 py-8 text-body-sm whitespace-nowrap', s.id === active ? 'border-brand text-foreground' : 'border-foreground/15 text-foreground-muted')}>
            {s.label}
          </button>
        ))}
      </nav>
      <aside className="hidden lg:block">
        <div data-lenis-prevent className="no-scrollbar sticky top-[var(--sticky-top)] flex max-h-[calc(100dvh-var(--sticky-top)-24px)] flex-col gap-24 overflow-y-auto">
          <label className="flex items-center gap-8 border border-foreground/15 px-12 py-10 text-foreground-muted focus-within:border-foreground/50">
            <MagnifyingGlassIcon size={14} aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search this course" className="w-full min-w-0 bg-transparent text-body-sm text-foreground outline-none" />
          </label>
          <nav aria-label="Course index">
            <p className="mb-16 px-4 text-mono-sm text-foreground-muted">Course index</p>
            <ul className="flex flex-col gap-4 px-4">
              {shown.map((s) => (
                <li key={s.id}>
                  <button type="button" aria-current={s.id === active ? 'location' : undefined} onClick={() => jump(s.id)} className="min-h-32 w-full cursor-pointer text-left text-body font-medium transition-colors duration-300 hover:text-brand aria-[current]:text-brand">
                    {s.label}
                  </button>
                  {s.id === active && s.topics.length > 0 && (
                    <ul className="mt-4 mb-8 flex flex-col">
                      {s.topics.map((t) => <li key={t} className="border-l border-foreground/20 py-4 pl-16 text-body-sm text-foreground-muted">{t}</li>)}
                    </ul>
                  )}
                </li>
              ))}
              {!shown.length && <li className="text-body-sm text-foreground-muted">No matches.</li>}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  )
}

function CourseBody({ course }) {
  const sections = sectionsOf(course)
  const active = useScrollSpy(sections.map((s) => s.id))
  return (
    <div className="flex w-full flex-col gap-24 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-64">
      <CourseNav sections={sections} active={active} />
      <div className="flex min-w-0 flex-col items-start gap-64">
        <header className="flex flex-col gap-12">
          <h1 className="text-h1 text-balance">{course.title}</h1>
          <p className="max-w-[60ch] text-body-lg text-foreground-muted">{course.description}</p>
          <p className="text-mono-sm text-brand">{counts(course)}</p>
        </header>
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="flex w-full flex-col gap-16 border-t border-foreground/15 pt-32">
            <h2 className="text-h3 text-balance">{s.title ?? s.label}</h2>
            {s.text ? (
              <p className="max-w-[64ch] text-body-lg text-foreground-muted">{s.text}</p>
            ) : s.id === 'projects' ? (
              <ul className="grid gap-16 sm:grid-cols-2">
                {course.projects.map(({ name, summary }) => (
                  <li key={name} className={CARD}>
                    <p className="text-body">{name}</p>
                    <p className="text-body-sm text-foreground-muted">{summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="flex list-disc flex-col gap-8 pl-20 text-body">
                {s.topics.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
          </section>
        ))}
        <Button href="/contact">Ask about this course</Button>
      </div>
    </div>
  )
}

export function CoursePage() {
  const { slug } = useParams()
  const { courses, error, retry } = useCourses()
  const course = courses?.find((c) => c.id === slug)
  return (
    <Page>
      <a href="/courses" className="text-mono-sm text-foreground-muted hover:text-foreground">Back to courses</a>
      {!courses ? (
        <Status error={error} retry={retry} />
      ) : !course ? (
        <h1 className="text-h2 text-balance">Course not found.</h1>
      ) : (
        <>
          <title>{`${course.title} | KareerGrowth`}</title>
          <CourseBody key={course.id} course={course} />
        </>
      )}
    </Page>
  )
}
