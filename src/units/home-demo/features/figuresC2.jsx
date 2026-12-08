import { Arrow, Check, Dot, Fig, Label, Sheet, Slab, ink, person, spark, useHoverLoop } from './shared'

// text lines, as [x, y, width]
export const lines = (list) => list.map(([x, y, w]) => `M${x} ${y}h${w}`).join('')
export const Line = ({ at, accent, ...rest }) => <path d={lines([at])} {...ink(accent)} {...rest} />

// every figure starts by clearing its story pieces and arrows
export const clear = (t) => t.hide([...t.all('s'), ...t.all('link')], 0, 0.25)

// orange dot along an arrow while the arrow itself appears and lights up
export function send(t, i, from, to, at) {
  t.travel(t.all('dot'), [from, 74], [to, 74], at)
  t.show(t.all('link')[i], at)
  t.flash(t.all('arrow')[i], at, at + 0.55)
}

// ---------------------------------------------------------------- 6: role → AI writes the letter → saved

const LETTER = [[134, 40, 24], [134, 54, 44], [134, 64, 40], [134, 74, 44], [134, 84, 30], [134, 104, 20]]

function CoverLetter() {
  const ref = useHoverLoop((t) => {
    const text = t.all('text')
    clear(t)
    t.tween(text, { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.25)
    t.enter(t.all('role'), 0.35)
    send(t, 0, 84, 112, 0.8)
    t.enter(t.all('letter'), 1.2)
    t.show(t.all('ai'), 1.35)
    t.grow(text, 1.5, 0.3, 0.18)
    send(t, 1, 196, 224, 2.9)
    t.enter(t.all('saved'), 3.3)
    t.show(t.all('mark'), 3.75)
  })
  return (
    <Fig ref={ref} label="AI writes a cover letter for the chosen role and the letter is saved.">
      <g data-s="" data-role="">
        <Slab x={20} y={52} w={56} h={44} />
        <path d="M34 68h28v18H34ZM42 68v-5h12v5M34 76h28" {...ink()} />
      </g>
      <Arrow x={84} y={74} to={112} />
      <g data-s="" data-letter="">
        <Sheet x={124} y={24} w={64} h={98} />
        {LETTER.map((at) => (
          <g key={at[1]} data-text="">
            <Line at={at} />
          </g>
        ))}
      </g>
      <path data-s="" data-ai="" d={spark(188, 18)} stroke="var(--brand)" />
      <Arrow x={196} y={74} to={224} />
      <g data-s="" data-saved="">
        <path d="M232 54h18l6 7h28v38h-52Z" {...ink()} />
        <path d="M232 68h52" {...ink()} strokeDasharray="2 1.5" />
      </g>
      <path data-s="" data-mark="" d="M264 48h13v28l-6.5-6-6.5 6Z" stroke="var(--brand)" />
      <Dot />
      <Label x={48} y={152}>Role</Label>
      <Label x={156} y={152}>Cover letter</Label>
      <Label x={258} y={152}>Saved</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 7: pick a topic → write code → run it

const TOPICS = [28, 62, 96]
const CODE = [[112, 52, 44], [122, 64, 58], [132, 76, 36], [132, 88, 50], [122, 100, 24]]

function CodingPractice() {
  const ref = useHoverLoop((t) => {
    const text = t.all('text')
    clear(t)
    t.tween(text, { scaleX: 1 }, { scaleX: 0, transformOrigin: '0% 50%' }, 0, 0.25)
    t.enter(t.all('topic'), 0.35, { x: -10 })
    t.show(t.all('pick'), 0.95)
    send(t, 0, 70, 94, 1.15)
    t.enter(t.all('editor'), 1.55)
    t.grow(text, 1.9, 0.3, 0.2)
    t.flash(t.all('run'), 3.1, 3.7)
    send(t, 1, 214, 238, 3.35)
    t.enter(t.all('result'), 3.75)
    t.show(t.all('pass'), 4.15)
  })
  return (
    <Fig ref={ref} label="A coding question is picked by topic, solved in a browser code editor and run to get a result.">
      {TOPICS.map((y) => (
        <g key={y} data-s="" data-topic="">
          <Slab x={20} y={y} w={42} h={22} />
          <path d={`M28 ${y + 11}h26`} {...ink()} />
        </g>
      ))}
      <g data-s="" data-pick="">
        <Slab x={20} y={62} w={42} h={22} accent />
        <Line at={[28, 73, 26]} accent />
      </g>
      <Arrow x={70} y={74} to={94} />
      <g data-s="" data-editor="">
        <Slab x={102} y={22} w={104} h={100} />
        <path d="M102 38h104M110 30h.1M117 30h.1M124 30h.1" {...ink()} strokeWidth={2} strokeLinecap="round" />
        {CODE.map((at) => (
          <g key={at[1]} data-text="">
            <Line at={at} />
          </g>
        ))}
        <path d="M188 103l10 6-10 6Z" {...ink()} />
        <path data-run="" d="M188 103l10 6-10 6Z" fill="var(--brand)" stroke="var(--brand)" opacity={0} />
      </g>
      <Arrow x={214} y={74} to={238} />
      <g data-s="" data-result="">
        <Slab x={246} y={52} w={38} h={44} />
      </g>
      <g data-s="" data-pass="">
        <Slab x={246} y={52} w={38} h={44} accent />
        <Check x={264} y={74} accent />
      </g>
      <Dot />
      <Label x={40} y={152}>Topics</Label>
      <Label x={154} y={152}>Code</Label>
      <Label x={264} y={152}>Run</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 8: lessons with progress, then topic guides

const LESSONS = [40, 62, 84]
const GUIDES = [[188, 28], [238, 28], [188, 82], [238, 82]]
const Guide = ({ x, y, accent }) => (
  <Sheet x={x} y={y} w={36} h={42} accent={accent}>
    <path d={lines([[x + 7, y + 17, 22], [x + 7, y + 25, 22], [x + 7, y + 33, 14]])} />
  </Sheet>
)

function Courses() {
  const ref = useHoverLoop((t) => {
    const checks = t.all('done')
    const bars = t.all('bar')
    clear(t)
    t.enter(t.all('list'), 0.35)
    checks.forEach((check, i) => {
      const at = 0.85 + i * 0.55
      t.flash(t.all('now')[i], at, at + 0.5)
      t.show(check, at + 0.2)
      t.show(bars[i], at + 0.2)
    })
    t.enter(t.all('guide'), 2.7, { y: 8 })
    t.show(t.all('pick'), 3.4)
  })
  return (
    <Fig ref={ref} label="Programming lessons are ticked off as progress fills, next to a set of topic guides with one opened.">
      <g data-s="" data-list="">
        <Slab x={20} y={24} w={128} h={100} />
        {LESSONS.map((y, i) => (
          <g key={y}>
            <circle cx={36} cy={y} r={7} fill="none" {...ink()} />
            <path d={lines([[52, y, [76, 62, 70][i]]])} {...ink()} />
          </g>
        ))}
        <path d="M30 104h108v7H30Z" {...ink()} />
      </g>
      {LESSONS.map((y) => (
        <g key={y} data-now="" opacity={0}>
          <circle cx={36} cy={y} r={7} fill="none" {...ink(true)} />
        </g>
      ))}
      {LESSONS.map((y) => (
        <g key={y} data-s="" data-done="">
          <Check x={36} y={y} />
        </g>
      ))}
      {[30, 66, 102].map((x) => (
        <rect key={x} data-s="" data-bar="" x={x} y={104} width={36} height={7} fill="var(--brand)" fillOpacity={0.75} stroke="none" />
      ))}
      {GUIDES.map(([x, y]) => (
        <g key={`${x}-${y}`} data-s="" data-guide="">
          <Guide x={x} y={y} />
        </g>
      ))}
      <g data-s="" data-pick="">
        <Guide x={238} y={28} accent />
      </g>
      <Label x={84} y={152}>Lessons</Label>
      <Label x={231} y={152}>Topic guides</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 9: upload the offer letter → AI scan → warning signs

const OFFER = [[126, 46, 30], [126, 60, 44], [126, 74, 44], [126, 88, 36], [126, 102, 42]]
const FLAGGED = [OFFER[1], OFFER[3]]
const SHIELD = 'M258 44l24 9v19c0 16-10 26-24 32-14-6-24-16-24-32V53Z'

function OfferCheck() {
  const ref = useHoverLoop((t) => {
    const flags = t.all('flag')
    clear(t)
    t.enter(t.all('upload'), 0.35, { y: 12 })
    send(t, 0, 76, 106, 0.85)
    t.enter(t.all('scanned'), 1.25)
    t.show(t.all('ai'), 1.45)
    t.flash(t.all('scan'), 1.6, 3)
    t.tween(t.all('scan'), { y: 0 }, { y: 72, ease: 'none' }, 1.7, 1.2)
    t.show(flags[0], 2.05)
    t.show(flags[1], 2.5)
    send(t, 1, 194, 226, 3.1)
    t.enter(t.all('result'), 3.5, { y: 8 })
    t.show(t.all('warn'), 3.9)
  })
  return (
    <Fig ref={ref} label="An uploaded offer letter is scanned by AI, which marks lines that look like signs of a scam and raises a warning.">
      <g data-s="" data-upload="">
        <Sheet x={20} y={40} w={48} h={68} />
        <path d="M44 92V62M35 71l9-9 9 9" fill="none" {...ink()} />
      </g>
      <Arrow x={76} y={74} to={106} />
      <g data-s="" data-scanned="">
        <Sheet x={116} y={28} w={66} h={92} />
        <path d={lines(OFFER)} {...ink()} />
      </g>
      {FLAGGED.map((at) => (
        <g key={at[1]} data-s="" data-flag="">
          <Line at={at} accent strokeWidth={2.5} />
        </g>
      ))}
      <path data-scan="" d="M110 34h78" stroke="var(--brand)" opacity={0} />
      <path data-s="" data-ai="" d={spark(182, 22)} stroke="var(--brand)" />
      <Arrow x={194} y={74} to={226} />
      <g data-s="" data-result="">
        <path d={SHIELD} {...ink()} />
      </g>
      <g data-s="" data-warn="">
        <path d={SHIELD} {...ink(true)} />
        <path d="M258 60v18M258 87v.1" stroke="var(--brand)" strokeWidth={2.5} strokeLinecap="round" />
      </g>
      <Dot />
      <Label x={42} y={152}>Upload</Label>
      <Label x={149} y={152}>AI check</Label>
      <Label x={258} y={152}>Warnings</Label>
    </Fig>
  )
}

// ---------------------------------------------------------------- 10: profile + resume → your own public page → share link

// two chain links centred on (x, y)
const chain = (x, y) => `M${x - 1} ${y - 3}h-5a3 3 0 0 0 0 6h5M${x + 1} ${y - 3}h5a3 3 0 0 1 0 6h-5M${x - 4} ${y}h8`

function Portfolio() {
  const ref = useHoverLoop((t) => {
    clear(t)
    t.enter(t.all('source'), 0.35, { x: -10 })
    send(t, 0, 78, 106, 1)
    t.enter(t.all('page'), 1.4)
    t.enter(t.all('block'), 1.8, { x: -12 })
    t.enter(t.all('cv'), 2.2, { x: -12 })
    t.show(t.all('url'), 2.8)
  })
  return (
    <Fig ref={ref} label="Your profile and resume appear on your own portfolio page with a public link you can share.">
      <g data-s="" data-source="">
        <Slab x={22} y={24} w={46} h={42} />
        <path d={person(45, 38)} fill="none" {...ink()} />
      </g>
      <g data-s="" data-source="">
        <Sheet x={28} y={80} w={36} h={44}>
          <path d={lines([[35, 96, 22], [35, 104, 22], [35, 112, 14]])} />
        </Sheet>
      </g>
      <Arrow x={78} y={74} to={106} />
      <g data-s="" data-page="">
        <Slab x={116} y={18} w={166} h={108} />
        <path d="M116 44h166" {...ink()} />
        <rect x={124} y={24} width={150} height={14} rx={7} {...ink()} />
      </g>
      <g data-s="" data-block="">
        <path d={person(144, 66, 1.4)} fill="none" {...ink()} />
        <path d={lines([[166, 62, 54], [166, 73, 36]])} {...ink()} />
      </g>
      <g data-s="" data-cv="">
        <path d="M130 90h138v28H130Z" {...ink()} />
        <path d={lines([[140, 100, 100], [140, 108, 70]])} {...ink()} />
      </g>
      <g data-s="" data-url="">
        <rect x={124} y={24} width={150} height={14} rx={7} {...ink(true)} />
        <path d={chain(138, 31)} fill="none" {...ink(true)} />
        <Line at={[152, 31, 72]} accent />
      </g>
      <Dot />
      <Label x={46} y={152}>You</Label>
      <Label x={199} y={152}>Your public link</Label>
    </Fig>
  )
}

// one component per box, in the order of data.js
export const figuresC2 = [CoverLetter, CodingPractice, Courses, OfferCheck, Portfolio]
