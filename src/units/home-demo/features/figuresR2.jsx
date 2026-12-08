import { Arrow, Check, Dot, Fig, Label, Sheet, Slab, ink, person, spark, useHoverLoop } from './shared'
import { figuresR3 } from './figuresR3'

// orange runs along the i-th arrow
const flow = (t, i, from, to, at, y = 76) => {
  t.show(t.all('link')[i], at)
  t.flash(t.all('arrow')[i], at, at + 0.55)
  t.travel(t.all('dot'), [from, y], [to, y], at)
}

const envelope = (x, y, w, h) => `M${x} ${y}l${w / 2} ${h / 2} ${w / 2} ${-h / 2}`

// ---------------------------------------------------------------- 7: interview panel

const SEATS = [20, 62, 104]

function Panel() {
  const ref = useHoverLoop((t) => {
    const [who, hit, seat, mail] = ['who', 'hit', 'seat', 'mail'].map(t.all)
    t.hide([...who, ...t.all('link'), ...t.all('card'), ...seat, ...mail], 0, 0.25)
    who.forEach((el, i) => {
      t.enter(el, 0.3 + i * 0.35, { x: -8 })
      t.flash(hit[i], 0.3 + i * 0.35, 0.65 + i * 0.35)
    })
    flow(t, 0, 60, 106, 1.45)
    t.show(t.all('card'), 1.85)
    seat.forEach((el, i) => t.enter(el, 2.15 + i * 0.3, { y: -8 }))
    flow(t, 1, 188, 226, 3.1)
    mail.forEach((el, i) => t.enter(el, 3.55 + i * 0.25, { x: -12 }))
  })
  return (
    <Fig ref={ref} label="Panelists are added, assigned to an interview and emailed the details.">
      {SEATS.map((y) => (
        <g key={y} data-who="">
          <Slab x={18} y={y} w={36} h={30} />
          <path d={person(36, y + 11)} fill="none" strokeOpacity={0.5} />
          <g data-hit="" opacity={0}>
            <Slab x={18} y={y} w={36} h={30} accent />
            <path d={person(36, y + 11)} fill="none" stroke="var(--brand)" />
          </g>
        </g>
      ))}

      <Arrow x={62} y={76} to={104} />

      <g data-card="">
        <Slab x={114} y={36} w={68} h={80}>
          <path d="M114 52h68M128 31v10M168 31v10" />
        </Slab>
      </g>
      {[60, 78, 96].map((y) => (
        <g key={y} data-seat="" fill="none" strokeOpacity={0.6}>
          <path d={person(129, y + 3, 0.75)} />
          <path d={`M143 ${y + 6}h28`} />
        </g>
      ))}

      <Arrow x={190} y={76} to={224} />

      {SEATS.map((y) => (
        <g key={y} data-mail="">
          <Slab x={236} y={y + 3} w={40} h={26} accent>
            <path d={envelope(236, y + 3, 40, 14)} fill="none" />
          </Slab>
        </g>
      ))}
      <Dot />
      <Label x={36} y={158}>Panel</Label>
      <Label x={148} y={158}>Interview</Label>
      <Label x={256} y={158}>Email</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 8: vendor portal

const briefcase = (x, y) => `M${x - 8} ${y - 4}h16v11h-16zM${x - 3} ${y - 4}v-3h6v3M${x - 8} ${y + 1}h16`

// one submission inside the portal: a job or a candidate
function Submission({ y, icon, accent }) {
  return (
    <g {...ink(accent)}>
      <rect x={106} y={y} width={80} height={30} />
      <path d={icon} fill="none" />
      <path d={`M138 ${y + 11}h38M138 ${y + 20}h24`} />
    </g>
  )
}

const SUBS = [
  [54, briefcase(121, 69)],
  [92, person(121, 102)],
]

function Vendor() {
  const ref = useHoverLoop((t) => {
    const [sub, hit] = ['sub', 'hit'].map(t.all)
    t.hide([...t.all('vendor'), ...t.all('link'), ...t.all('portal'), ...sub, ...t.all('gate'), ...t.all('ok')], 0, 0.25)
    t.enter(t.all('vendor'), 0.3)
    flow(t, 0, 58, 86, 0.8)
    t.show(t.all('portal'), 1.2)
    sub.forEach((el, i) => {
      t.enter(el, 1.5 + i * 0.55, { x: -10 })
      t.flash(hit[i], 1.5 + i * 0.55, 2 + i * 0.55)
    })
    flow(t, 1, 202, 228, 2.7)
    t.show(t.all('gate'), 3.1)
    t.tween(t.all('ok'), { opacity: 0, scale: 0.5, svgOrigin: '260 76' }, { opacity: 1, scale: 1, ease: 'power2.out' }, 3.55, 0.4)
  })
  return (
    <Fig ref={ref} label="A vendor submits a job and a candidate through their own portal, and they are approved.">
      <g data-vendor="">
        <Slab x={14} y={56} w={40} h={40} />
        <path d={person(34, 70, 1.3)} fill="none" strokeOpacity={0.5} />
      </g>

      <Arrow x={61} y={76} to={86} />

      <g data-portal="">
        <Slab x={98} y={22} w={96} h={110}>
          <path d="M98 40h96" />
          <path d="M106 31h1M113 31h1M120 31h1" strokeWidth={3} strokeLinecap="round" />
        </Slab>
      </g>
      {SUBS.map(([y, icon]) => (
        <g key={y} data-sub="">
          <Submission y={y} icon={icon} />
          <g data-hit="" opacity={0}>
            <Submission y={y} icon={icon} accent />
          </g>
        </g>
      ))}

      <Arrow x={202} y={76} to={230} />

      <g data-gate="">
        <circle cx={260} cy={76} r={20} strokeOpacity={0.5} strokeDasharray="3 3" />
      </g>
      <g data-ok="">
        <circle cx={260} cy={76} r={20} stroke="var(--brand)" />
        <path d="M251 76l6 6 12-13" fill="none" stroke="var(--brand)" strokeWidth={2} />
      </g>
      <Dot />
      <Label x={34} y={156}>Vendor</Label>
      <Label x={146} y={156}>Portal</Label>
      <Label x={260} y={156}>Approval</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 9: analytics

function Table({ accent }) {
  return (
    <Sheet x={230} y={36} w={56} h={80} accent={accent}>
      <path d="M237 54h42v50h-42zM237 66.5h42M237 79h42M237 91.5h42M251 54v50M265 54v50" fill="none" />
    </Sheet>
  )
}

function Analytics() {
  const ref = useHoverLoop((t) => {
    const [funnel, job, team] = ['funnel', 'job', 'team'].map(t.all)
    t.hide([...funnel, ...job, ...team, ...t.all('link'), ...t.all('table'), ...t.all('win')], 0, 0.25)
    t.show(funnel, 0.3, 0.01)
    t.grow(t.all('stage'), 0.3)
    t.show(job, 1.05, 0.01)
    t.tween(t.all('column'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, stagger: 0.1, ease: 'power2.out' }, 1.05)
    team.forEach((el, i) => t.enter(el, 1.8 + i * 0.25, { x: -6 }))
    flow(t, 0, 198, 218, 2.75)
    t.show(t.all('table'), 3.2)
    t.show(t.all('win'), 3.65, 0.35)
  })
  return (
    <Fig ref={ref} label="Pipeline, job and team activity charts, exported as a table to Excel.">
      <Slab x={12} y={22} w={180} h={108}>
        <path d="M74 32v88M132 32v88" strokeDasharray="2 3" />
      </Slab>
      {/* pipeline funnel */}
      <g data-funnel="" strokeOpacity={0.6} strokeWidth={6}>
        {[46, 36, 26, 16].map((w, i) => (
          <path key={w} data-stage="" d={`M${43 - w / 2} ${46 + i * 18}h${w}`} />
        ))}
      </g>
      {/* jobs */}
      <g data-job="" strokeOpacity={0.6}>
        <path d="M82 106h42" />
        {[30, 52, 40].map((h, i) => (
          <rect key={h} data-column="" x={85 + i * 13} y={106 - h} width={9} height={h} />
        ))}
      </g>
      {/* team */}
      {[[50, 30], [74, 20], [98, 25]].map(([y, w]) => (
        <g key={y} data-team="" fill="none" strokeOpacity={0.6}>
          <path d={person(147, y - 3, 0.75)} />
          <path d={`M158 ${y}h${w}`} strokeWidth={3} />
        </g>
      ))}

      <Arrow x={198} y={76} to={218} />

      <g data-table="">
        <Table />
      </g>
      <g data-win="">
        <Table accent />
      </g>
      <Dot />
      <Label x={102} y={156}>Activity</Label>
      <Label x={258} y={156}>Excel</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 10: bulk email

const INBOXES = [18, 62, 106].flatMap((y) => [166, 232].map((x) => [x, y]))

function BulkEmail() {
  const ref = useHoverLoop((t) => {
    const [who, mail] = ['who', 'mail'].map(t.all)
    t.hide([...t.all('template'), ...t.all('link'), ...who, ...mail], 0, 0.25)
    t.show(t.all('template'), 0.3, 0.01)
    t.grow(t.all('line'), 0.3)
    who.forEach((el, i) => t.enter(el, 1 + i * 0.1))
    flow(t, 0, 80, 138, 1.8)
    mail.forEach((el, i) => t.enter(el, 2.25 + i * 0.16, { x: -14 }))
  })
  return (
    <Fig ref={ref} label="One email template is sent to many candidates at once.">
      <g data-template="">
        <Sheet x={16} y={34} w={58} h={84}>
          <path d={`M24 48h24v14H24z${envelope(24, 48, 24, 8)}`} fill="none" />
          {[[76, 40], [88, 42], [100, 26]].map(([y, w]) => (
            <path key={y} data-line="" d={`M24 ${y}h${w}`} />
          ))}
        </Sheet>
      </g>

      <Arrow x={84} y={76} to={140} />

      {INBOXES.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <g data-who="">
            <Slab x={x} y={y} w={52} h={32} />
            <path d={person(x + 14, y + 12)} fill="none" strokeOpacity={0.5} />
          </g>
          <g data-mail="" stroke="var(--brand)" fill="none">
            <path d={`M${x + 28} ${y + 10}h18v12h-18z${envelope(x + 28, y + 10, 18, 7)}`} />
          </g>
        </g>
      ))}
      <Dot />
      <Label x={45} y={158}>Template</Label>
      <Label x={223} y={158}>Candidates</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 11: clients, teams, roles

const TEAMS = [14, 90]
const ROLES = [
  [62, [1, 1, 1]],
  [86, [1, 1, 0]],
  [110, [1, 0, 0]],
]

function Access() {
  const ref = useHoverLoop((t) => {
    const [team, role] = ['team', 'role'].map(t.all)
    t.hide([...t.all('client'), ...t.all('branch'), ...team, ...t.all('link'), ...t.all('matrix'), ...role, ...t.all('grant')], 0, 0.25)
    t.enter(t.all('client'), 0.3)
    t.show(t.all('branch'), 0.7)
    team.forEach((el, i) => t.enter(el, 0.95 + i * 0.3))
    flow(t, 0, 148, 162, 1.75, 92)
    t.show(t.all('matrix'), 2.15)
    role.forEach((el, i) => t.enter(el, 2.45 + i * 0.25, { x: -6 }))
    t.all('grant').forEach((el, i) => t.show(el, 3.35 + i * 0.18))
  })
  return (
    <Fig ref={ref} label="A client account is organised into teams, and role permissions control what each role can access.">
      <g data-client="">
        <Slab x={58} y={16} w={40} h={34}>
          <path d="M70 43V24h16v19M66 43h24M75 30h1M81 30h1M75 36h1M81 36h1" fill="none" />
        </Slab>
      </g>
      <g data-branch="">
        <path d="M78 54v12M40 76V66h76v10" fill="none" strokeOpacity={0.5} strokeDasharray="3 3" />
      </g>
      {TEAMS.map((x) => (
        <g key={x} data-team="">
          <Slab x={x} y={76} w={52} h={34} />
          <path d={`${person(x + 16, 88)}${person(x + 36, 88)}`} fill="none" strokeOpacity={0.5} />
        </g>
      ))}

      <Arrow x={148} y={92} to={164} />

      <g data-matrix="">
        <Slab x={174} y={24} w={112} h={108}>
          <path d="M174 46h112" />
          {/* lock */}
          <path d="M184 34h10v8h-10zM186 34v-2a3 3 0 0 1 6 0v2" fill="none" />
          <path d="M215 36h10M239 36h10M263 36h10" strokeWidth={3} />
        </Slab>
      </g>
      {ROLES.map(([y, can]) => (
        <g key={y}>
          <path data-role="" d={person(189, y - 3, 0.8)} fill="none" strokeOpacity={0.6} />
          {can.map((yes, i) =>
            yes ? <Check key={i} data-grant="" x={219 + i * 24} y={y} accent /> : <path key={i} data-grant="" d={`M${216 + i * 24} ${y}h8`} strokeOpacity={0.5} />,
          )}
        </g>
      ))}
      <Dot />
      <Label x={31} y={36}>Client</Label>
      <Label x={78} y={134}>Teams</Label>
      <Label x={230} y={156}>Role access</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 12: AI assistant

const ASKS = [
  [22, 'Find', 'M-6-2a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0M2 2l5 5'],
  [62, 'Move', 'M-8-4H6M3-7l3 3-3 3M8 4H-6M-3 1l-3 3 3 3'],
  [102, 'Schedule', 'M-7-5H7V7H-7ZM-7-1H7M-3-8v5M3-8v5'],
]

function Ask({ y, name, icon, accent }) {
  return (
    <>
      <Slab x={14} y={y} w={28} h={26} accent={accent}>
        <path d={icon} transform={`translate(28 ${y + 13})`} fill="none" />
      </Slab>
      <Label x={48} y={y + 17} anchor="start" accent={accent}>
        {name}
      </Label>
    </>
  )
}

function Button({ accent }) {
  return (
    <g {...ink(accent)}>
      <rect x={222} y={92} width={60} height={22} />
      <Label x={252} y={107} accent={accent}>
        Confirm
      </Label>
    </g>
  )
}

function Assistant() {
  const ref = useHoverLoop((t) => {
    const [ask, hit] = ['ask', 'hit'].map(t.all)
    t.hide([...ask, ...t.all('link'), ...t.all('ai'), ...t.all('card'), ...t.all('line'), ...t.all('button'), ...t.all('win')], 0, 0.25)
    ask.forEach((el, i) => {
      t.enter(el, 0.3 + i * 0.4, { x: -8 })
      t.flash(hit[i], 0.3 + i * 0.4, 0.7 + i * 0.4)
    })
    flow(t, 0, 112, 130, 1.6)
    t.show(t.all('ai'), 2.05)
    t.flash(t.all('think'), 2.05, 2.75)
    flow(t, 1, 188, 204, 2.65)
    t.show(t.all('card'), 3.1)
    t.show(t.all('line'), 3.3, 0.01)
    t.grow(t.all('line'), 3.3)
    t.show(t.all('button'), 3.85)
    t.show(t.all('win'), 4.5, 0.35)
  })
  return (
    <Fig ref={ref} label="Ask the AI assistant to find records, move candidates or schedule interviews; it asks you to confirm before acting.">
      {ASKS.map(([y, name, icon]) => (
        <g key={name} data-ask="">
          <Ask y={y} name={name} icon={icon} />
          <g data-hit="" opacity={0}>
            <Ask y={y} name={name} icon={icon} accent />
          </g>
        </g>
      ))}

      <Arrow x={113} y={76} to={130} />

      <g data-ai="">
        <Slab x={140} y={56} w={40} h={40} />
        <path d={spark(160, 76)} fill="none" strokeOpacity={0.9} />
        <path data-think="" d={spark(160, 76)} fill="none" stroke="var(--brand)" opacity={0} />
      </g>

      <Arrow x={187} y={76} to={204} />

      <g data-card="">
        <Slab x={214} y={34} w={76} h={90} />
      </g>
      {[[50, 56], [62, 44], [74, 50]].map(([y, w]) => (
        <path key={y} data-line="" d={`M224 ${y}h${w}`} strokeOpacity={0.5} />
      ))}
      <g data-button="">
        <Button />
      </g>
      <g data-win="">
        <Button accent />
      </g>
      <Dot />
      <Label x={160} y={156}>AI assistant</Label>
    </Fig>
  )
}

// one component per box, in the order of data.js
export const figuresR2 = [Panel, Vendor, Analytics, BulkEmail, Access, Assistant, ...figuresR3]
