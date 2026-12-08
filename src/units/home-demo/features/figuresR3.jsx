import { Arrow, Check, Dot, Fig, ink, Label, person, Sheet, Slab, spark, useHoverLoop } from './shared'

// [data-win] is the orange end of the story and [data-hit] a passing highlight; everything named is rebuilt on a pass
const clear = (t, ...names) => t.hide(names.flatMap(t.all), 0, 0.25)
// orange runs along the i-th arrow (all of them sit at y = 76)
const flow = (t, i, from, to, at) => {
  t.show(t.all('link')[i], at)
  t.flash(t.all('arrow')[i], at, at + 0.55)
  t.travel(t.all('dot'), [from, 76], [to, 76], at)
}

const briefcase = (x, y) => `M${x - 8} ${y - 4}h16v11h-16zM${x - 3} ${y - 4}v-3h6v3M${x - 8} ${y + 1}h16`
const envelope = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}zM${x} ${y}l${w / 2} ${h / 2} ${w / 2} ${-h / 2}`
const calendar = (x, y) => `M${x - 8} ${y - 6}h16v14h-16zM${x - 8} ${y - 1}h16M${x - 4} ${y - 9}v5M${x + 4} ${y - 9}v5`
const bubble = (x, y, w, h, tail) => `M${x} ${y}h${w}v${h}H${tail === 'right' ? x + w - 8 : x + 16}l${tail === 'right' ? '8 6v-6' : '-8 6v-6'}H${x}z`
const chain = (x, y) => `M${x - 3} ${y - 5}h-3a5 5 0 0 0 0 10h3M${x + 3} ${y - 5}h3a5 5 0 0 1 0 10h-3M${x - 4} ${y}h8`

// ---------------------------------------------------------------- 13: ATS platform

// [name, x, y, icon, wire to the hub, start of the wire]
const PARTS = [
  ['Jobs', 18, 14, briefcase(46, 32), 'M72 32H96V68H117'],
  ['Resumes', 18, 98, 'M39 105h10l5 5v21H39zM43 117h7M43 123h7', 'M72 116H96V88H117'],
  ['Candidates', 230, 14, person(258, 28), 'M225 32H204V68H183'],
  ['Stages', 230, 98, 'M242 108h32M247 116h22M252 124h12', 'M225 116H204V88H183'],
]

function Hub({ accent }) {
  return (
    <>
      <Slab x={122} y={52} w={56} h={52} accent={accent} />
      <Label x={150} y={83} accent={accent}>ATS</Label>
    </>
  )
}

function AtsPlatform() {
  const ref = useHoverLoop((t) => {
    clear(t, 'part', 'wire', 'hub', 'win')
    const parts = t.all('part')
    const wires = t.all('wire')
    const hits = t.all('hit')
    t.show(t.all('hub'), 0.3)
    parts.forEach((el, i) => {
      const at = 0.6 + i * 0.55
      t.enter(el, at, { x: i < 2 ? -8 : 8 })
      t.flash(hits[i], at, at + 0.55)
      t.show(wires[i], at + 0.25)
    })
    t.show(t.all('win'), 3, 0.4)
  })
  return (
    <Fig ref={ref} label="Jobs, resumes, candidates and hiring stages are all connected to one applicant tracking system.">
      {PARTS.map(([name, x, y, icon, wire]) => (
        <g key={name}>
          <path data-wire="" d={wire} fill="none" {...ink()} strokeDasharray="3 3" />
          <g data-part="">
            <Slab x={x} y={y} w={56} h={36} />
            <path d={icon} fill="none" {...ink()} />
            <g data-hit="" opacity={0}>
              <Slab x={x} y={y} w={56} h={36} accent />
              <path d={icon} fill="none" {...ink(true)} />
            </g>
            <Label x={x + 28} y={y + 53}>{name}</Label>
          </g>
        </g>
      ))}
      <g data-hub="">
        <Hub />
      </g>
      <g data-win="">
        <Hub accent />
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 14: AI interview

function FollowUp({ accent }) {
  return (
    <g {...ink(accent)}>
      <path d={bubble(152, 96, 118, 28)} />
      <path d={spark(166, 110)} fill="none" />
      <path d="M180 106h76M180 115h50" fill="none" />
    </g>
  )
}

function AiInterview() {
  const ref = useHoverLoop((t) => {
    clear(t, 'link', 'screen', 'ask', 'reply', 'wave', 'win', 'name')
    t.show([...t.all('screen'), ...t.all('name')], 0.3)
    t.enter(t.all('ask'), 0.7, { x: -8 })
    // the candidate answers out loud
    t.show(t.all('wave'), 1.3, 0.01)
    t.tween(t.all('bar'), { scaleY: 0.15, transformOrigin: '50% 50%' }, { scaleY: 1, stagger: 0.07, repeat: 1, yoyo: true }, 1.3, 0.25)
    flow(t, 0, 108, 140, 2)
    t.enter(t.all('reply'), 2.4, { x: 8 })
    // and the AI follows up
    t.enter(t.all('win'), 3.2, { y: 8 })
  })
  return (
    <Fig ref={ref} label="A candidate answers an interview question by voice and the AI asks a follow-up question.">
      <g data-screen="">
        <Slab x={18} y={26} w={80} h={96} />
        <path d={person(58, 52, 2)} fill="none" {...ink()} />
      </g>
      <g data-wave="" strokeOpacity={0.9}>
        {[10, 18, 12, 22, 14, 8].map((h, i) => (
          <path key={i} data-bar="" d={`M${38 + i * 8} ${100 - h / 2}v${h}`} strokeWidth={2} />
        ))}
      </g>
      <Arrow x={108} y={76} to={140} />
      <g data-ask="" {...ink()}>
        <path d={bubble(152, 16, 118, 28)} />
        <path d={spark(166, 30)} fill="none" />
        <path d="M180 26h70M180 35h42" fill="none" />
      </g>
      <g data-reply="" {...ink()}>
        <path d={bubble(172, 56, 118, 28, 'right')} />
        <path d="M182 66h96M182 75h64" fill="none" />
      </g>
      <g data-win="">
        <FollowUp accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={58} y={156}>Candidate</Label>
        <Label x={211} y={156}>AI follow-up</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 15: interview setup

const ROUNDS = [
  ['Questions', 40],
  ['Coding', 74],
  ['Aptitude', 108],
]

function InterviewSetup() {
  const ref = useHoverLoop((t) => {
    clear(t, 'link', 'source', 'set', 'round', 'win', 'name')
    const sources = t.all('source')
    const rounds = t.all('round')
    const hits = t.all('hit')
    t.enter(sources[0], 0.3, { x: -8 })
    t.enter(sources[1], 0.55, { x: -8 })
    flow(t, 0, 82, 130, 1)
    t.show([...t.all('set'), ...t.all('name')], 1.4)
    rounds.forEach((el, i) => {
      t.enter(el, 1.7 + i * 0.4, { x: -10 })
      t.flash(hits[i], 1.7 + i * 0.4, 2.1 + i * 0.4)
    })
    t.show(t.all('win'), 3.2, 0.35)
  })
  return (
    <Fig ref={ref} label="You or the AI write an interview question set with question, coding and aptitude rounds.">
      <g data-source="">
        <Slab x={22} y={32} w={44} h={36} />
        <path d={person(44, 46)} fill="none" {...ink()} />
      </g>
      <g data-source="">
        <Slab x={22} y={88} w={44} h={36} />
        <path d={spark(44, 106)} fill="none" {...ink()} />
      </g>
      <Arrow x={82} y={76} to={130} />
      <g data-set="">
        <Sheet x={142} y={14} w={130} h={128} />
      </g>
      {ROUNDS.map(([name, y]) => (
        <g key={name} data-round="">
          <rect x={152} y={y - 12} width={96} height={24} {...ink()} />
          <Label x={200} y={y + 4}>{name}</Label>
          <g data-hit="" opacity={0}>
            <rect x={152} y={y - 12} width={96} height={24} {...ink(true)} />
            <Label x={200} y={y + 4} accent>{name}</Label>
          </g>
        </g>
      ))}
      <g data-win="">
        <circle cx={266} cy={130} r={11} {...ink(true)} />
        <Check x={266} y={130} accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={44} y={156}>You or AI</Label>
        <Label x={207} y={160}>Question set</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 16: AI resume score

// [y, score bar width]; the minimum sits at x = 220
const SCORES = [
  [38, 106],
  [70, 82],
  [102, 36],
]

function ResumeScore() {
  const ref = useHoverLoop((t) => {
    clear(t, 'link', 'input', 'panel', 'row', 'min', 'win', 'name')
    t.enter(t.all('input'), 0.3, { x: -8 })
    flow(t, 0, 74, 108, 0.9)
    t.show([...t.all('panel'), ...t.all('name')], 1.3)
    t.show(t.all('row'), 1.5, 0.01)
    t.grow(t.all('score'), 1.5, 0.6, 0.2)
    t.show(t.all('min'), 2.5)
    t.enter(t.all('win'), 3, { x: -8 })
  })
  return (
    <Fig ref={ref} label="Each resume is scored against the job, and candidates above the minimum score can be invited.">
      <g data-input="">
        <Sheet x={20} y={18} w={42} h={54}>
          <path d={person(33, 32)} fill="none" />
          <path d="M28 52h26M28 61h20" />
        </Sheet>
      </g>
      <g data-input="">
        <Slab x={20} y={90} w={42} h={36} />
        <path d={briefcase(41, 108)} fill="none" {...ink()} />
      </g>
      <Arrow x={74} y={76} to={108} />
      <g data-panel="">
        <Slab x={118} y={16} w={168} h={114} />
      </g>
      {SCORES.map(([y, w]) => (
        <g key={y} data-row="">
          <path d={person(136, y - 4, 0.8)} fill="none" {...ink()} />
          <path data-score="" d={`M152 ${y}h${w}`} strokeOpacity={0.6} strokeWidth={6} />
        </g>
      ))}
      <path data-min="" d="M220 24v98" fill="none" strokeOpacity={0.8} strokeDasharray="3 3" />
      <g data-win="">
        <Check x={272} y={38} accent />
        <Check x={272} y={70} accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={41} y={156}>Resume + job</Label>
        <Label x={220} y={156}>Minimum score</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 17: public application link

function Applicant({ y, accent }) {
  return (
    <g {...ink(accent)}>
      <rect x={230} y={y} width={54} height={24} />
      <path d={person(242, y + 9, 0.8)} fill="none" />
      <path d={`M254 ${y + 12}h22`} fill="none" />
    </g>
  )
}

function PublicLink() {
  const ref = useHoverLoop((t) => {
    clear(t, 'link', 'url', 'form', 'upload', 'list', 'old', 'win', 'name')
    t.tween(t.all('field'), { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.2)
    t.enter(t.all('url'), 0.3)
    flow(t, 0, 68, 98, 0.8)
    t.show([...t.all('form'), ...t.all('name')], 1.2)
    t.enter(t.all('upload'), 1.5, { y: 10 })
    t.grow(t.all('field'), 1.9)
    t.show([...t.all('list'), ...t.all('old')], 2.4)
    flow(t, 1, 190, 216, 2.5)
    t.enter(t.all('win'), 2.95, { x: -10 })
  })
  return (
    <Fig ref={ref} label="An applicant opens a public job link, uploads a resume, and appears in the candidate list.">
      <g data-url="">
        <Slab x={18} y={56} w={42} h={40} />
        <path d={chain(39, 76)} fill="none" {...ink()} />
      </g>
      <Arrow x={68} y={76} to={98} />
      <g data-form="">
        <Sheet x={110} y={20} w={68} h={112}>
          <path d={person(124, 35)} fill="none" />
          <path d="M118 104h52v20h-52z" strokeDasharray="3 2" />
        </Sheet>
      </g>
      <path data-upload="" d="M144 121v-13M138 113l6-6 6 6" fill="none" strokeOpacity={0.9} />
      <g fill="none" {...ink()}>
        {[[58, 48], [72, 38], [86, 44]].map(([y, w]) => (
          <path key={y} data-field="" d={`M120 ${y}h${w}`} />
        ))}
      </g>
      <Arrow x={190} y={76} to={218} />
      <g data-list="">
        <Slab x={226} y={22} w={62} h={108} />
      </g>
      {[62, 94].map((y) => (
        <g key={y} data-old="">
          <Applicant y={y} />
        </g>
      ))}
      <g data-win="">
        <Applicant y={30} accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={39} y={156}>Job link</Label>
        <Label x={144} y={156}>Apply</Label>
        <Label x={257} y={156}>Candidates</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 18: test invitations

function TestCard({ accent }) {
  return (
    <Slab x={216} y={46} w={68} h={60} accent={accent}>
      <path d={chain(250, 64)} fill="none" />
      <path d="M232 88h1M241 88h1M250 88h1M259 88h1M268 88h1" strokeWidth={3} strokeLinecap="round" />
    </Slab>
  )
}

const WIRE_UP = 'M72 76H92V40H108'
const WIRE_DOWN = 'M92 76V112H108'

function Invites() {
  const ref = useHoverLoop((t) => {
    clear(t, 'link', 'who', 'wire', 'channel', 'card', 'win', 'name')
    const channels = t.all('channel')
    t.enter(t.all('who'), 0.3)
    t.show(t.all('wire'), 0.8)
    t.enter(channels[0], 1.1, { x: -10 })
    t.enter(channels[1], 1.4, { x: -10 })
    t.show(t.all('name'), 1.4)
    flow(t, 0, 168, 204, 2)
    t.show(t.all('card'), 2.4)
    t.show(t.all('win'), 2.9, 0.35)
  })
  return (
    <Fig ref={ref} label="A candidate is sent a private test link and code by email, and by WhatsApp when it is set up.">
      <g data-who="">
        <Slab x={22} y={56} w={42} h={40} />
        <path d={person(43, 70, 1.3)} fill="none" {...ink()} />
      </g>
      <path data-wire="" d={WIRE_UP} fill="none" strokeOpacity={0.5} strokeDasharray="3 3" />
      <path data-wire="" d={WIRE_DOWN} fill="none" strokeOpacity={0.5} strokeDasharray="3 3" />
      <g data-channel="">
        <Slab x={116} y={22} w={46} h={36} />
        <path d={envelope(126, 31, 26, 18)} fill="none" {...ink()} />
      </g>
      <g data-channel="">
        <path d={bubble(116, 94, 46, 32)} {...ink()} />
        <path d="M126 105h26M126 114h18" fill="none" {...ink()} />
      </g>
      <Arrow x={170} y={76} to={204} />
      <g data-card="">
        <TestCard />
      </g>
      <g data-win="">
        <TestCard accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={139} y={76}>Email</Label>
        <Label x={139} y={150}>WhatsApp</Label>
        <Label x={250} y={134}>Test link</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 19: recruiter performance

// [y, activity bar width, invites, recommended]
const RECRUITERS = [
  [60, 96, 14, 8],
  [90, 68, 9, 5],
  [120, 44, 6, 2],
]

function Recruiter({ r: [y, w, invites, recommended], accent }) {
  return (
    <g {...ink(accent)}>
      <path d={person(32, y - 4, 0.9)} fill="none" />
      <path d={`M50 ${y}h${w}`} strokeWidth={7} data-activity={accent ? undefined : ''} />
      <Label x={202} y={y + 4} accent={accent}>{invites}</Label>
      <Label x={254} y={y + 4} accent={accent}>{recommended}</Label>
    </g>
  )
}

function Performance() {
  const ref = useHoverLoop((t) => {
    clear(t, 'board', 'row', 'win')
    t.show(t.all('board'), 0.3)
    t.all('row').forEach((el, i) => t.enter(el, 0.7 + i * 0.35, { x: -8 }))
    t.grow(t.all('activity'), 0.8, 0.5, 0.35)
    t.show(t.all('win'), 2.4, 0.4)
  })
  return (
    <Fig ref={ref} label="A table compares recruiters by activity, interviews scheduled and candidates recommended.">
      <g data-board="">
        <Slab x={18} y={16} w={268} h={122}>
          <path d="M18 40h268" />
        </Slab>
        <Label x={50} y={32} anchor="start">Activity</Label>
        <Label x={202} y={32}>Invites</Label>
        <Label x={254} y={32}>Picks</Label>
      </g>
      {RECRUITERS.map((r) => (
        <g key={r[0]} data-row="">
          <Recruiter r={r} />
        </g>
      ))}
      <g data-win="">
        <Recruiter r={RECRUITERS[0]} accent />
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 20: Slack notifications

const NOTICES = [
  ['Scheduled', 54],
  ['Rescheduled', 84],
  ['Cancelled', 114],
]

function Notice({ n: [name, y], accent }) {
  return (
    <g {...ink(accent)}>
      <rect x={146} y={y - 12} width={128} height={24} />
      <path d={calendar(162, y)} fill="none" />
      <Label x={180} y={y + 4} anchor="start" accent={accent}>{name}</Label>
    </g>
  )
}

function Slack() {
  const ref = useHoverLoop((t) => {
    clear(t, 'link', 'event', 'channel', 'note', 'panel', 'win', 'name')
    const notes = t.all('note')
    t.enter(t.all('event'), 0.3)
    t.show([...t.all('channel'), ...t.all('name')], 0.7)
    flow(t, 0, 76, 124, 1)
    notes.forEach((el, i) => t.enter(el, 1.4 + i * 0.45, { x: -10 }))
    t.show(t.all('win'), 2.75, 0.35)
    t.enter(t.all('panel'), 3.1, { y: 8 })
  })
  return (
    <Fig ref={ref} label="Interview scheduled, rescheduled and cancelled notices are posted to a Slack channel and sent to the panel.">
      <g data-event="">
        <Slab x={22} y={56} w={46} h={40} />
        <path d={calendar(45, 76)} fill="none" {...ink()} />
      </g>
      <Arrow x={76} y={76} to={124} />
      <g data-channel="">
        <Slab x={136} y={14} w={148} h={118}>
          <path d="M136 34h148" />
          <path d="M147 19l-2 11M153 19l-2 11M143 22h12M142 27h12" fill="none" />
        </Slab>
      </g>
      {NOTICES.map((n, i) => (
        <g key={n[0]} data-note="">
          <Notice n={n} />
          {i === 2 && (
            <g data-win="">
              <Notice n={n} accent />
            </g>
          )}
        </g>
      ))}
      <g data-panel="" fill="none" {...ink()}>
        <path d={`${person(30, 118, 0.8)}${person(46, 118, 0.8)}${person(62, 118, 0.8)}`} />
      </g>
      <Dot />
      <g data-name="">
        <Label x={46} y={156}>Panel</Label>
        <Label x={210} y={156}>Slack channel</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 21: activity inbox

const FEED = [
  [32, calendar(66, 32), 108],
  [64, person(66, 60), 84],
  [96, 'M58 92h14l-4-4M74 100H60l4 4', 124],
  [128, briefcase(66, 128), 96],
]

function Item({ f: [y, icon, w], accent }) {
  return (
    <g {...ink(accent)}>
      <Slab x={46} y={y - 13} w={208} h={26} accent={accent} />
      <path d={icon} fill="none" />
      <path d={`M88 ${y - 4}h${w}M88 ${y + 5}h${w * 0.6}`} fill="none" />
      <path d={`M226 ${y}h16`} fill="none" />
    </g>
  )
}

function Inbox() {
  const ref = useHoverLoop((t) => {
    clear(t, 'item', 'win')
    const items = t.all('item')
    // oldest first, each new one lands on top
    ;[...items].reverse().forEach((el, i) => t.enter(el, 0.3 + i * 0.45, { y: -10 }))
    t.show(t.all('win'), 2.3, 0.4)
  })
  return (
    <Fig ref={ref} label="One feed of interviews scheduled, candidates added, status changes and jobs posted.">
      {FEED.map((f) => (
        <g key={f[0]} data-item="">
          <Item f={f} />
        </g>
      ))}
      <g data-win="">
        <Item f={FEED[0]} accent />
        <circle cx={264} cy={32} r={3} fill="var(--brand)" stroke="none" />
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 22: credits and invoices

function Download({ accent }) {
  return (
    <g {...ink(accent)}>
      <circle cx={262} cy={116} r={12} />
      <path d="M262 109v12M257 117l5 5 5-5" fill="none" />
    </g>
  )
}

function Billing() {
  const ref = useHoverLoop((t) => {
    clear(t, 'link', 'meter', 'invoice', 'get', 'win', 'name')
    t.show([...t.all('meter'), ...t.all('name')], 0.3)
    t.grow(t.all('used'), 0.6, 0.5, 0.3)
    flow(t, 0, 150, 194, 1.7)
    t.enter(t.all('invoice'), 2.1, { x: 10 })
    t.enter(t.all('get'), 2.6)
    t.show(t.all('win'), 3.05, 0.35)
  })
  return (
    <Fig ref={ref} label="Credit usage is tracked, and invoices can be viewed and downloaded.">
      <g data-meter="">
        <Slab x={18} y={30} w={124} h={92} />
        <path d="M30 52h100M30 76h100M30 100h100" fill="none" strokeOpacity={0.2} strokeWidth={7} />
      </g>
      {[[52, 78], [76, 54], [100, 30]].map(([y, w]) => (
        <path key={y} data-used="" d={`M30 ${y}h${w}`} fill="none" strokeOpacity={0.6} strokeWidth={7} />
      ))}
      <Arrow x={150} y={76} to={194} />
      <g data-invoice="">
        <Sheet x={206} y={22} w={60} h={96}>
          <path d="M214 38h28M214 52h44M214 62h44M214 72h44M214 88h24" />
        </Sheet>
      </g>
      <g data-get="">
        <Download />
      </g>
      <g data-win="">
        <Download accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={80} y={154}>Credits</Label>
        <Label x={236} y={154}>Invoice</Label>
      </g>
    </Fig>
  )
}

// one component per box, in the order of data.js
export const figuresR3 = [AtsPlatform, AiInterview, InterviewSetup, ResumeScore, PublicLink, Invites, Performance, Slack, Inbox, Billing]
