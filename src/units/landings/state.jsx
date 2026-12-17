// /state-of-web-animation (Placement Trends): dot grids, tile bento and bar lists that grow once at "top 85%".
// No statistic is published: every figure reads "--" and the bar/dot shapes are placeholders.
import { useLayoutEffect, useRef } from 'react'
import clsx from 'clsx'
import { FadeUp, TextLink, useReveal } from '../../components'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { Btn, Facts, Ground, GroundHero } from './shared'

/** [data-grow-y|x] and [data-bar] scale from 0, [data-pop] fades; wrapper element is the trigger */
function Chart({ as: Tag = 'div', children, ...rest }) {
  const ref = useRef(null)
  const parts = (el) => ['[data-grow-y]', '[data-grow-x]', '[data-pop]', '[data-bar]'].map((s) => el.querySelectorAll(s))
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const [y, x, pop, bar] = parts(ref.current)
    if (y.length) gsap.set(y, { scaleY: 0 })
    if (x.length) gsap.set(x, { scaleX: 0 })
    if (bar.length) gsap.set(bar, { scaleX: 0 })
    if (pop.length) gsap.set(pop, { opacity: 0 })
  }, [])
  useReveal(ref, (el) => {
    const [y, x, pop, bar] = parts(el)
    const tl = gsap.timeline()
    if (y.length) tl.to(y, { scaleY: 1, duration: 0.4, ease: 'expo.out', stagger: 0.06 }, 0)
    if (x.length) tl.to(x, { scaleX: 1, duration: 0.4, ease: 'expo.out', stagger: 0.06 }, 0)
    if (pop.length) tl.to(pop, { opacity: 1, duration: 0.2, ease: 'power1.out', stagger: { amount: 0.5 } }, 0)
    if (bar.length) tl.to(bar, { scaleX: 1, duration: 0.4, ease: 'expo.out', stagger: 0.05 }, 0)
    return tl
  })
  return <Tag ref={ref} {...rest}>{children}</Tag>
}

const SOURCE = 'text-foreground-muted max-lg:text-accent lg:text-accent-xs'

function Dots({ value, label }) {
  const on = Math.round(value)
  return (
    <div className="flex flex-col gap-12">
      <div className="grid grid-cols-10 gap-3">
        {Array.from({ length: 100 }, (_, i) => <span key={i} data-pop={i < on ? '' : undefined} className={clsx('aspect-square', i < on ? 'bg-foreground/80' : 'bg-foreground/8')} />)}
      </div>
      <p className="text-h3 tabular-nums">--%</p>
      <p className="text-body-sm text-foreground-reading">{label}</p>
    </div>
  )
}

const GROUND_TILE = { '--foreground-muted': '#141314b8', '--foreground-reading': '#141314' }

function Tile({ theme, ground, label, value, source, className, children }) {
  return (
    <Chart as="li" data-theme={ground ? 'light' : theme} style={ground ? GROUND_TILE : undefined} className={clsx('relative col-span-12 flex flex-col gap-24 overflow-hidden p-24 md:col-span-6 lg:col-span-4 lg:p-32', className)}>
      {ground && <Ground tone={ground} />}
      <div className="relative flex flex-col gap-8">
        <span className="text-body-sm text-foreground-muted md:line-clamp-2 md:min-h-[2lh]">{label}</span>
        {value && <span className="text-h1 leading-none tabular-nums">{value}</span>}
      </div>
      <div className="relative mt-auto">{children}</div>
      <span className={clsx('relative truncate', SOURCE)}>{source}</span>
    </Chart>
  )
}

const HATCH = 'border border-foreground/40 text-foreground/40 bg-[repeating-linear-gradient(135deg,currentColor_0_1px,transparent_1px_7px)]'

function Columns({ bars, labels, className }) {
  return (
    <div className="flex flex-col gap-8">
      <div className={clsx('grid auto-cols-fr grid-flow-col items-end', className)}>
        {bars.map(([h, cls], i) => <div key={i} data-grow-y className={clsx('origin-bottom', cls)} style={{ height: `${h}%` }} />)}
      </div>
      <div className={clsx('grid auto-cols-fr grid-flow-col items-start', className.replace(/h-\S+/g, ''))}>
        {labels.map((l) => <span key={l} className="text-body-sm text-foreground-reading">{l}</span>)}
      </div>
    </div>
  )
}

const Track = ({ value, attr = 'data-grow-x', height = 'h-6', fill = 'bg-foreground', rail = 'bg-foreground/10' }) => (
  <div className={clsx(height, rail)}>
    <div {...{ [attr]: '' }} className={clsx('h-full origin-left', fill)} style={{ width: `${value}%` }} />
  </div>
)

const Ticks = ({ full }) => (
  <div className="flex h-32 items-end justify-between">
    {Array.from({ length: 100 }, (_, i) => <span key={i} data-pop className={clsx('w-px', i < full ? 'h-full bg-foreground' : 'h-1/2 bg-foreground/25')} />)}
  </div>
)

/** rows [label, text, width%]; hi = index of the highlighted row */
function Bars({ title, rows, source, hi = 0 }) {
  return (
    <Chart as="figure" className="flex flex-col gap-16">
      <figcaption className="text-body font-medium">{title}</figcaption>
      <ul className="flex flex-col gap-14">
        {rows.map(([label, text, width], i) => (
          <li key={label} className="flex flex-col gap-6">
            <div className="flex items-baseline justify-between gap-16 text-body-sm">
              <span className={i === hi ? undefined : 'text-foreground-reading'}>{label}</span>
              <span className="tabular-nums">{text}</span>
            </div>
            <Track value={width} attr="data-bar" height="h-8" rail="bg-foreground/6" fill={i === hi ? 'bg-foreground' : 'bg-foreground/35'} />
          </li>
        ))}
      </ul>
      <p className={SOURCE}>Source: {source}</p>
    </Chart>
  )
}

const pct = (label, v) => [label, '--%', v]
// [category, placeholder bar length]
const CATEGORIES = [['Candidate tools', 41], ['Placements', 41], ['Job search', 39], ['Trust & safety', 15], ['Integrations', 15], ['Interviews', 12], ['Analytics', 9], ['Screening', 8], ['AI calling', 12], ['Tracking', 6]]

function Part({ title, children }) {
  return (
    <section>
      <h2 className="text-h3">{title}</h2>
      <div className="mt-24 flex flex-col gap-24 lg:mt-32">{children}</div>
    </section>
  )
}

const Prose = ({ children }) => <p className="max-w-[70ch] text-prose text-foreground-reading">{children}</p>

export function StateOfWebPage() {
  return (
    <>
      <GroundHero tone="blue" title="KareerGrowth Placement Trends" body="Analyze structural updates in recruitment speed, package distribution patterns and emerging tech stack certifications. Figures will be published once confirmed.">
        <FadeUp mode="enter" delay={0.45} className="w-640 max-w-full bg-background">
          <Chart as="figure" className="flex flex-col gap-20 border border-foreground/10 p-20 lg:p-24">
            <div className="grid grid-cols-2 gap-24">
              <Dots value={91.7} label="recruitment speed, to be confirmed" />
              <Dots value={18.4} label="package distribution, to be confirmed" />
            </div>
            <p className={SOURCE}>Placeholder chart · data to be confirmed</p>
          </Chart>
        </FadeUp>
      </GroundHero>

      <div data-theme="dark">
        <div className="wrap grid grid-cols-12 gap-x-24 py-32 lg:px-64 lg:py-48">
          <article className="col-span-12 flex max-w-980 min-w-0 flex-col gap-80 pb-96 lg:col-span-9 lg:col-start-3 lg:gap-128">
            <div className="flex flex-col gap-24">
              <Prose>This report will follow how recruitment speed, package distribution and tech stack certifications change across campus and lateral hiring. No figures are published yet, so each number below is a placeholder.</Prose>
              <Facts className="max-w-560" rows={[['Sources', 'To be confirmed'], ['Platform data', 'To be confirmed'], ['License', 'To be confirmed'], ['Updated', 'Date to be confirmed']]} />
            </div>

            <Part title="The headline numbers">
              <ul className="grid grid-cols-12 gap-px border border-border bg-border">
                <Tile theme="light" className="hidden md:row-span-2 md:flex" label="Placement cohorts: applications compared with offers made" value="--%" source="Data to be confirmed">
                  <Columns className="h-220 gap-16 lg:h-400" bars={[[91.7, 'bg-foreground'], [18.4, 'bg-foreground']]} labels={['Applications --%', 'Offers --%']} />
                </Tile>
                <Tile theme="dark" label="Students placed this season" value="--%" source="Data to be confirmed"><Ticks full={2} /></Tile>
                <Tile ground="blue" label="Assessments taken with AI proctoring turned on" value="--%" source="Data to be confirmed"><Ticks full={100} /></Tile>
                <Tile theme="dark" label="Resumes that pass an initial ATS screening check" value="--%" source="Data to be confirmed">
                  <div className="flex flex-col gap-12">
                    {[['Campus', 40], ['Lateral', 44]].map(([label, v]) => (
                      <div key={label} className="flex flex-col gap-6">
                        <div className="flex justify-between gap-12 text-body-sm"><span className="text-foreground-reading">{label}</span><span className="tabular-nums">--%</span></div>
                        <Track value={v} />
                      </div>
                    ))}
                  </div>
                </Tile>
                <Tile theme="dark" label="Students who complete all four mock interview rounds" value="--%" source="Data to be confirmed">
                  <div className="grid w-full max-w-220 grid-cols-10 gap-3">
                    {Array.from({ length: 100 }, (_, i) => <span key={i} data-pop={i < 48 ? '' : undefined} className={clsx('aspect-square', i < 48 ? 'bg-foreground' : 'bg-foreground/10')} />)}
                  </div>
                </Tile>
                <Tile theme="dark" label="Users of each KareerGrowth workspace" source="Data to be confirmed">
                  <div className="grid grid-cols-2 items-end gap-x-24 gap-y-8">
                    <span className="text-h2 leading-none tabular-nums">--%</span>
                    <span className="text-h2 leading-none tabular-nums">--%</span>
                    <span className="text-body-sm text-foreground-reading">Candidates</span>
                    <span className="text-body-sm text-foreground-reading">Recruiters</span>
                    <Track value={69.9} />
                    <Track value={44.8} />
                  </div>
                </Tile>
                <Tile theme="dark" label="Interviews with AI feedback" value="--%" source="Data to be confirmed">
                  <Columns className="h-140 gap-12" bars={[[84, HATCH], [29, 'bg-foreground']]} labels={['Practised --%', 'Improved --%']} />
                </Tile>
                <Tile ground="violet" label="Placement drives run online" value="--%" source="Data to be confirmed">
                  <Columns className="h-140 gap-12" bars={[[34, HATCH], [50, 'bg-foreground']]} labels={['Earlier --%', 'Latest --%']} />
                </Tile>
              </ul>
            </Part>

            <Part title="Where the platform is focused">
              <Bars title="Features by category" rows={CATEGORIES.map(([label, n]) => [label, '-- · --%', (n / 41) * 100])} source="Data to be confirmed" />
              <Prose>KareerGrowth connects candidate tools, placement workflows, job search, integrity checks, integrations and interview practice in one platform. How activity is spread across these categories will be reported once the data has been confirmed; until then the bars above are placeholders only.</Prose>
            </Part>

            <Part title="The campus and lateral gap">
              <div className="grid gap-24 md:grid-cols-2">
                <Bars title="Hiring by track" rows={[pct('Campus', 69.9), pct('Lateral', 44.8)]} source="Data to be confirmed" />
                <Bars title="Weekly applications" hi={1} rows={[['Job boards', '--', 100], ['Campus drives', '--', 6.4]]} source="Data to be confirmed" />
              </div>
              <Prose>Campus and lateral hiring follow different rhythms. Placement cells coordinate drives, schedules and mock preparation around the academic calendar, while recruiters fill roles all year through job boards and referrals. KareerGrowth brings both into one connected place, with verified student profiles, assessments and direct channels to employers, so that the two can be compared once figures are available.</Prose>
            </Part>

            <Part title="Skills, integrity, and AI">
              <div className="grid items-start gap-24 md:grid-cols-2">
                <Bars title="Skill assessment results" hi={1} rows={[pct('Coding proficiency', 97), pct('Aptitude and reasoning', 77), pct('Communication and soft skills', 48)]} source="Data to be confirmed" />
                <Bars title="Candidates and AI practice" hi={1} rows={[pct('Use AI mock interviews', 84), pct('Use AI resume suggestions', 29)]} source="Data to be confirmed" />
              </div>
              <Prose>Employability is more than one score. KareerGrowth benchmarks domain knowledge, coding proficiency, aptitude and soft skills, and adds speech and delivery feedback from AI mock interviews. Integrity matters as much as ability, so assessments are proctored and offers can be checked against known scam signals. Predictive readiness scores help placement teams see who needs support before drives begin. Results will appear here once they are confirmed.</Prose>
            </Part>

            <Part title="Methodology">
              <Prose>The method for this report is to be confirmed. When figures are published, each one will be dated and attributed inline, with the source of the data and how it was collected. Nothing on this page is a measured result yet, and the charts show layout only.</Prose>
              <div className="border-l-2 border-foreground/15 bg-foreground/4 px-16 py-12 text-body-sm">
                <p className="font-medium">Cite this</p>
                <p className="break-words text-foreground-reading">KareerGrowth, Placement Trends, https://kareergrowth.com/state-of-web-animation</p>
              </div>
            </Part>

            <aside className="flex flex-col items-start gap-12 bg-foreground/4 p-24">
              <p className="text-body font-medium">Hiring and placements, connected.</p>
              <p className="text-body-sm text-foreground-reading">KareerGrowth is one platform for candidates, recruiters and colleges. Price to be confirmed.</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-24 gap-y-12">
                <Btn href="/animations" size="sm">Explore features</Btn>
                <TextLink href="/pricing" className="text-body-sm">See plans</TextLink>
              </div>
            </aside>
          </article>
        </div>
      </div>
    </>
  )
}
