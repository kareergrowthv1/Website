import { useEffect, useRef } from 'react'

// Decorative backdrop for the upload box, inspired by the antigravity.google hero: hundreds of tiny rounded dashes that
// all point along the line to a moving focus. The focus eases toward the pointer (box centre when idle), dashes close to
// it are small/faint, far ones longer and bolder, so the pattern re-arranges as you move. Idle: slow drift and a gentle swirl.
// Canvas 2D, one rAF loop (paused off-screen / tab hidden), no per-frame allocation. Static frame under reduced motion.

// ---- tuning knobs ----
const COUNT_DESKTOP = 900
const COUNT_PHONE = 300
const PHONE_MAX_W = 640
const COLORS = ['255,98,24', '233,78,10', '196,66,10', '70,60,56'] // brand orange, deeper orange, burnt, charcoal (r,g,b)
const ALPHA_STEPS = 32 // opacity quantisation (fine enough that no popping is visible)
const ALPHA_MAX = 0.62
const MAX_ALPHA = 1 // global opacity multiplier
const CORE_RADIUS = 0.1 // empty zone around the focus (fraction of the box's longer side)
const FULL_RADIUS = 0.55 // distance at which dashes reach full length
const MIN_LEN = 2, MAX_LEN = 11 // dash length in px
const MIN_W = 1.1, MAX_W = 2.1 // dash thickness in px
const SWIRL = 0.35 // radians of extra twist away from the pure radial direction
const DRIFT = 5 // px of idle wander per dash
const FOCUS_OMEGA = 5 // focus spring stiffness (critically damped): higher = snappier, lower = silkier
const CALM = { rx: 0.2, ry: 0.2, strength: 0.8 } // soft quiet area (box centre) behind the button/description

export function ParticleDashes({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0, h = 0, dpr = 1, n = 0, raf = 0, visible = true, running = false
    let fx = 0, fy = 0, vx = 0, vy = 0, tx = 0, ty = 0, pulse = 0, active = false
    let px, py, ph, pr, pc // per-dash x, y, phase, random 0..1, colour index
    const lvl = ALPHA_STEPS
    const styles = []
    for (let c = 0; c < COLORS.length; c++) for (let a = 0; a < lvl; a++) styles.push(`rgba(${COLORS[c]},${(ALPHA_MAX * MAX_ALPHA * (a + 1) / lvl).toFixed(3)})`)

    const seed = () => {
      n = w <= PHONE_MAX_W ? COUNT_PHONE : COUNT_DESKTOP
      px = new Float32Array(n); py = new Float32Array(n); ph = new Float32Array(n); pr = new Float32Array(n); pc = new Uint8Array(n)
      // jittered grid so the density is even, no clumps
      const cols = Math.ceil(Math.sqrt(n * w / h)), rows = Math.ceil(n / cols)
      const cw = w / cols, ch = h / rows
      for (let i = 0; i < n; i++) {
        const gx = i % cols, gy = (i / cols) | 0
        px[i] = (gx + Math.random()) * cw
        py[i] = (gy + Math.random()) * ch
        ph[i] = Math.random() * 6.2832
        pr[i] = Math.random()
        pc[i] = (Math.random() * COLORS.length) | 0
      }
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'round'
      const side = Math.max(w, h)
      const core = CORE_RADIUS * side, full = FULL_RADIUS * side
      const calmX = w * 0.5, calmY = h * 0.5
      const irx = 1 / (CALM.rx * w), iry = 1 / (CALM.ry * h)
      for (let i = 0; i < n; i++) {
        const x = px[i] + Math.cos(t * 0.00035 + ph[i]) * DRIFT
        const y = py[i] + Math.sin(t * 0.0003 + ph[i] * 1.3) * DRIFT
        const dx = x - fx, dy = y - fy
        const d = Math.sqrt(dx * dx + dy * dy)
        let k = (d - core) / (full - core)
        if (k <= 0) continue
        if (k > 1) k = 1
        const e = k * k * (3 - 2 * k) // smoothstep: small near the focus, full far away
        const cx = (x - calmX) * irx, cy = (y - calmY) * iry
        const calm = 1 - CALM.strength * Math.exp(-(cx * cx + cy * cy))
        let a = e * calm
        if (pulse > 0.01) a += pulse * 0.5 * Math.max(0, 1 - Math.abs(d - (1 - pulse) * side * 0.8) / 60)
        if (a > 1) a = 1
        const ai = Math.min(lvl - 1, (a * lvl) | 0)
        if (a < 0.015) continue
        const ang = Math.atan2(dy, dx) + SWIRL * (pr[i] - 0.5) * 2 + Math.sin(t * 0.0004 + ph[i]) * 0.25
        const len = (n === COUNT_PHONE ? 0.8 : 1) * (MIN_LEN + (MAX_LEN - MIN_LEN) * e * (0.6 + 0.4 * pr[i])) * 0.5
        const ux = Math.cos(ang) * len, uy = Math.sin(ang) * len
        ctx.strokeStyle = styles[pc[i] * lvl + ai]
        ctx.lineWidth = MIN_W + (MAX_W - MIN_W) * pr[i] * e
        ctx.beginPath()
        ctx.moveTo(x - ux, y - uy)
        ctx.lineTo(x + ux, y + uy)
        ctx.stroke()
      }
    }

    let last = 0
    const frame = (t) => {
      raf = 0
      if (!running) return
      const dt = Math.min(0.05, Math.max(0.001, (t - last) / 1000)); last = t
      if (!active) { tx = w * 0.5; ty = h * 0.5 }
      // critically damped spring, sub-stepped so it stays stable and frame-rate independent
      const steps = Math.ceil(dt / 0.008), h2 = dt / steps, o = FOCUS_OMEGA
      for (let s = 0; s < steps; s++) {
        vx += (o * o * (tx - fx) - 2 * o * vx) * h2; vy += (o * o * (ty - fy) - 2 * o * vy) * h2
        fx += vx * h2; fy += vy * h2
      }
      pulse *= Math.exp(-dt * 2.5)
      draw(t)
      raf = requestAnimationFrame(frame)
    }
    const sync = () => {
      const want = !reduce && visible && !document.hidden
      if (want && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame) }
      else if (!want && running) { running = false; cancelAnimationFrame(raf); raf = 0 }
    }

    const resize = () => {
      const r = host.getBoundingClientRect()
      if (!r.width || !r.height) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const first = !px
      if (first || (w <= PHONE_MAX_W) !== (n === COUNT_PHONE)) seed()
      else for (let i = 0; i < n; i++) { px[i] = Math.min(px[i], w); py[i] = Math.min(py[i], h) }
      if (first) { fx = tx = w * 0.5; fy = ty = h * 0.5 }
      if (reduce) draw(0)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() })
    io.observe(host)
    const onVis = () => sync()
    document.addEventListener('visibilitychange', onVis)

    const move = (e) => {
      const r = host.getBoundingClientRect()
      tx = e.clientX - r.left; ty = e.clientY - r.top; active = true
    }
    const leave = (e) => { if (e.pointerType !== 'touch') active = false }
    const down = (e) => { move(e); pulse = 1 }
    const up = (e) => { if (e.pointerType === 'touch') active = false }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerdown', down)
    host.addEventListener('pointerup', up)
    host.addEventListener('pointercancel', up)
    host.addEventListener('pointerleave', leave)
    sync()

    return () => {
      running = false; cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerdown', down)
      host.removeEventListener('pointerup', up)
      host.removeEventListener('pointercancel', up)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />
}
