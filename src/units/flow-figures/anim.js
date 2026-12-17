// Timeline helpers for the layouts. Rule: the markup draws the FINISHED picture (also what reduced-motion shows);
// every tween here is a fromTo that starts from the hidden state and ends on that finished picture, so the
// looping timeline can rewind seamlessly and revert() restores the static drawing.
export const zeroOf = (from) => Object.fromEntries(Object.keys(from).map((k) => [k, k.startsWith('scale') ? 1 : 0]))

export function helpers(tl, svg) {
  const q = (name, val) => [...svg.querySelectorAll(val === undefined ? `[data-${name}]` : `[data-${name}="${val}"]`)]
  const fromTo = (el, from, to, at, duration = 0.3, ease = 'power2.out') => tl.fromTo(el, from, { duration, ease, immediateRender: false, ...to }, at)
  /** fade (and slide) in */
  const appear = (el, at, from = { y: 6 }, duration = 0.3) => fromTo(el, { opacity: 0, ...from }, { ...zeroOf(from), opacity: 1 }, at, duration)
  /** orange copy lights up at `at`; unless `keep` it goes out again after `hold` */
  const lit = (el, at, keep, hold = 1) => {
    fromTo(el, { opacity: 0 }, { opacity: 1 }, at, 0.2)
    if (!keep) tl.to(el, { opacity: 0, duration: 0.25, immediateRender: false }, at + hold)
  }
  /** the dot visits each point in turn */
  const hop = (dot, pts, at, duration = 0.45) => {
    const each = duration / (pts.length - 1)
    tl.set(dot, { opacity: 1, attr: { cx: pts[0][0], cy: pts[0][1] } }, at)
    for (let k = 1; k < pts.length; k++) fromTo(dot, { attr: { cx: pts[k - 1][0], cy: pts[k - 1][1] } }, { attr: { cx: pts[k][0], cy: pts[k][1] }, ease: 'power1.inOut' }, at + (k - 1) * each, each)
    tl.set(dot, { opacity: 0 }, at + duration)
  }
  /** fill from the left (bars) */
  const grow = (el, at, duration = 0.5, stagger = 0.12) => fromTo(el, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, stagger }, at, duration)
  /** number counter: text goes 0 -> value */
  const count = (el, value, at, duration = 0.8) => {
    const o = { v: 0 }
    tl.fromTo(o, { v: 0 }, { v: value, duration, ease: 'power2.out', immediateRender: false, onUpdate: () => (el.textContent = Math.round(o.v)) }, at)
  }
  return { q, fromTo, appear, lit, hop, grow, count, tl }
}
