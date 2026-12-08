import { gsap } from '../../lib/gsap'

export const FAMILIES = ['power1', 'power2', 'power3', 'power4', 'expo', 'circ', 'sine', 'back', 'elastic', 'bounce']
export const DIRECTIONS = [
  { value: 'out', label: 'Out' },
  { value: 'in', label: 'In' },
  { value: 'inOut', label: 'In-out' },
]
/** the two custom curves, registered in lib/gsap */
export const HOUSE = {
  kgDrift: { label: 'KareerGrowth Drift', path: 'M0,0 C0.3,0.9 0.1,1 1,1' },
  kgInOut: { label: 'KareerGrowth Punch', path: 'M0,0 C0.7,0 0.16,1 1,1' },
}
export const ALL_EASES = ['linear', ...FAMILIES.flatMap((f) => DIRECTIONS.map((d) => `${f}.${d.value}`))]

export const easeFn = (name) => gsap.parseEase(name) || ((t) => t)

/** plot coordinates inside the 100x100 viewBox (the square spans 24..76) */
export const plot = (t, v) => ({ x: 24 + 52 * t, y: 76 - 52 * v })

export function curvePath(name, steps = 96) {
  const fn = easeFn(name)
  return `M${Array.from({ length: steps + 1 }, (_, i) => {
    const { x, y } = plot(i / steps, fn(i / steps))
    return `${x.toFixed(2)},${y.toFixed(2)}`
  }).join(' L')}`
}

export function linearCss(name, steps = 32) {
  const fn = easeFn(name)
  const stops = Array.from({ length: steps + 1 }, (_, i) => `${+fn(i / steps).toFixed(4)} ${Math.round((100 * i) / steps)}%`)
  return `linear(${stops.join(', ')})`
}

/** "cubic-bezier(x1, y1, x2, y2)" or four numbers; x values must be within 0..1 */
export function parseBezier(text) {
  const n = String(text).match(/-?\d*\.?\d+/g)?.slice(0, 4).map(Number)
  if (!n || n.length < 4 || n[0] < 0 || n[0] > 1 || n[2] < 0 || n[2] > 1) return null
  return n
}

export function bezierPath([x1, y1, x2, y2], steps = 96) {
  const at = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3
  return `M${Array.from({ length: steps + 1 }, (_, i) => {
    const { x, y } = plot(at(i / steps, x1, x2), at(i / steps, y1, y2))
    return `${x.toFixed(2)},${y.toFixed(2)}`
  }).join(' L')}`
}
