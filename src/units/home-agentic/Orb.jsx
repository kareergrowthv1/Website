// Domain-warped paint sphere, with a CSS gradient underneath when WebGL is unavailable.
import { useEffect, useRef } from 'react'
import { reducedMotion } from '../../lib/motion'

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

export function Orb({ tab }) {
  const host = useRef(null)
  const api = useRef(null)

  useEffect(() => {
    // a fresh canvas per mount, so the context can be released on cleanup
    const canvas = document.createElement('canvas')
    canvas.className = 'pointer-events-none absolute inset-0 block size-full'
    canvas.setAttribute('aria-hidden', 'true')
    const gl = canvas.getContext('webgl', { antialias: false })
    const u = gl && setup(gl)
    if (!u) return
    host.current.append(canvas)
    host.current.dataset.gl = 'true'

    const still = reducedMotion()
    const state = { time: 4, stir: 0, stirAt: -10, pan: [0, 0], target: [0, 0], ripples: [], now: 0 }
    const ripples = new Float32Array(9)
    let raf = 0
    let last = 0
    let visible = false

    const draw = () => {
      ripples.fill(-1)
      state.ripples.forEach((r, i) => ripples.set([r.x, r.y, state.now - r.at], i * 3))
      gl.uniform1f(u.time, state.time)
      gl.uniform1f(u.stir, state.stir)
      gl.uniform2fv(u.pan, state.pan)
      gl.uniform3fv(u.ripples, ripples)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const frame = (t) => {
      raf = requestAnimationFrame(frame)
      if (t - last < 29) return // ~33fps
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0.03
      last = t
      state.now += dt
      state.time += dt * 0.12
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
      ripple,
    }

    const resize = () => {
      const size = Math.round(host.current.offsetWidth * Math.min(window.devicePixelRatio, 1.5))
      canvas.width = canvas.height = size
      gl.viewport(0, 0, size, size)
      gl.uniform1f(u.px, 2 / size)
      draw()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host.current)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      run(visible)
    })
    io.observe(host.current)
    const lost = () => {
      run(false)
      canvas.hidden = true
      delete host.current?.dataset.gl
    }
    canvas.addEventListener('webglcontextlost', lost)

    return () => {
      run(false)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('webglcontextlost', lost)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
      api.current = null
    }
  }, [])

  const mounted = useRef(null)
  useEffect(() => {
    api.current?.tab(tab, mounted.current === null || mounted.current === tab)
    mounted.current = tab
  }, [tab])

  const onClick = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    api.current?.ripple(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2)
  }

  return (
    <div ref={host} onClick={onClick} className="group absolute inset-[12%] cursor-pointer rounded-full">
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff4ec_0%,#ff9e6b_22%,#fd551d_50%,#3a0f05_100%)] group-data-[gl=true]:hidden" />
    </div>
  )
}
