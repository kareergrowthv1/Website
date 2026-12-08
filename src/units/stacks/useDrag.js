// Pointer drag with smoothed velocity, shared by both stacks. offset is in "cards".
import { useRef } from 'react'
import { gsap } from '../../lib/gsap'

export function useDrag({ axis, state, perPx, canStart, onStart, onMove, onRelease }) {
  const d = useRef({ on: false, moved: false, from: 0, start: 0, v: 0, last: 0, t: 0 })

  const end = () => {
    const p = d.current
    if (!p.on) return
    p.on = false
    onRelease(performance.now() - p.t < 80 ? p.v : 0, p.moved)
  }

  return {
    moved: () => d.current.moved,
    active: () => d.current.on,
    handlers: {
      onPointerDown(e) {
        d.current.moved = false
        if (e.button !== 0 || e.target.closest('[aria-label="Previous"], [aria-label="Next"]')) return
        if (canStart && !canStart(e)) return
        gsap.killTweensOf(state.current)
        d.current = { on: true, moved: false, from: e[axis], start: state.current.offset, v: 0, last: e[axis], t: performance.now() }
      },
      onPointerMove(e) {
        const p = d.current
        if (!p.on) return
        if (!p.moved && Math.abs(e[axis] - p.from) > 4) {
          p.moved = true
          onStart?.()
        }
        const k = perPx()
        const now = performance.now()
        state.current.offset = p.start + (e[axis] - p.from) * k
        p.v = 0.6 * p.v + (0.4 * (e[axis] - p.last) * k) / Math.max(1, now - p.t)
        p.last = e[axis]
        p.t = now
        onMove()
      },
      onPointerUp: end,
      onPointerLeave: end,
      onPointerCancel: end,
    },
  }
}
