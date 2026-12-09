import { useState } from 'react'
import { Button, Container, FadeUp, HeadingWipe, Section, Segmented } from '../../components'
import { candidates, recruiters } from './features/data'
import { figuresC1 } from './features/figuresC1'
import { figuresC2 } from './features/figuresC2'
import { figuresC3 } from './features/figuresC3'
import { figuresR1 } from './features/figuresR1'
import { figuresR2 } from './features/figuresR2'
import { InterviewFigure } from './InterviewFigure'
import { ShortlistFigure } from './ShortlistFigure'

// student drawings, put in the order of data.js `candidates`
const [studio, ats, search, tracker, extension] = figuresC1
const [letter, coding, courses, offer, portfolio] = figuresC2
const [linkedin, interview, freshJobs, roadmap, car, negotiator, posts, assistant, quiz] = figuresC3
const studentFigures = [studio, linkedin, search, interview, portfolio, courses, letter, tracker, extension, offer, ats, coding, freshJobs, roadmap, car, negotiator, posts, assistant, quiz]

// `featured`: [title, sentence, figure] of the wide card that closes each tab
const GROUPS = {
  students: {
    label: 'Students',
    featured: ['AI interviews done right', '4-round AI interview sim covering Communication, Technical, HR and Aptitude with instant feedback.', InterviewFigure],
    items: candidates,
    figures: studentFigures,
  },
  recruiters: {
    label: 'Recruiters',
    featured: ['Shortlists that win time', 'From job description to shortlist in days, not months, with AI screening and ranking.', ShortlistFigure],
    items: recruiters,
    figures: [...figuresR1, ...figuresR2],
  },
}
// Which boxes each tab shows: the first two are the big top cards, the next three the row below.
// Swap titles here (exact title from data.js, or the featured title) to change the picks.
const MAIN_IDS = {
  students: ['AI interviews done right', 'Resume Studio', 'Multi-board job search', 'Application Tracker', 'Fake offer detection'],
  recruiters: ['Shortlists that win time', 'ATS platform', 'AI interview', 'Google Calendar and Teams', 'Bulk candidate email'],
}
// true = restore the previous full grid (every box + the closing wide card)
const SHOW_ALL = false

const AUDIENCES = Object.entries(GROUPS).map(([value, { label }]) => ({ value, label }))

const GRID = 'grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2'

// The closing card takes whatever the last row has left, so the grid never has a hole. `count` = boxes before it.
// It puts the drawing beside the text wherever it is wider than one column.
function closing(count) {
  const md = count % 2
    ? { card: '', figure: '', text: '' }
    : { card: 'md:col-span-2 md:flex-row md:items-center', figure: 'md:h-200 md:w-3/5', text: 'md:flex-1' }
  const lg = [
    { card: 'lg:col-span-3 lg:flex-row lg:items-center', figure: 'lg:h-260 lg:w-3/5', text: 'lg:flex-1' },
    { card: 'lg:col-span-2 lg:flex-row lg:items-center', figure: 'lg:h-260 lg:w-3/5', text: 'lg:flex-1' },
    { card: 'lg:col-span-1 lg:flex-col lg:items-stretch', figure: 'lg:h-200 lg:w-auto', text: 'lg:flex-none' },
  ][count % 3]
  return { card: `${md.card} ${lg.card}`, figure: `${md.figure} ${lg.figure}`, text: `${md.text} ${lg.text}` }
}

function Cell({ title, text, figure: Figure, span, big }) {
  return (
    <div data-iso-host className={`flex flex-col gap-32 bg-background p-24 xl:p-40 ${span?.card ?? ''}`}>
      <div className={big ? 'h-220 lg:h-300' : `h-160 ${span?.figure ?? 'lg:h-200'}`}>
        <Figure />
      </div>
      <div className={`flex flex-col gap-12 ${span?.text ?? ''}`}>
        <h3 className={big ? 'text-[20px] leading-[1.25] font-bold tracking-[-0.4px] lg:text-[24px]' : 'text-[16px] leading-[1.3] font-bold tracking-[-0.3px]'}>{title}</h3>
        <p className={big ? 'max-w-[52ch] text-body text-foreground-muted' : 'max-w-[44ch] text-body-sm text-foreground-muted'}>{text}</p>
      </div>
    </div>
  )
}

export function ClientReadySection() {
  const [audience, setAudience] = useState('students')
  const { label, featured, items, figures } = GROUPS[audience]
  const [wideTitle, wideText, WideFigure] = featured
  const all = [...items.map(([t, x], i) => ({ title: t, text: x, figure: figures[i] })), { title: wideTitle, text: wideText, figure: WideFigure }]
  const main = MAIN_IDS[audience].map((id) => all.find((c) => c.title === id))

  return (
    <Section className="section-y">
      <Container className="flex flex-col gap-48 lg:gap-64">
        <HeadingWipe text={'Hiring-ready from\nthe very first day.'} className="max-w-[18ch] text-h2" />
        <div className="flex flex-col items-center gap-24">
          <Segmented variant="invert" label="Features for" options={AUDIENCES} value={audience} onChange={setAudience} />
          {/* keyed so each side mounts fresh and its hover loops are set up again */}
          {SHOW_ALL ? (
            <div key={audience} role="tabpanel" aria-label={label} className={`${GRID} w-full lg:grid-cols-3`}>
              {items.map(([title, text], i) => (
                <Cell key={title} title={title} text={text} figure={figures[i]} />
              ))}
              <Cell title={wideTitle} text={wideText} figure={WideFigure} span={closing(items.length)} />
            </div>
          ) : (
            // phone 1 col; tablet 2 cols (last card spans both); desktop 6 cols: 2 big (3 each) + 3 (2 each)
            <div key={audience} role="tabpanel" aria-label={label} className={`${GRID} w-full lg:grid-cols-6`}>
              {main.map((c, i) => (
                <Cell
                  key={c.title}
                  {...c}
                  big={i < 2}
                  span={{ card: `${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'md:col-span-2' : ''} ${i === 4 ? 'lg:col-span-2' : ''}`, figure: '', text: '' }}
                />
              ))}
            </div>
          )}
        </div>
        <FadeUp className="flex justify-center">
          <Button href="/animations">Explore the product</Button>
        </FadeUp>
      </Container>
    </Section>
  )
}
