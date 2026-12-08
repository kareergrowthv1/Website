import { Arrow, Check, Dot, Fig, ink, Label, person, Sheet, Slab, spark, useHoverLoop } from './shared'

// every element visible at rest that the story rebuilds is hidden at the start of a pass
const clear = (t, ...names) => t.hide(names.flatMap(t.all), 0)
// orange arrow and dot from one step to the next
const step = (t, i, from, to, at) => {
  t.show(t.all('link')[i], at)
  t.flash(t.all('arrow')[i], at, at + 0.55)
  t.travel(t.all('dot'), from, to, at)
}

// ---------------------------------------------------------------- 1: AI draft or spreadsheet -> jobs

const CHIPS = [150, 176, 202]

function JobCreation() {
  const ref = useHoverLoop((t) => {
    clear(t, 'ai', 'aihit', 'xls', 'link', 'job', 'chip', 'copy', 'name')
    t.tween(t.all('line'), { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.2)
    // draft with AI
    t.enter(t.all('ai'), 0.3)
    t.show(t.all('aihit'), 0.45)
    step(t, 0, [82, 42], [130, 42], 0.7)
    t.show(t.all('job'), 1.1)
    t.grow(t.all('line'), 1.3)
    t.enter(t.all('chip'), 1.9, { y: 6 })
    t.hide(t.all('aihit'), 2.2)
    // or many at once from a spreadsheet
    t.enter(t.all('xls'), 2.3)
    step(t, 1, [82, 116], [130, 116], 2.7)
    t.enter(t.all('copy'), 3.15, { x: -10, y: 8 })
    t.show(t.all('name'), 3.4)
  })
  return (
    <Fig ref={ref} label="A job description with skills is drafted by AI, or many jobs are uploaded from a spreadsheet.">
      <g data-ai="">
        <Slab x={20} y={22} w={52} h={40} />
        <path d={spark(46, 42)} {...ink()} />
      </g>
      <g data-aihit="">
        <path d={spark(46, 42)} {...ink(true)} />
      </g>
      <g data-xls="">
        <Sheet x={20} y={94} w={52} h={44}>
          <path d="M27 108h38M27 118h38M27 128h38M27 108v20M40 108v20M65 108v20" fill="none" />
        </Sheet>
      </g>
      <Arrow x={82} y={42} to={130} />
      <Arrow x={82} y={116} to={130} />

      {/* the other jobs from the upload, behind the drafted one */}
      {[2, 1].map((i) => (
        <g key={i} data-copy="">
          <Sheet x={140 + i * 20} y={20 - i * 7} w={100} h={118} />
        </g>
      ))}
      <g data-job="">
        <Sheet x={140} y={20} w={100} h={118} />
      </g>
      <g fill="none" {...ink()}>
        {[[40, 44], [56, 76], [68, 68], [80, 76], [92, 50]].map(([y, w]) => (
          <path key={y} data-line="" d={`M150 ${y}h${w}`} />
        ))}
      </g>
      {CHIPS.map((x) => (
        <g key={x} data-chip="" {...ink(true)}>
          <rect x={x} y={110} width={22} height={11} rx={5.5} />
        </g>
      ))}
      <Dot />
      <g data-name="">
        <Label x={46} y={80}>AI draft</Label>
        <Label x={46} y={158}>Bulk upload</Label>
        <Label x={190} y={158}>Jobs and skills</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 2: flow canvas with outcome paths

const NODES = [
  ['Apply', 18, 68, 48],
  ['Test', 90, 68, 42],
  ['Interview', 154, 68, 64],
  ['Offer', 244, 28, 44],
  ['Reject', 238, 108, 52],
]
const NODE_H = 30

function Node({ n: [name, x, y, w], accent }) {
  return (
    <>
      <Slab x={x} y={y} w={w} h={NODE_H} accent={accent} />
      <Label x={x + w / 2} y={y + 19} accent={accent}>{name}</Label>
    </>
  )
}

const WIRES = ['M66 83H85', 'M132 83H149', 'M218 83H228V43H239', 'M228 83V123H233']

function FlowDesigner() {
  const ref = useHoverLoop((t) => {
    clear(t, 'node', 'wire', 'win', 'winwire')
    const nodes = t.all('node')
    const wires = t.all('wire')
    const hits = t.all('hit')
    // each stage is dropped on the canvas, then wired to the next
    ;[0.3, 0.9, 1.5].forEach((at, i) => {
      t.enter(nodes[i], at, { y: -12 })
      t.flash(hits[i], at, at + 0.6)
      if (i < 2) t.show(wires[i], at + 0.35)
    })
    t.show([wires[2], wires[3]], 2)
    t.enter(nodes[3], 2.2, { x: -8 })
    t.enter(nodes[4], 2.45, { x: -8 })
    // then the orange follows the path to the offer
    t.travel(t.all('dot'), [66, 83], [85, 83], 2.85, 0.2)
    t.travel(t.all('dot'), [218, 83], [228, 83], 3.1, 0.15)
    t.travel(t.all('dot'), [228, 83], [228, 43], 3.25, 0.25)
    t.show(t.all('winwire'), 3.4)
    t.show(t.all('win'), 3.55)
  })
  return (
    <Fig ref={ref} label="A visual canvas where hiring stages Apply, Test and Interview are connected, branching to the outcomes Offer or Reject.">
      <rect x={2} y={8} width={296} height={150} fill="none" strokeOpacity={0.25} strokeDasharray="2 3" />
      <path d={[28, 58, 108, 138].map((y) => `M20 ${y}h270`).join('')} fill="none" strokeOpacity={0.2} strokeDasharray="1 17" strokeWidth={1.5} />
      {WIRES.map((d) => (
        <path key={d} data-wire="" d={d} fill="none" {...ink()} />
      ))}
      <path data-winwire="" d={WIRES[2]} fill="none" {...ink(true)} />
      {NODES.map((n, i) => (
        <g key={n[0]} data-node="">
          <Node n={n} />
          {i < 3 && (
            <g data-hit="" opacity={0}>
              <Node n={n} accent />
            </g>
          )}
        </g>
      ))}
      <g data-win="">
        <Node n={NODES[3]} accent />
      </g>
      <Dot />
    </Fig>
  )
}

// ---------------------------------------------------------------- 3: candidate moves through stages, history grows

const COLS = [
  ['Screen', 12],
  ['Interview', 108],
  ['Offer', 204],
]

// a candidate card with a note and a document attached
function Candidate({ x, y, accent }) {
  return (
    <Slab x={x} y={y} w={68} h={32} accent={accent}>
      <path d={person(x + 13, y + 11)} fill="none" />
      <path d={`M${x + 26} ${y + 11}h18M${x + 26} ${y + 20}h12`} />
      <path d={`M${x + 51} ${y + 8}h9v13h-9zM${x + 53} ${y + 12}h5M${x + 53} ${y + 16}h5`} fill="none" />
    </Slab>
  )
}

function Pipeline() {
  const ref = useHoverLoop((t) => {
    clear(t, 'col', 'other', 'mover', 'event', 'name', 'trail')
    const events = t.all('event')
    const mover = t.all('mover')
    t.show(t.all('col'), 0.3)
    t.enter(t.all('other'), 0.5)
    t.show(t.all('name'), 0.5)
    // the orange candidate starts in the first stage and moves right; each move is logged
    t.tween(mover, { x: 0 }, { x: -192 }, 0.25, 0.01)
    t.tween(mover, { opacity: 0 }, { opacity: 1 }, 0.9)
    t.show(events[0], 1.2)
    t.tween(mover, { x: -192 }, { x: -96, ease: 'power2.inOut' }, 1.8, 0.5)
    t.show([t.all('trail')[0], events[1]], 2.3)
    t.tween(mover, { x: -96 }, { x: 0, ease: 'power2.inOut' }, 2.9, 0.5)
    t.show([t.all('trail')[1], events[2]], 3.4)
  })
  return (
    <Fig ref={ref} label="A candidate card with notes and documents moves from Screen to Interview to Offer, and each move is recorded in the history.">
      {COLS.map(([name, x]) => (
        <g key={name}>
          <rect data-col="" x={x} y={24} width={84} height={96} fill="none" strokeOpacity={0.3} strokeDasharray="3 3" />
          <g data-name="">
            <Label x={x + 42} y={16}>{name}</Label>
          </g>
        </g>
      ))}
      <g data-other="">
        <Candidate x={22} y={76} />
      </g>
      <g data-other="">
        <Candidate x={118} y={76} />
      </g>
      <g data-mover="">
        <Candidate x={214} y={36} accent />
      </g>

      {/* audit history */}
      <path d="M54 134H246" fill="none" strokeOpacity={0.25} strokeDasharray="2 3" />
      <path data-trail="" d="M54 134H150" fill="none" {...ink()} />
      <path data-trail="" d="M150 134H246" fill="none" {...ink()} />
      {[54, 150, 246].map((x, i) => (
        <circle key={x} data-event="" cx={x} cy={134} r={4} {...ink(i === 2)} />
      ))}
      <g data-name="">
        <Label x={150} y={156}>Audit history</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 4: resume -> prefilled details, or CV pool -> job

const CV = [
  [114, 100],
  [126, 96],
  [138, 92],
]

function Job({ accent }) {
  return (
    <Slab x={230} y={94} w={56} h={40} accent={accent}>
      <path d="M246 108h24v17h-24zM253 108v-5h10v5M246 115h24" fill="none" />
    </Slab>
  )
}

function ResumePool() {
  const ref = useHoverLoop((t) => {
    clear(t, 'resume', 'form', 'link', 'cv', 'job', 'win', 'name')
    t.tween(t.all('field'), { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.2)
    const names = t.all('name')
    const cvs = t.all('cv')
    t.enter(t.all('resume'), 0.3)
    t.show(names[0], 0.3)
    // scan
    t.show(t.all('scan'), 0.6, 0.1)
    t.tween(t.all('scan'), { y: 0 }, { y: 52 }, 0.65, 0.6)
    t.hide(t.all('scan'), 1.25, 0.1)
    step(t, 0, [72, 40], [104, 40], 1.2)
    t.show([...t.all('form'), names[1]], 1.55)
    t.grow(t.all('field'), 1.75)
    // unmapped CVs wait in the pool
    step(t, 1, [72, 112], [104, 112], 2.35)
    t.enter(cvs, 2.7, { x: -10 })
    t.show(names[2], 2.9)
    // and are mapped to a job later
    t.show([...t.all('job'), names[3]], 3.4)
    step(t, 2, [180, 114], [220, 114], 3.5)
    t.show(t.all('win'), 3.95)
  })
  return (
    <Fig ref={ref} label="An uploaded resume prefills candidate details; unmapped CVs are kept in a pool and mapped to a job later.">
      <g data-resume="">
        <Sheet x={16} y={43} w={48} h={66}>
          <path d={person(30, 56)} fill="none" />
          <path d="M43 57h10M24 78h32M24 87h32M24 96h22" />
        </Sheet>
      </g>
      <path data-scan="" d="M10 48H70" stroke="var(--brand)" opacity={0} />

      <Arrow x={72} y={40} to={104} />
      <g data-form="">
        <Slab x={114} y={10} w={86} h={58}>
          <path d={person(129, 22)} fill="none" />
          <path d="M144 18h46v11h-46zM122 37h68v11h-68zM122 53h68v11h-68z" strokeOpacity={0.6} />
        </Slab>
      </g>
      <g fill="none" {...ink()}>
        <path data-field="" d="M149 23.5h26" />
        <path data-field="" d="M127 42.5h48" />
        <path data-field="" d="M127 58.5h34" />
      </g>

      <Arrow x={72} y={112} to={104} />
      {[2, 1, 0].map((i) => (
        <g key={i} data-cv="">
          <Sheet x={CV[i][0]} y={CV[i][1]} w={30} h={36}>
            <path d={`M${CV[i][0] + 6} ${CV[i][1] + 16}h18M${CV[i][0] + 6} ${CV[i][1] + 24}h14`} />
          </Sheet>
        </g>
      ))}

      <Arrow x={180} y={114} to={220} />
      <g data-job="">
        <Job />
      </g>
      <g data-win="">
        <Job accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={38} y={132}>Resume</Label>
      </g>
      <g data-name="">
        <Label x={210} y={43} anchor="start">Prefilled</Label>
      </g>
      <g data-name="">
        <Label x={141} y={155}>CV pool</Label>
      </g>
      <g data-name="">
        <Label x={256} y={155}>Job</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 5: proctored test -> alerts, recording, scored report

const alert = (x, y) => `M${x} ${y - 7}l8 13h-16zM${x} ${y - 2}v3M${x} ${y + 3.5}v.5`

function Proctoring() {
  const ref = useHoverLoop((t) => {
    clear(t, 'screen', 'frame', 'window', 'alert', 'rec', 'mark', 'link', 'report', 'win', 'name')
    t.tween([...t.all('played'), ...t.all('bar')], { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.2)
    const alerts = t.all('alert')
    const hits = t.all('hit')
    const marks = t.all('mark')
    const names = t.all('name')
    t.show(t.all('screen'), 0.3)
    t.show([...t.all('rec'), names[0]], 0.5)
    t.grow(t.all('played'), 0.6, 1.8, 0)
    // face alert
    t.enter(t.all('frame'), 0.7, { scale: 1.2 })
    t.show([alerts[0], marks[0]], 1.2)
    t.flash(hits[0], 1.2, 1.7)
    // screen alert
    t.enter(t.all('window'), 1.7, { x: 10 })
    t.show([alerts[1], marks[1]], 1.95)
    t.flash(hits[1], 1.95, 2.45)
    // report
    step(t, 0, [142, 62], [188, 62], 2.5)
    t.show([...t.all('report'), names[1]], 2.9)
    t.grow(t.all('bar'), 3.1)
    t.show(t.all('win'), 3.65)
  })
  const ALERTS = [
    [16, 22],
    [124, 58],
  ]
  return (
    <Fig ref={ref} label="A proctored test raises face and screen alerts, marked on the recording, and ends in a scored report.">
      <g data-screen="">
        <Slab x={18} y={20} w={104} h={82} />
      </g>
      <g data-screen="">
        <path d={person(62, 48, 2)} fill="none" {...ink()} />
      </g>
      <g data-frame="" fill="none" strokeOpacity={0.9}>
        <path d="M38 42v-10h10M76 32h10v10M86 66v10H76M48 76H38V66" />
      </g>
      <g data-window="">
        <rect x={89} y={72} width={29} height={25} {...ink()} />
        <path d="M89 79h29M94 85h19M94 91h12" fill="none" {...ink()} />
      </g>
      {ALERTS.map(([x, y]) => (
        <g key={x}>
          <path data-alert="" d={alert(x, y)} strokeOpacity={0.9} />
          <path data-hit="" d={alert(x, y)} {...ink(true)} opacity={0} />
        </g>
      ))}

      {/* recording with the alerts marked on it */}
      <g data-rec="">
        <path d="M16 117v12l10-6z" {...ink()} />
        <path d="M34 123H122" fill="none" strokeOpacity={0.25} />
      </g>
      <path data-played="" d="M34 123H122" fill="none" strokeOpacity={0.8} />
      {[58, 96].map((x) => (
        <path key={x} data-mark="" d={`M${x} 117v12`} strokeOpacity={0.95} strokeWidth={2} />
      ))}

      <Arrow x={142} y={62} to={188} />
      <g data-report="">
        <Sheet x={204} y={18} w={78} h={116}>
          <path d={person(219, 32)} fill="none" />
          <path d="M232 36h24M214 55h58" strokeOpacity={0.4} />
        </Sheet>
      </g>
      <g fill="none" strokeWidth={4} {...ink()}>
        <path data-bar="" d="M214 68h46" />
        <path data-bar="" d="M214 82h32" />
        <path data-bar="" d="M214 96h54" />
      </g>
      <g data-win="">
        <circle cx={260} cy={116} r={10} {...ink(true)} />
        <Check x={260} y={116} accent />
      </g>
      <Dot />
      <g data-name="">
        <Label x={69} y={154}>Recording</Label>
      </g>
      <g data-name="">
        <Label x={241} y={154}>Report</Label>
      </g>
    </Fig>
  )
}

// ---------------------------------------------------------------- 6: calendar slot -> meeting link, synced back

const DAYS = [36, 66, 96].flatMap((x, col) => [58, 80, 102].map((y, row) => [x - 14, y, col, row]))
const SLOT = DAYS.find(([, , col, row]) => col === 1 && row === 1)

function Scheduling() {
  const ref = useHoverLoop((t) => {
    clear(t, 'cal', 'link', 'invite', 'url', 'sync', 'win', 'name')
    const names = t.all('name')
    t.show([...t.all('cal'), names[0]], 0.3)
    // pick a slot
    t.enter(t.all('pick'), 0.8, { scale: 1.6 })
    step(t, 0, [132, 68], [176, 68], 1.3)
    t.enter(t.all('invite'), 1.7, { x: 10 })
    t.show(names[1], 1.7)
    t.enter(t.all('url'), 2.2, { y: 6 })
    // synced back to the calendar
    t.show(t.all('sync'), 2.7)
    t.tween(t.all('spin'), { rotation: 0, svgOrigin: '154 106' }, { rotation: 360, svgOrigin: '154 106', ease: 'power1.inOut' }, 2.7, 0.8)
    t.hide(t.all('pick'), 3.45)
    t.show(t.all('win'), 3.45)
  })
  const [sx, sy] = SLOT
  return (
    <Fig ref={ref} label="A calendar slot is chosen, an interview with a Google Meet or Teams link is created, and it is synced back to the calendar.">
      <g data-cal="">
        <Slab x={16} y={22} w={104} h={108}>
          <path d="M16 46h104M38 16v12M98 16v12" fill="none" />
          {DAYS.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={20} height={16} strokeOpacity={0.5} />
          ))}
        </Slab>
      </g>
      <rect data-pick="" x={sx} y={sy} width={20} height={16} {...ink(true)} opacity={0} />
      <g data-win="">
        <rect x={sx} y={sy} width={20} height={16} {...ink(true)} />
        <Check x={sx + 10} y={sy + 8} accent />
      </g>

      <Arrow x={132} y={68} to={176} />
      <g data-invite="">
        <Slab x={190} y={30} w={96} h={86}>
          {/* video camera and the people invited */}
          <path d="M202 42h28v20h-28zM230 49l10-6v18l-10-6" fill="none" />
          <path d={`${person(254, 48)}${person(270, 48)}`} fill="none" />
          <path d="M190 74h96" strokeDasharray="2 1.5" />
        </Slab>
      </g>
      {/* meeting link */}
      <g data-url="">
        <path d="M208 90h-3a5 5 0 0 0 0 10h3M214 90h3a5 5 0 0 1 0 10h-3M207 95h8" fill="none" strokeOpacity={0.9} />
        <path d="M230 95h44" fill="none" {...ink()} />
      </g>

      <g data-sync="" fill="none" strokeOpacity={0.9}>
        <g data-spin="">
          <path d="M146 102a9 9 0 0 1 16-1M162 110a9 9 0 0 1-16 1" />
          <path d="M163 95l-1 6-6-1M145 117l1-6 6 1" />
        </g>
      </g>
      <Dot />
      <g data-name="">
        <Label x={68} y={154}>Calendar</Label>
      </g>
      <g data-name="">
        <Label x={238} y={154}>Meet or Teams</Label>
      </g>
    </Fig>
  )
}

// one component per box, in the order of data.js
export const figuresR1 = [JobCreation, FlowDesigner, Pipeline, ResumePool, Proctoring, Scheduling]
