// Spec validation, shared by the dev warning in FlowFigure and by check.mjs (plain JS: no JSX, importable from Node).
import { ICON_PATHS } from './iconPaths.js'

const isIcon = (n) => typeof n === 'string' && n in ICON_PATHS
const nonEmpty = (s) => typeof s === 'string' && s.length > 0
const arr = (a, min, max) => Array.isArray(a) && a.length >= min && a.length <= max

// per layout: list of problems (strings), [] when the spec is fine
const CHECKS = {
  chain: (s) => [
    !arr(s.steps, 2, 5) && 'steps: 2 to 5 items',
    ...(s.steps || []).flatMap((t, i) => [!isIcon(t.icon) && `steps[${i}].icon unknown "${t.icon}"`, !nonEmpty(t.label) && `steps[${i}].label missing`]),
  ],
  loop: (s) => [
    !arr(s.steps, 3, 4) && 'steps: 3 or 4 items',
    ...(s.steps || []).flatMap((t, i) => [!isIcon(t.icon) && `steps[${i}].icon unknown "${t.icon}"`, !nonEmpty(t.label) && `steps[${i}].label missing`]),
  ],
  'fan-in': (s) => [
    !arr(s.sources, 2, 5) && 'sources: 2 to 5 items',
    ...(s.sources || []).flatMap((t, i) => [!isIcon(t.icon) && `sources[${i}].icon unknown "${t.icon}"`, !nonEmpty(t.label) && `sources[${i}].label missing`]),
    !(s.result && isIcon(s.result.icon) && nonEmpty(s.result.label)) && 'result: {icon,label} required',
  ],
  columns: (s) => [
    !arr(s.columns, 2, 4) && 'columns: 2 to 4 items',
    ...(s.columns || []).map((c, i) => !nonEmpty(c.label) && `columns[${i}].label missing`),
  ],
  score: (s) => [
    !(s.input && isIcon(s.input.icon) && nonEmpty(s.input.label)) && 'input: {icon,label} required',
    !(typeof s.score === 'number' && s.score >= 0 && s.score <= 100) && 'score: number 0..100',
    s.bars && !arr(s.bars, 1, 3) && 'bars: 1 to 3 items',
  ],
  checklist: (s) => [
    !arr(s.items, 2, s.result ? 4 : 5) && 'items: 2 to 5 (max 4 when result is set)',
    ...(s.items || []).map((t, i) => !nonEmpty(t.label) && `items[${i}].label missing`),
  ],
  chat: (s) => [
    !arr(s.messages, 2, 4) && 'messages: 2 to 4 items',
    ...(s.messages || []).map((m, i) => (m.from !== 'a' && m.from !== 'b') || !nonEmpty(m.text) ? `messages[${i}] needs from:'a'|'b' and text` : false),
  ],
  calendar: (s) => [
    !arr(s.days, 3, 5) && 'days: 3 to 5 items',
    !(Array.isArray(s.pick) && s.pick.length === 2) && 'pick: [col,row]',
  ],
  chart: (s) => [
    s.kind !== 'bars' && s.kind !== 'line' && "kind: 'bars' | 'line'",
    !arr(s.values, 3, 7) && 'values: 3 to 7 numbers',
  ],
  rank: (s) => [
    !(s.input && isIcon(s.input.icon) && nonEmpty(s.input.label)) && 'input: {icon,label} required',
    !arr(s.rows, 3, 4) && 'rows: 3 or 4 items, best first',
    ...(s.rows || []).map((r, i) => (!nonEmpty(r.label) || typeof r.score !== 'number') && `rows[${i}] needs label and numeric score`),
  ],
}

export const LAYOUT_NAMES = Object.keys(CHECKS)

export function validateSpec(spec) {
  if (!spec || typeof spec !== 'object') return ['spec is not an object']
  if (!CHECKS[spec.layout]) return [`unknown layout "${spec.layout}" (use ${LAYOUT_NAMES.join(', ')})`]
  if (!nonEmpty(spec.alt)) return ['alt: required, one sentence describing the flow (used as aria-label)']
  return CHECKS[spec.layout](spec).filter(Boolean)
}
