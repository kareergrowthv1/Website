import { Arrow, Check, Dot, Fig, ink, Label, person, Sheet, Slab, spark, useHoverLoop } from './shared'

// ---------------------------------------------------------------- Resume Studio: template → AI rewrite → PDF

const AI_LINES = 'M58 82h64M58 91h52M58 100h60'

function Pdf({ accent }) {
  return (
    <g>
      <Sheet x={214} y={24} w={56} h={74} accent={accent} />
      <Label x={242} y={68} accent={accent}>
        PDF
      </Label>
      <path d="M242 106v18M236 118l6 6 6-6M228 126v7h28v-7" fill="none" {...ink(accent)} />
    </g>
  )
}

function ResumeStudio() {
  const ref = useHoverLoop((t) => {
    const [doc, ai, pdf, link, hit, mark, lines] = ['doc', 'ai', 'pdf', 'link', 'hit', 'mark', 'line'].map(t.all)
    t.hide([...doc, ...ai, ...pdf, ...link, ...hit, ...lines], 0)
    t.enter(doc, 0.3)
    t.enter(ai, 0.9, { x: 10 })
    t.flash(mark, 1.1, 2.2)
    t.show(lines, 1.25, 0.01)
    t.grow(lines, 1.25, 0.3, 0.2)
    t.show(link, 2.2)
    t.flash(t.all('arrow'), 2.2, 2.8)
    t.enter(pdf, 2.6, { x: -10 })
    t.show(hit, 3.1)
  })
  return (
    <Fig ref={ref} label="A resume template gets AI writing help on one section and is downloaded as a PDF.">
      <g data-doc="">
        <path d="M52 14V6H144V128H136" fill="none" strokeOpacity={0.3} />
        <Sheet x={44} y={14} w={92} h={122}>
          <path d={`${person(60, 30, 0.8)}M76 30h38M76 38h22M54 52h72M54 62h56`} fill="none" />
          <rect x={52} y={74} width={76} height={34} fill="none" strokeDasharray="3 3" />
          <path d="M54 118h68M54 126h44" />
        </Sheet>
        {AI_LINES.split(/(?=M)/).map((d) => (
          <path key={d} data-line="" d={d} strokeOpacity={0.9} />
        ))}
      </g>
      <g data-ai="">
        <path d="M128 91h16" strokeOpacity={0.5} strokeDasharray="2 2" />
        <path d={spark(151, 91)} strokeOpacity={0.9} />
      </g>
      <g data-mark="" opacity={0} stroke="var(--brand)">
        <path d={spark(151, 91)} />
        <rect x={52} y={74} width={76} height={34} fill="none" />
        <path d={AI_LINES} />
      </g>
      <Arrow x={166} y={72} to={200} />
      <g data-pdf="">
        <Pdf />
        <g data-hit="">
          <Pdf accent />
        </g>
      </g>
      <Label x={90} y={158}>
        Template
      </Label>
      <Label x={242} y={158}>
        Download
      </Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- ATS resume score: resume vs job, match and gap

const ARCS = ['M118 52A32 32 0 0 1 127.4 29.4', 'M127.4 29.4A32 32 0 0 1 150 20', 'M150 20A32 32 0 0 1 172.6 29.4']

function AtsScore() {
  const ref = useHoverLoop((t) => {
    const [resume, job, arcs, needle, match, gap, score] = ['resume', 'job', 'arc', 'needle', 'match', 'gap', 'score'].map(t.all)
    t.hide([...resume, ...job, ...arcs, ...needle, ...match, ...gap, ...score], 0)
    t.enter(resume, 0.3, { x: -10 })
    t.enter(job, 0.5, { x: 10 })
    match.forEach((el, i) => {
      t.show(el, 1 + i * 0.5)
      t.flash(el.querySelector('[data-on]'), 1 + i * 0.5, 1.45 + i * 0.5)
    })
    t.show([...needle, ...score], 2)
    t.tween(needle, { rotation: -135, svgOrigin: '150 52' }, { rotation: 0, svgOrigin: '150 52', ease: 'power2.inOut' }, 2.1, 0.7)
    arcs.forEach((el, i) => t.show(el, 2.25 + i * 0.2))
    t.enter(gap, 3.1)
  })
  return (
    <Fig ref={ref} label="A resume is compared with a job description: a match gauge, two matching points and one point to improve.">
      <g data-resume="">
        <Sheet x={18} y={20} w={66} h={116}>
          <path d={`${person(32, 36, 0.8)}M46 38h22M28 60h46M28 84h42M28 104h34`} fill="none" />
        </Sheet>
        <Label x={51} y={158}>
          Resume
        </Label>
      </g>
      <g data-job="">
        <Sheet x={216} y={20} w={66} h={116}>
          <path d="M226 36h36M226 46h24M226 60h46M226 84h42M226 104h34" />
        </Sheet>
        <Label x={249} y={158}>
          Job description
        </Label>
      </g>

      <path data-score="" d="M118 52A32 32 0 0 1 182 52" fill="none" strokeOpacity={0.35} strokeWidth={4} />
      {ARCS.map((d) => (
        <path key={d} data-arc="" d={d} fill="none" strokeOpacity={0.9} strokeWidth={4} />
      ))}
      <g data-needle="">
        <path d="M150 52l15-15" strokeWidth={1.5} />
        <circle cx={150} cy={52} r={3} />
      </g>
      <g data-score="">
        <Label x={150} y={69}>
          Match
        </Label>
      </g>

      {[84, 104].map((y) => (
        <g key={y} data-match="">
          <path d={`M88 ${y}H138M162 ${y}H212`} strokeOpacity={0.5} strokeDasharray="3 3" />
          <Check x={150} y={y} />
          <g data-on="" opacity={0}>
            <path d={`M88 ${y}H138M162 ${y}H212`} stroke="var(--brand)" strokeDasharray="3 3" />
            <Check x={150} y={y} accent />
          </g>
        </g>
      ))}

      <g data-gap="" stroke="var(--brand)" fill="none">
        <path d="M28 124h42" strokeDasharray="3 3" />
        <path d="M226 124h46" />
        <path d="M88 124H138M162 124H212" strokeDasharray="3 3" />
        <circle cx={150} cy={124} r={9} />
        <path d="M145 124h10M150 119v10" strokeWidth={1.5} />
        <Label x={150} y={158} accent>
          To improve
        </Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- Multi-board job search: five boards → one list

const BOARDS = ['LinkedIn', 'Indeed', 'Naukri', 'Monster', 'Google']
const rowY = (i) => 6 + i * 32

function JobList({ accent }) {
  return (
    <g>
      <Slab x={196} y={16} w={90} h={132} accent={accent} />
      <Label x={241} y={34} accent={accent}>
        All jobs
      </Label>
    </g>
  )
}

function JobSearch() {
  const ref = useHoverLoop((t) => {
    const [boards, hits, feeds, rows, list, lit, dot] = ['board', 'hit', 'feed', 'row', 'list', 'lit', 'dot'].map(t.all)
    t.hide([...boards, ...feeds, ...rows, ...list, ...lit], 0)
    t.show(list, 0.3)
    boards.forEach((el, i) => t.enter(el, 0.35 + i * 0.08, { x: -10 }))
    BOARDS.forEach((_, i) => {
      const at = 1.1 + i * 0.5
      t.flash(hits[i], at, at + 0.45)
      t.show(feeds[i], at)
      t.travel(dot[0], [90, rowY(i) + 11], [184, 82], at, 0.4)
      t.enter(rows[i], at + 0.4, { x: -8 }, 0.2)
    })
    t.show(lit, 3.8)
  })
  return (
    <Fig ref={ref} label="Jobs from LinkedIn, Indeed, Naukri, Monster and Google are collected into one list.">
      {BOARDS.map((name, i) => (
        <g key={name}>
          <path data-feed="" d={`M90 ${rowY(i) + 11}L184 82`} fill="none" strokeOpacity={0.4} strokeDasharray="3 3" />
          <g data-board="">
            <Slab x={14} y={rowY(i)} w={76} h={22} />
            <Label x={52} y={rowY(i) + 15}>
              {name}
            </Label>
            <g data-hit="" opacity={0}>
              <Slab x={14} y={rowY(i)} w={76} h={22} accent />
              <Label x={52} y={rowY(i) + 15} accent>
                {name}
              </Label>
            </g>
          </g>
        </g>
      ))}
      <g data-list="">
        <path d="M179 78l5 4-5 4" fill="none" strokeOpacity={0.5} />
        <JobList />
        <g data-lit="">
          <JobList accent />
        </g>
      </g>
      {BOARDS.map((name, i) => {
        const y = 46 + i * 20
        return (
          <g key={name} data-row="" strokeOpacity={0.6}>
            <path d={`M206 ${y}h12v9h-12ZM209 ${y}v-3h6v3`} />
            <path d={`M226 ${y + 1}h46M226 ${y + 8}h28`} />
          </g>
        )
      })}
      <Dot />
    </Fig>
  )
}

// ---------------------------------------------------------------- Job application tracker: Saved → Applied → Active

const STAGES = ['Saved', 'Applied', 'Active']

function JobCard({ x, y, accent }) {
  return (
    <Slab x={x} y={y} w={68} h={30} accent={accent}>
      <path d={`M${x + 8} ${y + 8}h10v14l-5-4-5 4Z`} fill="none" />
      <path d={`M${x + 26} ${y + 11}h32M${x + 26} ${y + 20}h20`} />
    </Slab>
  )
}

function Tracker() {
  const ref = useHoverLoop((t) => {
    const [cols, others, card, hit, done, heads] = ['col', 'other', 'card', 'hit', 'done', 'head'].map(t.all)
    t.hide([...cols, ...others, ...card, ...done], 0)
    cols.forEach((el, i) => t.enter(el, 0.3 + i * 0.12))
    others.forEach((el, i) => t.enter(el, 0.75 + i * 0.12))
    t.tween(card, { x: 0 }, { x: -192 }, 0.3, 0.01) // while hidden, wait in the first column
    t.show(hit, 0.3, 0.01)
    t.show(card, 1.3)
    t.flash(heads[0], 1.3, 2)
    t.tween(card, { x: -192 }, { x: -96, ease: 'power2.inOut' }, 2.1, 0.5)
    t.flash(heads[1], 2.4, 3.1)
    t.tween(card, { x: -96 }, { x: 0, ease: 'power2.inOut' }, 3.2, 0.5)
    t.flash(heads[2], 3.5, 4.2)
    t.enter(done, 3.8)
  })
  return (
    <Fig ref={ref} label="A saved job moves from Saved to Applied to Active, so you can follow each application's status.">
      {STAGES.map((name, i) => (
        <g key={name} data-col="">
          <rect x={10 + i * 96} y={28} width={82} height={134} fill="none" strokeOpacity={0.3} strokeDasharray="3 3" />
          <Label x={51 + i * 96} y={17}>
            {name}
          </Label>
          <g data-head="" opacity={0}>
            <Label x={51 + i * 96} y={17} accent>
              {name}
            </Label>
          </g>
        </g>
      ))}
      {[[19, 80], [19, 122], [115, 80]].map(([x, y]) => (
        <g key={`${x}-${y}`} data-other="">
          <JobCard x={x} y={y} />
        </g>
      ))}
      <g data-card="">
        <JobCard x={211} y={38} />
        <g data-hit="">
          <JobCard x={211} y={38} accent />
        </g>
      </g>
      <g data-done="">
        <circle cx={251} cy={96} r={11} fill="none" stroke="var(--brand)" />
        <Check x={251} y={96} accent />
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- Browser job copilot: match, tailor, autofill

const FIELDS = [52, 82, 112]
const ACTIONS = [
  ['ATS match', 40, 'M179 58a8 8 0 0 1 16 0M187 58l4-5'],
  ['Tailor', 76, spark(187, 91)],
  ['Autofill', 112, 'M180 122h14M180 128h9M180 134h14'],
]

function Action({ name, y, icon, accent }) {
  return (
    <g {...ink(accent)}>
      <rect x={172} y={y} width={106} height={28} />
      <path d={icon} fill="none" />
      <Label x={202} y={y + 18} anchor="start" accent={accent}>
        {name}
      </Label>
    </g>
  )
}

function Copilot() {
  const ref = useHoverLoop((t) => {
    const [page, panel, hits, values, done] = ['page', 'panel', 'hit', 'value', 'done'].map(t.all)
    t.hide([...page, ...panel, ...values, ...done], 0)
    t.hide(hits[2], 0)
    t.enter(page, 0.3)
    t.enter(panel, 0.9, { x: 14 })
    t.flash(hits[0], 1.4, 2.1)
    t.flash(hits[1], 2.2, 2.9)
    t.show(hits[2], 3)
    t.show(values, 3.2, 0.01)
    t.grow(values, 3.2, 0.3, 0.3)
    t.show(done, 4.2)
  })
  return (
    <Fig ref={ref} label="A browser side panel checks ATS match, tailors your resume and autofills a job application form.">
      <Slab x={12} y={6} w={276} h={150} />
      <g strokeOpacity={0.5}>
        <path d="M12 24H288" />
        {[22, 31, 40].map((cx) => (
          <circle key={cx} cx={cx} cy={15} r={2.5} />
        ))}
        <rect x={54} y={11} width={150} height={8} rx={4} />
      </g>
      <g data-page="" strokeOpacity={0.5}>
        <path d="M26 40h66" />
        {FIELDS.map((y) => (
          <rect key={y} x={26} y={y} width={126} height={20} />
        ))}
        <rect x={26} y={140} width={48} height={10} />
      </g>
      {FIELDS.map((y, i) => (
        <path key={y} data-value="" d={`M34 ${y + 10}h${[70, 96, 52][i]}`} stroke="var(--brand)" strokeWidth={2} />
      ))}
      <g data-done="">
        {FIELDS.map((y) => (
          <Check key={y} x={141} y={y + 10} accent />
        ))}
      </g>
      <g data-panel="">
        <path d="M164 24V156" strokeOpacity={0.5} />
        {ACTIONS.map(([name, y, icon]) => (
          <g key={name}>
            <Action name={name} y={y} icon={icon} />
            <g data-hit="" opacity={name === 'Autofill' ? 1 : 0}>
              <Action name={name} y={y} icon={icon} accent />
            </g>
          </g>
        ))}
      </g>
    </Fig>
  )
}

// one component per box, in the order of data.js
export const figuresC1 = [ResumeStudio, AtsScore, JobSearch, Tracker, Copilot]
