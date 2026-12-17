// The layouts. Each one is { Render, animate }: Render draws the FINISHED picture from the spec (320 x 200 canvas),
// animate(h, spec) adds the build-up to the paused timeline (h = helpers() from anim.js, plus `svg`).
import { useId } from 'react'
import { Dot, Icon, Link, Lines, Node, Text, W, ink } from './primitives'

// ------------------------------------------------------------------ chain: A -> B -> C (2 to 5 nodes)
const chainGeom = (n) => {
  const size = n >= 5 ? 40 : n === 4 ? 46 : 54
  const gap = (W - 80) / (n - 1)
  return { size, cx: (i) => 40 + i * gap, cy: 80, max: n >= 4 ? 9 : 11 }
}
function Chain({ spec }) {
  const { steps } = spec
  const g = chainGeom(steps.length)
  return (
    <>
      {steps.slice(1).map((_, i) => (
        <Link key={i} i={i} x1={g.cx(i) + g.size / 2 + 5} y1={g.cy} x2={g.cx(i + 1) - g.size / 2 - 5} y2={g.cy} />
      ))}
      {steps.map((s, i) => (
        <Node key={i} i={i} cx={g.cx(i)} cy={g.cy} size={g.size} icon={s.icon} label={s.label} sub={s.sub} accent={s.accent} max={g.max} />
      ))}
      <Dot />
    </>
  )
}
function animateChain(h, spec) {
  const { steps } = spec
  const g = chainGeom(steps.length)
  steps.forEach((s, i) => {
    const at = i * 1
    h.appear(h.q('a', i), at)
    h.lit(h.q('hot', i), at + 0.25, s.accent, 1)
    if (i < steps.length - 1) {
      h.appear(h.q('link', i), at + 0.35, { x: -4 })
      h.hop(h.q('dot')[0], [[g.cx(i) + g.size / 2 + 5, g.cy], [g.cx(i + 1) - g.size / 2 - 5, g.cy]], at + 0.5, 0.45)
    }
  })
}

// ------------------------------------------------------------------ loop: nodes around a ring, last feeds the first
const ringGeom = (n) =>
  n === 4
    ? [[160, 38], [258, 92], [160, 146], [62, 92]]
    : [[160, 38], [240, 126], [80, 126]]
function Loop({ spec }) {
  const { steps, center } = spec
  const pts = ringGeom(steps.length)
  const R = 20
  const link = (i) => {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[(i + 1) % pts.length]
    const d = Math.hypot(x2 - x1, y2 - y1)
    const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d]
    return { x1: x1 + ux * (R + 5), y1: y1 + uy * (R + 5), x2: x2 - ux * (R + 7), y2: y2 - uy * (R + 7) }
  }
  return (
    <>
      {steps.map((_, i) => (
        <Link key={i} i={i} {...link(i)} />
      ))}
      {center && <Lines x={160} y={steps.length === 4 ? 90 : 106} text={center} max={14} size={9} />}
      {steps.map((s, i) => {
        const [cx, cy] = pts[i]
        return (
          <g key={i} data-a={i}>
            <circle cx={cx} cy={cy} r={R} fill="none" {...ink(false)} />
            <Icon name={s.icon} x={cx} y={cy} size={18} />
            <g data-hot={i} opacity={s.accent ? 1 : 0}>
              <circle cx={cx} cy={cy} r={R} fill="none" {...ink(true)} />
              <Icon name={s.icon} x={cx} y={cy} size={18} accent />
            </g>
            <Lines x={cx} y={cy + R + 13} text={s.label} max={12} accent={s.accent} size={9.5} />
          </g>
        )
      })}
      <Dot />
    </>
  )
}
function animateLoop(h, spec) {
  const pts = ringGeom(spec.steps.length)
  const n = spec.steps.length
  const R = 20
  spec.steps.forEach((s, i) => {
    const at = i * 1
    h.appear(h.q('a', i), at)
    h.lit(h.q('hot', i), at + 0.25, s.accent, 1)
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[(i + 1) % n]
    const d = Math.hypot(x2 - x1, y2 - y1)
    const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d]
    h.appear(h.q('link', i), at + 0.35, {})
    h.hop(h.q('dot')[0], [[x1 + ux * (R + 5), y1 + uy * (R + 5)], [x2 - ux * (R + 7), y2 - uy * (R + 7)]], at + 0.5, 0.45)
  })
}

// ------------------------------------------------------------------ fan-in: several sources flow into one result
const fanY = (n, i) => 80 + (i - (n - 1) / 2) * (n <= 3 ? 36 : 30)
const fanEnd = (n, i) => 80 + (i - (n - 1) / 2) * 5 // the links converge on the result card
function FanIn({ spec }) {
  const { sources, result } = spec
  const n = sources.length
  return (
    <>
      {sources.map((_, i) => (
        <Link key={i} i={i} x1={124} y1={fanY(n, i)} x2={209} y2={fanEnd(n, i)} />
      ))}
      {sources.map((s, i) => (
        <g key={i} data-a={i}>
          <rect x={16} y={fanY(n, i) - 11} width={104} height={22} rx={4} fill="none" {...ink(false)} />
          <Icon name={s.icon} x={30} y={fanY(n, i)} size={13} />
          <Text x={42} y={fanY(n, i) + 3.2} anchor="start" size={9.5}>{s.label}</Text>
        </g>
      ))}
      <Node i="r" cx={252} cy={80} size={62} icon={result.icon} label={result.label} sub={result.sub} accent={result.accent !== false} max={12} />
      <Dot />
    </>
  )
}
function animateFanIn(h, spec) {
  const n = spec.sources.length
  spec.sources.forEach((_, i) => {
    const at = i * 0.6
    h.appear(h.q('a', i), at, { x: -6 })
    h.appear(h.q('link', i), at + 0.2, {})
    h.hop(h.q('dot')[0], [[124, fanY(n, i)], [209, fanEnd(n, i)]], at + 0.3, 0.5)
  })
  const end = (n - 1) * 0.6 + 0.8
  h.appear(h.q('a', 'r'), end - 0.5)
  h.lit(h.q('hot', 'r'), end, spec.result.accent !== false, 1)
}

// ------------------------------------------------------------------ columns: a card moves across board columns
const colGeom = (spec) => {
  const n = spec.columns.length
  const pad = 14
  const gap = 10
  const cw = (W - 2 * pad - (n - 1) * gap) / n
  const x = (j) => pad + j * (cw + gap)
  const slot = (j) => 46 + (spec.columns[j].cards ?? 2) * 30 // where the moving card sits in column j
  return { n, cw, x, slot }
}
function Columns({ spec }) {
  const g = colGeom(spec)
  const last = g.n - 1
  return (
    <>
      {spec.columns.map((c, j) => (
        <g key={j} data-a={`c${j}`}>
          <Text x={g.x(j) + g.cw / 2} y={27} size={9.5}>{c.label}</Text>
          <rect x={g.x(j)} y={36} width={g.cw} height={130} rx={4} fill="none" strokeDasharray="3 3" {...ink(false)} strokeOpacity={0.3} />
          {Array.from({ length: c.cards ?? 2 }, (_, k) => (
            <g key={k} {...ink(false)} fill="none" strokeOpacity={0.4}>
              <rect x={g.x(j) + 8} y={46 + k * 30} width={g.cw - 16} height={22} rx={3} />
              <path d={`M${g.x(j) + 14} ${57 + k * 30}h${(g.cw - 28) * 0.6}`} />
            </g>
          ))}
        </g>
      ))}
      <g data-card="">
        <rect x={g.x(last) + 8} y={g.slot(last)} width={g.cw - 16} height={22} rx={3} fill="var(--background)" {...ink(true)} />
        <Text x={g.x(last) + g.cw / 2} y={g.slot(last) + 14.5} accent size={9}>{spec.card ?? 'Your job'}</Text>
      </g>
    </>
  )
}
function animateColumns(h, spec) {
  const g = colGeom(spec)
  const last = g.n - 1
  const card = h.q('card')[0]
  const off = (j) => ({ x: g.x(j) - g.x(last), y: g.slot(j) - g.slot(last) })
  for (let j = 0; j < g.n; j++) h.appear(h.q('a', `c${j}`), j * 0.12, { y: 6 })
  h.appear(card, 0.6, {})
  h.tl.set(card, off(0), 0)
  // the card hops column by column and ends where the markup draws it
  for (let j = 0; j < last; j++) h.fromTo(card, off(j), { ...off(j + 1), ease: 'power2.inOut' }, 1.3 + j * 0.9, 0.6)
}

// ------------------------------------------------------------------ score: input -> gauge filling, optional bars
function Score({ spec }) {
  const { input, score, bars = [], label } = spec
  const gx = bars.length ? 142 : 206
  const r = 31
  const c = 2 * Math.PI * r
  return (
    <>
      <Node i="in" cx={44} cy={80} size={48} icon={input.icon} label={input.label} max={10} />
      <Link i="l" x1={74} y1={80} x2={gx - r - 8} y2={80} />
      <g data-a="g">
        <circle cx={gx} cy={80} r={r} fill="none" {...ink(false)} strokeOpacity={0.2} />
        <circle data-arc="" cx={gx} cy={80} r={r} fill="none" {...ink(true)} strokeWidth={2.4} strokeLinecap="round" strokeDasharray={`${(c * score) / 100} ${c}`} transform={`rotate(-90 ${gx} ${80})`} />
        <text data-num="" x={gx} y={86} textAnchor="middle" fontSize={17} fontWeight={600} stroke="none" className="fill-brand">{score}</text>
        <Text x={gx} y={80 + r + 15} size={9.5}>{label ?? 'Score'}</Text>
      </g>
      {bars.map((b, i) => (
        <g key={i} data-a={`b${i}`}>
          <Text x={200} y={54 + i * 28} anchor="start" size={9}>{b.label}</Text>
          <rect x={200} y={59 + i * 28} width={96} height={5} rx={2} fill="none" {...ink(false)} strokeOpacity={0.3} />
          <rect data-bar="" x={200} y={59 + i * 28} width={(96 * b.value) / 100} height={5} rx={2} fill="var(--brand)" stroke="none" opacity={i === 0 ? 1 : 0.7} />
        </g>
      ))}
      <Dot />
    </>
  )
}
function animateScore(h, spec) {
  const { score, bars = [] } = spec
  const gx = bars.length ? 142 : 206
  const r = 31
  const c = 2 * Math.PI * r
  h.appear(h.q('a', 'in'), 0)
  h.appear(h.q('link', 'l'), 0.35, { x: -4 })
  h.hop(h.q('dot')[0], [[74, 80], [gx - r - 8, 80]], 0.5, 0.5)
  h.appear(h.q('a', 'g'), 0.95, {})
  h.fromTo(h.q('arc'), { attr: { 'stroke-dasharray': `0 ${c}` } }, { attr: { 'stroke-dasharray': `${(c * score) / 100} ${c}` }, ease: 'power2.out' }, 1.0, 1)
  h.count(h.q('num')[0], score, 1.0, 1)
  bars.forEach((_, i) => {
    h.appear(h.q('a', `b${i}`), 1.5 + i * 0.2, { y: 4 })
    h.grow(h.q('bar')[i], 1.7 + i * 0.2, 0.6, 0)
  })
}

// ------------------------------------------------------------------ checklist: rows tick one by one
const rowY = (i, res) => 60 + i * (res ? 21 : 24)
function Checklist({ spec }) {
  const { items, title, result } = spec
  return (
    <>
      <rect x={48} y={16} width={224} height={152} rx={5} fill="none" {...ink(false)} />
      {title && <Text x={62} y={36} anchor="start" size={9.5}>{title}</Text>}
      <path d="M48 44h224" fill="none" {...ink(false)} strokeOpacity={0.25} />
      {items.map((it, i) => (
        <g key={i} data-a={i}>
          <rect x={62} y={rowY(i, !!result) - 6} width={12} height={12} rx={2} fill="none" {...ink(false)} />
          <Text x={84} y={rowY(i, !!result) + 3.4} anchor="start" size={10}>{it.label}</Text>
          <g data-tick={i} fill="none" stroke="var(--brand)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d={`M64.5 ${rowY(i, !!result)}l2.5 2.6 4.5-5.4`} />
          </g>
        </g>
      ))}
      {result && (
        <g data-a="res">
          <rect x={160 - (result.label.length * 5.2 + 26) / 2} y={141} width={result.label.length * 5.2 + 26} height={18} rx={9} fill="none" {...ink(true)} />
          <Text x={160} y={153} accent size={9.5}>{result.label}</Text>
        </g>
      )}
    </>
  )
}
function animateChecklist(h, spec) {
  spec.items.forEach((_, i) => {
    h.appear(h.q('a', i), i * 0.2, { y: 4 }, 0.25)
    h.appear(h.q('tick', i), 0.9 + i * 0.55, {}, 0.25)
  })
  if (spec.result) h.appear(h.q('a', 'res'), 0.9 + spec.items.length * 0.55, { y: 4 })
}

// ------------------------------------------------------------------ chat: bubbles trade places
const bubble = (m) => Math.min(206, m.text.length * 5.3 + 22)
function Chat({ spec }) {
  return spec.messages.map((m, i) => {
    const y = 22 + i * 38
    const left = m.from === 'a'
    const w = bubble(m)
    const x = left ? 40 : 280 - w
    return (
      <g key={i} data-a={i}>
        <circle cx={left ? 22 : 298} cy={y + 13} r={9} fill="none" {...ink(!left)} />
        <Icon name={m.icon ?? (left ? 'user' : 'ai')} x={left ? 22 : 298} y={y + 13} size={11} accent={!left} />
        <rect x={x} y={y} width={w} height={26} rx={6} fill="none" {...ink(!left)} strokeOpacity={left ? 0.5 : 0.8} />
        <Text x={x + 11} y={y + 16} anchor="start" size={9.5} accent={!left}>{m.text}</Text>
      </g>
    )
  })
}
function animateChat(h, spec) {
  spec.messages.forEach((m, i) => h.appear(h.q('a', i), i * 0.85, { x: m.from === 'a' ? -10 : 10 }, 0.35))
}

// ------------------------------------------------------------------ calendar: a slot gets picked
const calGeom = (spec) => {
  const n = spec.days.length
  const cw = 264 / n
  return { n, cw, x: (c) => 28 + c * cw, y: (r) => 42 + r * 36 }
}
function Calendar({ spec }) {
  const g = calGeom(spec)
  const busy = new Set((spec.busy ?? []).map(([c, r]) => `${c}.${r}`))
  const [pc, pr] = spec.pick
  return (
    <>
      {spec.days.map((d, c) => (
        <Text key={d} x={g.x(c) + g.cw / 2 - 4} y={32} size={9.5}>{d}</Text>
      ))}
      {spec.days.flatMap((_, c) =>
        [0, 1, 2].map((r) => {
          const isBusy = busy.has(`${c}.${r}`)
          return (
            <g key={`${c}.${r}`} data-a={`${c}.${r}`}>
              <rect x={g.x(c)} y={g.y(r)} width={g.cw - 8} height={30} rx={3} fill={isBusy ? 'currentColor' : 'none'} fillOpacity={0.12} {...ink(false)} strokeOpacity={0.3} />
            </g>
          )
        }),
      )}
      <g data-hot="pick">
        <rect x={g.x(pc)} y={g.y(pr)} width={g.cw - 8} height={30} rx={3} fill="var(--background)" {...ink(true)} />
        <Icon name="check" x={g.x(pc) + (g.cw - 8) / 2} y={g.y(pr) + 15} size={14} accent />
      </g>
      {spec.label && (
        <g data-a="label">
          <Text x={160} y={170} accent size={10}>{spec.label}</Text>
        </g>
      )}
      <Dot />
    </>
  )
}
function animateCalendar(h, spec) {
  const g = calGeom(spec)
  const busy = new Set((spec.busy ?? []).map(([c, r]) => `${c}.${r}`))
  const [pc, pr] = spec.pick
  const centre = (c, r) => [g.x(c) + (g.cw - 8) / 2, g.y(r) + 15]
  const cells = h.q('a').filter((el) => el.dataset.a !== 'label')
  h.fromTo(cells, { opacity: 0 }, { opacity: 1, stagger: 0.04 }, 0, 0.25)
  const free = []
  for (let c = 0; c < g.n; c++) for (let r = 0; r < 3; r++) if (!busy.has(`${c}.${r}`) && !(c === pc && r === pr)) free.push([c, r])
  const trail = [free[0], free[Math.floor(free.length / 2)], [pc, pr]].filter(Boolean).map(([c, r]) => centre(c, r))
  h.hop(h.q('dot')[0], trail, 0.9, 1.2)
  h.lit(h.q('hot', 'pick'), 2.1, true)
  h.appear(h.q('a', 'label'), 2.3, { y: 4 })
}

// ------------------------------------------------------------------ chart: bars growing or a line drawing
const chartGeom = (spec) => {
  const n = spec.values.length
  const max = Math.max(...spec.values)
  const slot = 256 / n
  return { n, max, slot, bx: (i) => 36 + i * slot + slot / 2, by: (v) => 138 - (v / max) * 100 }
}
function Chart({ spec }) {
  const g = chartGeom(spec)
  const uid = useId()
  const hot = spec.hot ?? g.n - 1
  const line = spec.values.map((v, i) => `${i ? 'L' : 'M'}${g.bx(i)} ${g.by(v)}`).join('')
  return (
    <>
      {spec.title && <Text x={36} y={20} anchor="start" size={9.5}>{spec.title}</Text>}
      <path d="M36 138h256" fill="none" {...ink(false)} strokeOpacity={0.35} />
      {spec.kind === 'bars' ? (
        spec.values.map((v, i) => (
          <rect key={i} data-bar="" x={g.bx(i) - g.slot * 0.28} y={g.by(v)} width={g.slot * 0.56} height={138 - g.by(v)} rx={1.5} fill={i === hot ? 'var(--brand)' : 'currentColor'} fillOpacity={i === hot ? 0.9 : 0.22} stroke="none" />
        ))
      ) : (
        <>
          <clipPath id={uid}>
            <rect data-clip="" x={28} y={0} width={270} height={200} />
          </clipPath>
          <g clipPath={`url(#${uid})`} fill="none">
            <path d={line} {...ink(true)} strokeWidth={1.6} />
            {spec.values.map((v, i) => (
              <circle key={i} cx={g.bx(i)} cy={g.by(v)} r={2.6} fill="var(--background)" {...ink(i === g.n - 1)} />
            ))}
          </g>
        </>
      )}
      {spec.labels?.map((l, i) => (
        <Text key={i} x={g.bx(i)} y={154} size={8.5}>{l}</Text>
      ))}
      {spec.stat && (
        <g data-a="stat">
          <text x={292} y={21} textAnchor="end" fontSize={13} fontWeight={600} stroke="none" className="fill-brand">{spec.stat}</text>
        </g>
      )}
    </>
  )
}
function animateChart(h, spec) {
  const g = chartGeom(spec)
  if (spec.kind === 'bars') {
    h.fromTo(h.q('bar'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, stagger: 0.14 }, 0.2, 0.6)
  } else {
    const clip = h.q('clip')[0]
    h.fromTo(clip, { attr: { width: 0 } }, { attr: { width: 270 }, ease: 'power1.inOut' }, 0.2, 1.6)
  }
  h.appear(h.q('a', 'stat'), 0.2 + g.n * 0.14 + 0.5, { y: 4 })
}

// ------------------------------------------------------------------ rank: unsorted candidates settle into a ranked list
const rankY = (i) => 34 + i * 33
function Rank({ spec }) {
  const { input, rows } = spec
  return (
    <>
      <Node i="in" cx={38} cy={84} size={46} icon={input.icon} label={input.label} max={9} />
      <Link i="l" x1={66} y1={84} x2={90} y2={84} />
      {rows.map((r, i) => (
        <g key={i} data-a={i}>
          <rect x={98} y={rankY(i)} width={208} height={26} rx={4} fill="none" {...ink(i === 0)} />
          <Text x={108} y={rankY(i) + 16.5} anchor="start" size={9} accent={i === 0}>{`#${i + 1}`}</Text>
          <Text x={128} y={rankY(i) + 16.5} anchor="start" size={10} accent={i === 0}>{r.label}</Text>
          <rect x={218} y={rankY(i) + 11} width={56} height={4} rx={2} fill="none" {...ink(false)} strokeOpacity={0.25} />
          <rect data-bar="" x={218} y={rankY(i) + 11} width={(56 * r.score) / 100} height={4} rx={2} fill={i === 0 ? 'var(--brand)' : 'currentColor'} fillOpacity={i === 0 ? 1 : 0.4} stroke="none" />
          <Text x={298} y={rankY(i) + 16.5} anchor="end" size={9.5} accent={i === 0}>{r.score}</Text>
        </g>
      ))}
    </>
  )
}
function animateRank(h, spec) {
  const n = spec.rows.length
  h.appear(h.q('a', 'in'), 0)
  h.appear(h.q('link', 'l'), 0.3, { x: -4 })
  spec.rows.forEach((_, i) => {
    const el = h.q('a', i)
    const start = (i + 2) % n // a shuffled starting order
    const dy = (start - i) * 33
    h.tl.fromTo(el, { opacity: 0, y: dy }, { opacity: 1, y: dy, duration: 0.3, immediateRender: false }, 0.5 + i * 0.15)
    h.tl.to(el, { y: 0, duration: 0.8, ease: 'power2.inOut', immediateRender: false }, 1.9)
  })
  h.grow(h.q('bar'), 2.0, 0.6, 0.1)
}

export const LAYOUTS = {
  chain: { Render: Chain, animate: animateChain },
  loop: { Render: Loop, animate: animateLoop },
  'fan-in': { Render: FanIn, animate: animateFanIn },
  columns: { Render: Columns, animate: animateColumns },
  score: { Render: Score, animate: animateScore },
  checklist: { Render: Checklist, animate: animateChecklist },
  chat: { Render: Chat, animate: animateChat },
  calendar: { Render: Calendar, animate: animateCalendar },
  chart: { Render: Chart, animate: animateChart },
  rank: { Render: Rank, animate: animateRank },
}
