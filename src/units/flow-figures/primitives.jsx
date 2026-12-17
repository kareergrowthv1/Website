// Drawing primitives shared by every layout. Look and colours come from the home feature figures
// (units/home-demo/features/shared.jsx): grey line work at half opacity on the theme background, the orange accent
// is var(--brand), labels use fill-foreground-muted. Canvas is 320 x 200 (16:10, the same box as the old cover).
import { ICON_PATHS } from './iconPaths'

export const W = 320
export const H = 200

// grey line work, or the orange accent
export const ink = (accent) => ({ stroke: accent ? 'var(--brand)' : 'currentColor', strokeOpacity: accent ? 0.95 : 0.5 })

/** line icon centred on (x, y), `size` px of canvas */
export function Icon({ name, x, y, size = 22, accent, ...rest }) {
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`} fill="none" strokeLinecap="round" strokeLinejoin="round" {...ink(accent)} {...rest}>
      <path d={ICON_PATHS[name]} />
    </g>
  )
}

export const Text = ({ x, y, accent, anchor = 'middle', size = 9, weight, children, ...rest }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} stroke="none" className={accent ? 'fill-brand' : 'fill-foreground-muted'} {...rest}>
    {children}
  </text>
)

/** one or two centred lines: breaks at the space nearest the middle when longer than `max` characters */
export function Lines({ x, y, text, max = 11, lead = 11, ...rest }) {
  let rows = [text]
  if (text.length > max && text.includes(' ')) {
    const mid = text.length / 2
    const at = [...text].map((c, i) => (c === ' ' ? i : -1)).filter((i) => i > 0).sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))[0]
    rows = [text.slice(0, at), text.slice(at + 1)]
  }
  return rows.map((r, i) => (
    <Text key={i} x={x} y={y + i * lead} {...rest}>
      {r}
    </Text>
  ))
}

/** square node: icon in a rounded box with a label below. [data-a] appears, [data-hot] is the orange copy
 *  (shown at rest only when `accent`). */
export function Node({ i, cx, cy, size = 54, icon, label, sub, accent, max = 11 }) {
  const half = size / 2
  const box = { x: cx - half, y: cy - half, width: size, height: size, rx: 6, fill: 'none' }
  return (
    <g data-a={i}>
      <rect {...box} {...ink(false)} />
      <Icon name={icon} x={cx} y={cy} size={size * 0.46} />
      <g data-hot={i} opacity={accent ? 1 : 0}>
        <rect {...box} {...ink(true)} />
        <Icon name={icon} x={cx} y={cy} size={size * 0.46} accent />
      </g>
      <Lines x={cx} y={cy + half + 14} text={label} max={max} accent={accent} size={9.5} />
      {sub && <Text x={cx} y={cy + half + (label.length > max && label.includes(' ') ? 36 : 25)} size={8} opacity={0.75}>{sub}</Text>}
    </g>
  )
}

/** dashed arrow from (x1, y1) to (x2, y2) with an arrow head; [data-link] fades in */
export function Link({ i, x1, y1, x2, y2 }) {
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return (
    <g data-link={i} fill="none" {...ink(false)}>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} strokeDasharray="3 3" />
      <path d="M-4.5-3.5L0 0-4.5 3.5" transform={`translate(${x2} ${y2}) rotate(${deg})`} />
    </g>
  )
}

/** the orange dot that travels along links (hidden at rest) */
export const Dot = () => <circle data-dot="" r={3.2} cx={0} cy={0} fill="var(--brand)" stroke="none" opacity={0} />
