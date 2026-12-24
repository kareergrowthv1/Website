// Domain-warped paint sphere, with a CSS gradient underneath when WebGL is unavailable.
// There is one ball, mounted once by the app: it waits bottom-right as a chat button on every page
// and, where a page has a [data-orb-slot], flies into it on scroll.
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { startVoice } from './voice'

const VERT = 'attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0.0, 1.0); }'

const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D noiseTex;
uniform float time, stir, px;
uniform vec2 pan;
uniform vec3 ripples[3]; // x, y, age in seconds

float noise(vec2 p){
  vec2 f = fract(p);
  return texture2D(noiseTex, (floor(p) + f * f * (3.0 - 2.0 * f) + 0.5) / 256.0).r;
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= 0.5; }
  return s / 0.9375;
}
vec3 ramp(float t){
  vec3 c = vec3(0.227, 0.059, 0.020);
  c = mix(c, vec3(0.992, 0.333, 0.114), smoothstep(0.27, 0.43, t));
  c = mix(c, vec3(1.000, 0.478, 0.239), smoothstep(0.43, 0.50, t));
  c = mix(c, vec3(1.000, 0.620, 0.420), smoothstep(0.50, 0.57, t));
  c = mix(c, vec3(1.000, 0.824, 0.722), smoothstep(0.57, 0.65, t));
  return mix(c, vec3(1.000, 0.957, 0.925), smoothstep(0.65, 0.76, t));
}
void main(){
  float r = length(v);
  if (r > 1.0) discard;
  float z = sqrt(1.0 - r * r);
  vec2 p = v / (0.55 + 0.45 * z); // wrap the paint round the ball

  for (int i = 0; i < 3; i++) {
    float age = ripples[i].z;
    if (age < 0.0 || age > 1.6) continue;
    vec2 d = p - ripples[i].xy;
    float len = length(d) + 0.001;
    float w = (len - age * 1.3) * 9.0;
    p += d / len * sin(w) * exp(-w * w * 0.25) * 0.07 * (1.0 - age / 1.6);
  }
  float a = stir * 1.6 * (1.0 - r);
  p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;

  vec2 s = p * vec2(0.75, 0.95) + pan;
  vec2 q = vec2(fbm(s + time), fbm(s + vec2(5.2, 1.3) - time));
  vec2 w = vec2(fbm(s + 2.2 * q + vec2(1.7, 9.2) + time * 0.6), fbm(s + 2.2 * q + vec2(8.3, 2.8)));
  float f = fbm(s * vec2(0.7, 1.4) + 1.7 * (w - 0.5) + 1.1 * (q - 0.5));
  f = (f - 0.5) * 1.5 + 0.49;

  vec3 col = ramp(f);
  float light = clamp(dot(vec3(v, z), normalize(vec3(-0.5, 0.55, 0.67))), 0.0, 1.0);
  col = mix(col, col * (0.62 + 0.5 * light), 0.5);
  col += 0.3 * pow(r, 5.0) * vec3(0.35, 0.18, 0.10);
  col += 0.18 * pow(light, 4.0);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.07;
  float alpha = 1.0 - smoothstep(1.0 - 0.045 - px, 1.0, r);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}`

function setup(gl) {
  const program = gl.createProgram()
  const shaders = [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].map(([type, src]) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    gl.attachShader(program, s)
    return s
  })
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  shaders.forEach((s) => gl.deleteShader(s))

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  // seeded value noise so the sphere looks the same on every load
  let seed = 7
  const data = new Uint8Array(256 * 256 * 4).map(() => (seed = (seed * 16807) % 2147483647) & 255)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, data)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

  return Object.fromEntries(['time', 'stir', 'px', 'pan', 'ripples'].map((n) => [n, gl.getUniformLocation(program, n)]))
}

export function Orb({ path }) {
  const api = useRef(null)

  useEffect(() => {
    let slot = null // the current page's [data-orb-slot], if it has one
    let tab = null
    // built by hand, not by React: it moves between the slot and <body>
    const ball = document.createElement('button')
    ball.type = 'button'
    // the paint sits in its own layer so it can zoom without disturbing the button's flight; then three echo rings
    ball.innerHTML =
      '<span aria-hidden="true" class="absolute inset-0"><span class="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff4ec_0%,#ff9e6b_22%,#fd551d_50%,#3a0f05_100%)] group-data-[gl=true]:hidden"></span></span>' +
      '<span aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-full border border-brand-muted opacity-0"></span>'.repeat(3)
    const [paint, ...rings] = ball.children
    // a fresh canvas per mount, so the context can be released on cleanup
    const canvas = document.createElement('canvas')
    canvas.className = 'pointer-events-none absolute inset-0 block size-full'
    canvas.setAttribute('aria-hidden', 'true')
    const gl = canvas.getContext('webgl', { antialias: false })
    const u = gl && setup(gl)

    const still = reducedMotion()
    const state = { time: 4, stir: 0, stirAt: -10, voice: 0, pan: [0, 0], target: [0, 0], ripples: [], now: 0 }
    let call = null // the open voice conversation
    const ripples = new Float32Array(9)
    let raf = 0
    let last = 0
    let mode = '' // 'parked' (corner), 'flying' or 'docked' (in the slot)

    const draw = () => {
      if (!u) return
      ripples.fill(-1)
      state.ripples.forEach((r, i) => ripples.set([r.x, r.y, state.now - r.at], i * 3))
      gl.uniform1f(u.time, state.time)
      gl.uniform1f(u.stir, state.stir + 0.5 * state.voice)
      gl.uniform2fv(u.pan, state.pan)
      gl.uniform3fv(u.ripples, ripples)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    // while her voice plays the ball zooms gently and thin rings echo outwards
    const echo = () => {
      const v = state.voice
      paint.style.scale = v ? 1 + v * (0.07 + 0.04 * Math.sin(state.now * 5)) : ''
      const reach = mode === 'flying' ? 0.3 : 0.55 // in the corner this stays inside the screen edge
      rings.forEach((ring, i) => {
        const age = (state.now * 0.7 + i / 3) % 1
        ring.style.inset = v ? `${-50 * reach * age}%` : ''
        ring.style.opacity = v ? Math.min(1, v * 1.5) * (1 - age) : ''
      })
    }
    const frame = (t) => {
      raf = requestAnimationFrame(frame)
      if (t - last < 29) return // ~33fps
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0.03
      last = t
      state.now += dt
      // while her voice plays the paint churns with its loudness, then settles
      const heard = call?.level() ?? 0
      state.voice += (heard - state.voice) * (1 - Math.exp(-dt / (heard > state.voice ? 0.08 : 0.45)))
      if (!heard && state.voice < 0.01) state.voice = 0
      echo()
      state.time += dt * (0.12 + 1.1 * state.voice)
      const k = 1 - Math.exp(-dt / 0.35)
      state.pan = state.pan.map((v, i) => v + (state.target[i] - v) * k)
      // stir: quick attack, slower release
      const rising = state.now - state.stirAt < 0.36
      state.stir += ((rising ? 1 : 0) - state.stir) * (1 - Math.exp(-dt / (rising ? 0.12 : 0.7)))
      draw()
    }
    const run = (on) => {
      cancelAnimationFrame(raf)
      last = 0
      if (on && !still) raf = requestAnimationFrame(frame)
    }
    const ripple = (x, y) => {
      state.ripples = [...state.ripples, { x, y, at: state.now }].slice(-3)
    }
    api.current = {
      hangUp: () => call?.stop(),
      tab(i, first) {
        state.target = [i * 3.1, i * 1.7]
        if (still || first) {
          state.pan = [...state.target]
          draw()
          return
        }
        state.stirAt = state.now
        ripple(0, 0)
      },
    }

    // full resolution in flight and docked, a tiny buffer while parked
    const resize = () => {
      if (!u) return
      const size = Math.round(mode === 'parked' ? ball.offsetWidth * Math.min(window.devicePixelRatio, 2) : (slot?.offsetWidth ?? ball.offsetWidth) * Math.min(window.devicePixelRatio, 1.5))
      if (canvas.width !== size) {
        canvas.width = canvas.height = size
        gl.viewport(0, 0, size, size)
        gl.uniform1f(u.px, 2 / size)
      }
      draw()
    }

    const setMode = (next) => {
      if (next === mode) return
      mode = next
      const docked = next === 'docked'
      ball.className = `group cursor-pointer rounded-full ${docked ? 'absolute inset-0 size-full' : 'fixed top-0 left-0 z-[150] transition-opacity duration-300'}`
      ball.style.cssText = ''
      ball.tabIndex = next === 'parked' ? 0 : -1
      if (next === 'parked') ball.setAttribute('aria-label', 'Voice assistant')
      else ball.removeAttribute('aria-label')
      ball.setAttribute('aria-hidden', next !== 'parked')
      const parent = docked ? slot : document.body
      if (ball.parentNode !== parent) parent.append(ball)
    }

    // how docked the ball is follows the slot's height on screen: in from below, out over the top
    const place = () => {
      const found = document.querySelector('[data-orb-slot]')
      if (found !== slot) {
        ro.disconnect()
        slot = found
        tab = null
        if (slot) ro.observe(slot)
      }
      if (slot && slot.dataset.tab !== tab) {
        const first = tab === null
        tab = slot.dataset.tab
        api.current.tab(Number(tab), first)
      }
      const box = slot?.getBoundingClientRect()
      const vh = window.innerHeight
      const c = box ? (box.top + box.height / 2) / vh : 0
      const p = !box?.height ? 0 : still ? 1 : gsap.utils.clamp(0, 1, Math.min((1.05 - c) / 0.45, (c + 0.05) / 0.45))
      const was = mode
      setMode(p === 0 ? 'parked' : p === 1 ? 'docked' : 'flying')
      if (mode !== 'docked') {
        const wide = window.innerWidth >= 1024
        const small = wide ? 60 : 52
        const gap = wide ? 20 : 16
        const x = document.documentElement.clientWidth - gap - small
        let y = vh - gap - small
        // sit above a page's bottom toolbar instead of covering its buttons
        const bar = document.querySelector('[data-orb-avoid]')?.firstElementChild?.getBoundingClientRect()
        if (bar && bar.right > x && bar.top < y + small && bar.bottom > y) y = bar.top - 12 - small
        const e = p * p * (3 - 2 * p)
        const mix = gsap.utils.interpolate
        ball.style.width = ball.style.height = `${mix(small, box?.width ?? small, e)}px`
        ball.style.transform = `translate3d(${mix(x, box?.left ?? x, e)}px, ${mix(y, box?.top ?? y, e)}px, 0)`
        ball.style.boxShadow = `0 8px 24px rgb(0 0 0 / ${0.35 * (1 - e)})`
        // phones: step aside for the footer's links
        const footer = !wide && mode === 'parked' && document.querySelector('[data-transition-content] > footer')
        const covered = footer && footer.getBoundingClientRect().top < y + small
        ball.style.opacity = covered ? 0 : 1
        ball.style.visibility = covered ? 'hidden' : 'visible'
      }
      if (mode !== was) resize()
    }

    const onClick = (e) => {
      if (mode !== 'parked') {
        const b = ball.getBoundingClientRect()
        ripple(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2)
      }
      if (call) return call.stop()
      call = startVoice(() => (call = null))
    }
    ball.addEventListener('click', onClick)

    if (u) {
      paint.append(canvas)
      ball.dataset.gl = 'true'
    }
    const ro = new ResizeObserver(resize)
    place()
    gsap.ticker.add(place) // reduced motion: no flying, it just sits in the slot or the corner
    window.addEventListener('resize', resize)
    run(true)
    const lost = () => {
      run(false)
      canvas.hidden = true
      delete ball.dataset.gl
    }
    canvas.addEventListener('webglcontextlost', lost)

    return () => {
      call?.stop()
      window.removeEventListener('resize', resize)
      run(false)
      gsap.ticker.remove(place)
      ro.disconnect()
      canvas.removeEventListener('webglcontextlost', lost)
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
      ball.remove()
      api.current = null
    }
  }, [])

  // leaving a page releases the microphone
  useEffect(() => () => api.current?.hangUp(), [path])

  return null
}
