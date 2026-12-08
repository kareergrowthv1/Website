// student boxes added after C1/C2, same story pattern as C2: [data-s] clears, rebuilds, ends on the orange
import { clear, Line, lines, send } from './figuresC2'
import { Arrow, Check, Dot, Fig, ink, Label, person, Sheet, Slab, spark, useHoverLoop } from './shared'

// ---------------------------------------------------------------- LinkedIn Connection: find people → AI note → request

const PEOPLE = [24, 60, 96]
const Person = ({ y, accent }) => (
  <Slab x={20} y={y} w={56} h={28} accent={accent}>
    <path d={`${person(34, y + 11, 0.8)}M48 ${y + 11}h20M48 ${y + 19}h12`} fill="none" />
  </Slab>
)

function Connection() {
  const ref = useHoverLoop((t) => {
    const text = t.all('text')
    clear(t)
    t.tween(text, { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.25)
    t.enter(t.all('person'), 0.35, { x: -10 })
    t.show(t.all('pick'), 0.95)
    send(t, 0, 84, 112, 1.15)
    t.enter(t.all('note'), 1.55)
    t.show(t.all('ai'), 1.7)
    t.grow(text, 1.85, 0.3, 0.18)
    send(t, 1, 196, 224, 2.8)
    t.enter(t.all('to'), 3.2)
    t.show(t.all('sent'), 3.65)
  })
  return (
    <Fig ref={ref} label="A person is picked on LinkedIn, AI drafts a note and a connection request is sent.">
      {PEOPLE.map((y) => (
        <g key={y} data-s="" data-person="">
          <Person y={y} />
        </g>
      ))}
      <g data-s="" data-pick="">
        <Person y={60} accent />
      </g>
      <Arrow x={84} y={74} to={112} />
      <g data-s="" data-note="">
        <Sheet x={124} y={36} w={64} h={76} />
        {[[134, 56, 28], [134, 70, 44], [134, 82, 40], [134, 94, 24]].map((at) => (
          <g key={at[1]} data-text="">
            <Line at={at} />
          </g>
        ))}
      </g>
      <path data-s="" data-ai="" d={spark(188, 30)} stroke="var(--brand)" />
      <Arrow x={196} y={74} to={224} />
      <g data-s="" data-to="">
        <circle cx={258} cy={74} r={26} {...ink()} />
        <path d={person(258, 66, 1.5)} fill="none" {...ink()} />
      </g>
      <g data-s="" data-sent="">
        <circle cx={258} cy={74} r={26} fill="none" {...ink(true)} />
        <circle cx={278} cy={94} r={10} stroke="var(--brand)" />
        <Check x={278} y={94} accent />
      </g>
      <Dot />
      <Label x={48} y={152}>People</Label>
      <Label x={156} y={152}>AI note</Label>
      <Label x={258} y={152}>Request</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- Mock Interview: talk → aptitude → code → report

const ROUNDS = [
  ['Talk', 18, 'M28 60h26v18H40l-6 6v-6h-6ZM34 66h14M34 72h9'],
  ['Aptitude', 90, 'M102 62h.1M109 62h14M102 71h.1M109 71h14M102 80h.1M109 80h14'],
  ['Code', 162, 'M178 64l-8 8 8 8M190 64l8 8-8 8M187 60l-6 24'],
]
const Round = ({ x, icon, accent }) => (
  <Slab x={x} y={46} w={46} h={52} accent={accent}>
    <path d={icon} fill="none" strokeLinecap="round" />
  </Slab>
)

function MockInterview() {
  const ref = useHoverLoop((t) => {
    clear(t)
    t.enter(t.all('round'), 0.35)
    ROUNDS.forEach((_, i) => {
      const at = 0.9 + i * 0.7
      t.flash(t.all('now')[i], at, at + 0.6)
      t.show(t.all('done')[i], at + 0.4)
    })
    send(t, 0, 214, 238, 3)
    t.enter(t.all('report'), 3.4)
    t.show(t.all('score'), 3.8)
  })
  return (
    <Fig ref={ref} label="A mock interview goes through conversation, aptitude and coding rounds and ends in a report.">
      {ROUNDS.map(([name, x, icon]) => (
        <g key={name}>
          <g data-s="" data-round="">
            <Round x={x} icon={icon} />
          </g>
          <g data-now="" opacity={0}>
            <Round x={x} icon={icon} accent />
          </g>
          <g data-s="" data-done="">
            <Check x={x + 23} y={118} />
          </g>
          <Label x={x + 23} y={152}>{name}</Label>
        </g>
      ))}
      <Arrow x={214} y={72} to={238} />
      <g data-s="" data-report="">
        <Sheet x={246} y={36} w={40} h={72} />
      </g>
      <g data-s="" data-score="">
        <Sheet x={246} y={36} w={40} h={72} accent />
        <path d="M256 96V80M266 96V68M276 96V58" stroke="var(--brand)" strokeWidth={4} />
      </g>
      <Dot />
      <Label x={266} y={152}>Report</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- Fresh Jobs: search the board → open an opening

const OPENINGS = [48, 80, 112]
const Opening = ({ y, accent }) => (
  <Slab x={50} y={y} w={200} h={26} accent={accent}>
    <path d={`M62 ${y + 8}h12v10h-12ZM65 ${y + 8}v-3h6v3M86 ${y + 9}h90M86 ${y + 18}h54M218 ${y + 8}h20v10h-20Z`} fill="none" />
  </Slab>
)

function FreshJobs() {
  const ref = useHoverLoop((t) => {
    const query = t.all('query')
    clear(t)
    t.tween(query, { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.25)
    t.enter(t.all('search'), 0.35)
    t.grow(query, 0.8, 0.5)
    t.all('opening').forEach((el, i) => t.enter(el, 1.5 + i * 0.25, { x: -10 }))
    t.show(t.all('pick'), 2.7)
  })
  return (
    <Fig ref={ref} label="You search the job board and open one of the listed openings.">
      <g data-s="" data-search="">
        <rect x={50} y={14} width={200} height={20} rx={10} {...ink()} />
        <path d="M60 23a4 4 0 1 0 8 0a4 4 0 1 0-8 0M67 26l4 4" fill="none" {...ink()} />
        <g data-query="">
          <Line at={[80, 24, 70]} />
        </g>
      </g>
      {OPENINGS.map((y) => (
        <g key={y} data-s="" data-opening="">
          <Opening y={y} />
        </g>
      ))}
      <g data-s="" data-pick="">
        <Opening y={48} accent />
      </g>
      <Label x={150} y={158}>Job openings</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- Career roadmap: milestones up to the target role

const STEPS = [[34, 116], [96, 92], [158, 100], [212, 66]]
const FLAG = 'M262 62V22h24l-6 9 6 9h-24'

function Roadmap() {
  const ref = useHoverLoop((t) => {
    clear(t)
    STEPS.forEach((_, i) => {
      const at = 0.35 + i * 0.6
      t.enter(t.all('step')[i], at)
      t.flash(t.all('now')[i], at + 0.1, at + 0.6)
      t.show(t.all('done')[i], at + 0.35)
    })
    t.enter(t.all('goal'), 2.8)
    t.show(t.all('reach'), 3.3)
  })
  return (
    <Fig ref={ref} label="A roadmap of milestones, ticked off one by one, leads to the target role.">
      <path d={`M${STEPS.map((p) => p.join(' ')).join('L')}L262 62`} fill="none" strokeOpacity={0.5} strokeDasharray="3 3" />
      {STEPS.map(([x, y]) => (
        <g key={x}>
          <g data-s="" data-step="">
            <circle cx={x} cy={y} r={11} {...ink()} />
          </g>
          <g data-now="" opacity={0}>
            <circle cx={x} cy={y} r={11} {...ink(true)} />
          </g>
          <g data-s="" data-done="">
            <Check x={x} y={y} />
          </g>
        </g>
      ))}
      <g data-s="" data-goal="">
        <path d={FLAG} fill="none" {...ink()} />
      </g>
      <g data-s="" data-reach="">
        <path d={FLAG} fill="none" {...ink(true)} />
      </g>
      <Label x={62} y={152}>Milestones</Label>
      <Label x={248} y={152}>Target role</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- CAR stories: Challenge → Action → Result

const CAR = [['Challenge', 20], ['Action', 122], ['Result', 224]]
const Part = ({ x, accent }) => (
  <Slab x={x} y={44} w={56} h={62} accent={accent}>
    <path d={lines([[x + 10, 62, 36], [x + 10, 75, 36], [x + 10, 88, 24]])} />
  </Slab>
)

function CarStory() {
  const ref = useHoverLoop((t) => {
    clear(t)
    t.enter(t.all('part')[0], 0.35)
    send(t, 0, 84, 112, 0.9)
    t.enter(t.all('part')[1], 1.3)
    send(t, 1, 186, 214, 1.9)
    t.enter(t.all('part')[2], 2.3)
    t.show(t.all('mark'), 2.8)
  })
  return (
    <Fig ref={ref} label="A work story is written as Challenge, Action and Result, refined with AI.">
      {CAR.map(([name, x]) => (
        <g key={name}>
          <g data-s="" data-part="">
            <Part x={x} />
          </g>
          <Label x={x + 28} y={152}>{name}</Label>
        </g>
      ))}
      <Arrow x={84} y={74} to={112} />
      <Arrow x={186} y={74} to={214} />
      <g data-s="" data-mark="">
        <Part x={224} accent />
        <path d={spark(280, 32)} stroke="var(--brand)" />
      </g>
      <Dot />
    </Fig>
  )
}

// ---------------------------------------------------------------- Salary negotiator: your numbers → playbook

const BARS = [[30, 78], [66, 62], [102, 40]]

function Negotiator() {
  const ref = useHoverLoop((t) => {
    clear(t)
    t.all('bar').forEach((el, i) => t.enter(el, 0.35 + i * 0.35, { y: 14 }))
    send(t, 0, 142, 178, 1.5)
    t.enter(t.all('book'), 1.9)
    t.show(t.all('ai'), 2.1)
    t.all('move').forEach((el, i) => t.enter(el, 2.3 + i * 0.35, { x: -8 }))
  })
  return (
    <Fig ref={ref} label="Your current, minimum and expected pay become an AI negotiation playbook.">
      <path d="M20 120h112" strokeOpacity={0.5} />
      {BARS.map(([x, y]) => (
        <rect key={x} data-s="" data-bar="" x={x} y={y} width={22} height={120 - y} {...ink()} />
      ))}
      <Arrow x={142} y={74} to={178} />
      <g data-s="" data-book="">
        <Sheet x={192} y={22} w={88} h={102} />
      </g>
      {[48, 74, 100].map((y) => (
        <g key={y} data-s="" data-move="">
          <Check x={210} y={y} accent />
          <path d={lines([[224, y - 3, 44], [224, y + 5, 28]])} {...ink()} />
        </g>
      ))}
      <path data-s="" data-ai="" d={spark(280, 16)} stroke="var(--brand)" />
      <Dot />
      <Label x={76} y={152}>Your numbers</Label>
      <Label x={236} y={152}>Playbook</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- LinkedIn posts: idea → AI draft → saved

function Posts() {
  const ref = useHoverLoop((t) => {
    const text = t.all('text')
    clear(t)
    t.tween(text, { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.25)
    t.enter(t.all('idea'), 0.35)
    send(t, 0, 76, 104, 0.8)
    t.enter(t.all('post'), 1.2)
    t.show(t.all('ai'), 1.35)
    t.grow(text, 1.5, 0.3, 0.18)
    send(t, 1, 214, 242, 2.5)
    t.enter(t.all('saved'), 2.9)
    t.show(t.all('mark'), 3.35)
  })
  return (
    <Fig ref={ref} label="AI drafts a LinkedIn post from your idea and the post is saved.">
      <g data-s="" data-idea="">
        <path d="M44 56a14 14 0 0 1 7 26v6H37v-6a14 14 0 0 1 7-26ZM38 94h12" {...ink()} />
      </g>
      <Arrow x={76} y={74} to={104} />
      <g data-s="" data-post="">
        <Slab x={112} y={20} w={94} h={104} />
        <path d={`${person(126, 33, 0.8)}M140 32h42M140 40h24`} fill="none" {...ink()} />
        <path d="M122 82h74v32h-74ZM122 112l22-18 16 12 14-10 22 16" fill="none" {...ink()} />
        {[[122, 58, 70], [122, 70, 52]].map((at) => (
          <g key={at[1]} data-text="">
            <Line at={at} />
          </g>
        ))}
      </g>
      <path data-s="" data-ai="" d={spark(206, 16)} stroke="var(--brand)" />
      <Arrow x={214} y={74} to={242} />
      <g data-s="" data-saved="">
        <path d="M256 54h28v40l-14-11-14 11Z" {...ink()} />
      </g>
      <g data-s="" data-mark="">
        <path d="M256 54h28v40l-14-11-14 11Z" {...ink(true)} />
      </g>
      <Dot />
      <Label x={44} y={152}>Idea</Label>
      <Label x={159} y={152}>Post</Label>
      <Label x={270} y={152}>Saved</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- Shree AI assistant: ask → answer with your resume

function Assistant() {
  const ref = useHoverLoop((t) => {
    const text = t.all('text')
    clear(t)
    t.tween(text, { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.25)
    t.enter(t.all('resume'), 0.35, { x: -10 })
    t.enter(t.all('ask'), 0.9, { x: 10 })
    t.enter(t.all('answer'), 1.7)
    t.grow(text, 2.1, 0.3, 0.25)
  })
  return (
    <Fig ref={ref} label="You ask the assistant a question and it answers using your resume.">
      <g data-s="" data-resume="">
        <Sheet x={20} y={34} w={54} h={80}>
          <path d={`${person(34, 50, 0.8)}M48 52h16M30 72h34M30 84h34M30 96h22`} fill="none" />
        </Sheet>
      </g>
      <g data-s="" data-ask="">
        <path d="M166 20h116v32h-12v8l-10-8h-94Z" {...ink()} />
        <path d={lines([[178, 32, 90], [178, 42, 60]])} {...ink()} />
      </g>
      <g data-s="" data-answer="">
        <path d="M100 70h138v48h-124l-10 8v-8h-4Z" {...ink(true)} />
        <path d={spark(116, 86)} fill="none" stroke="var(--brand)" />
        {[[132, 84, 92], [132, 95, 80], [132, 106, 54]].map((at) => (
          <g key={at[1]} data-text="">
            <Line at={at} />
          </g>
        ))}
      </g>
      <Label x={47} y={152}>Resume</Label>
      <Label x={182} y={152}>Chat</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- Daily quiz: a new day → questions → answered

const OPTIONS = [54, 78, 102]
const Option = ({ y, accent }) => (
  <g {...ink(accent)}>
    <rect x={136} y={y} width={136} height={18} />
    <circle cx={147} cy={y + 9} r={4} />
    <path d={`M158 ${y + 9}h70`} />
  </g>
)

function DailyQuiz() {
  const ref = useHoverLoop((t) => {
    clear(t)
    t.enter(t.all('day'), 0.35)
    send(t, 0, 90, 116, 0.8)
    t.enter(t.all('card'), 1.2)
    t.all('option').forEach((el, i) => t.enter(el, 1.5 + i * 0.2, { x: -8 }))
    t.show(t.all('pick'), 2.7)
  })
  return (
    <Fig ref={ref} label="Each day brings a new quiz; you pick an answer.">
      <g data-s="" data-day="">
        <Slab x={22} y={46} w={58} h={56} />
        <path d="M22 62h58M36 40v12M66 40v12M34 74h8M47 74h8M60 74h8M34 88h8M47 88h8M60 88h8" {...ink()} />
      </g>
      <Arrow x={90} y={74} to={116} />
      <g data-s="" data-card="">
        <Slab x={126} y={18} w={156} h={110} />
        <path d={lines([[136, 32, 120], [136, 42, 70]])} {...ink()} />
      </g>
      {OPTIONS.map((y) => (
        <g key={y} data-s="" data-option="">
          <Option y={y} />
        </g>
      ))}
      <g data-s="" data-pick="">
        <Option y={78} accent />
        <Check x={260} y={87} accent />
      </g>
      <Dot />
      <Label x={51} y={152}>Daily</Label>
      <Label x={204} y={152}>Quiz</Label>
    </Fig>
  )
}

export const figuresC3 = [Connection, MockInterview, FreshJobs, Roadmap, CarStory, Negotiator, Posts, Assistant, DailyQuiz]
