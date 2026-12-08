// Infinite grid of component cards seen through a lens: pass 1 draws the grid, pass 2 frosts and fades it.
import * as THREE from 'three'
import { gsap } from '../../lib/gsap'

const BG = '#141314'
const CELL = { w: 640, h: 444, x: 51, y: 53, mw: 538, mh: 338 } // atlas pixels
const RATIO = CELL.w / CELL.h
const ATLAS_COLS = 4
const STRIDE = 3 // item = (col + 3 * row) mod count
const LENS = [0.12, 0.07, 0.035, 0.03]
const NONE = { x: 1e6, y: 1e6, t: 0, on: false, item: -1 }

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

const gridShader = /* glsl */ `
  uniform sampler2D uAtlas, uVideo;
  uniform float uHasAtlas, uVideoOn, uCount;
  uniform vec2 uRes, uCell, uPan, uSlots;
  uniform vec4 uLens, uMedia, uHoverA, uHoverB;
  uniform vec3 uBg;
  varying vec2 vUv;

  float hoverAt(vec2 ci, vec4 h) {
    vec2 d = abs(ci - h.xy);
    return d.x < 0.5 && d.y < 0.5 ? h.z : 0.0;
  }

  void main() {
    // screen units: 2 tall, centred
    vec2 s = (vUv - 0.5) * 2.0 * vec2(uRes.x / uRes.y, 1.0);
    vec2 s2 = s * s;
    vec2 bent = s * (1.0 + uLens.zw * s2) / (1.0 + uLens.yx * s2.yx);
    vec2 cell = bent / uCell - uPan;
    vec2 ci = floor(cell);
    vec2 lc = cell - ci;
    float ha = hoverAt(ci, uHoverA);
    float h = max(ha, hoverAt(ci, uHoverB));

    vec2 m = (lc - uMedia.xy) / (uMedia.zw - uMedia.xy);
    float inMedia = step(0.0, m.x) * step(m.x, 1.0) * step(0.0, m.y) * step(m.y, 1.0);
    vec2 mz = 0.5 + (m - 0.5) / (1.0 + 0.04 * h);

    vec3 c = uBg;
    if (uHasAtlas > 0.5) {
      float idx = mod(ci.x + ${STRIDE}.0 * ci.y, uCount);
      vec2 slot = vec2(mod(idx, uSlots.x), floor(idx / uSlots.x));
      vec2 lu = clamp(inMedia > 0.5 ? uMedia.xy + mz * (uMedia.zw - uMedia.xy) : lc, 0.002, 0.998);
      c = texture2D(uAtlas, vec2((slot.x + lu.x) / uSlots.x, 1.0 - (slot.y + 1.0 - lu.y) / uSlots.y)).rgb;
    }
    if (ha > 0.0 && uVideoOn > 0.5 && inMedia > 0.5) c = texture2D(uVideo, mz).rgb;

    c += (1.0 - inMedia) * h * (0.08 + 0.1 * (1.0 - lc.y));

    vec2 fw = max(fwidth(cell), vec2(1e-5));
    vec2 edge = min(lc, 1.0 - lc) / fw;
    c = mix(c, vec3(1.0), 0.07 * (1.0 - smoothstep(0.0, 1.0, min(edge.x, edge.y))));
    gl_FragColor = vec4(c, 1.0);
  }
`

const postShader = /* glsl */ `
  uniform sampler2D tScene;
  uniform vec2 uRes;
  uniform float uCopyEnd, uFade;
  uniform vec3 uBg;
  varying vec2 vUv;

  // 32-tap golden-angle disc, weighted to the centre
  vec3 frost(vec2 uv, float radius) {
    vec3 acc = texture2D(tScene, uv).rgb;
    float sum = 1.0;
    for (int i = 1; i < 32; i++) {
      float rr = sqrt(float(i) / 31.0);
      float a = float(i) * 2.39996;
      float w = 1.0 - 0.6 * rr;
      acc += texture2D(tScene, uv + vec2(cos(a), sin(a)) * rr * radius / uRes).rgb * w;
      sum += w;
    }
    return acc / sum;
  }

  void main() {
    vec3 col = texture2D(tScene, vUv).rgb;
    float y = 1.0 - vUv.y; // from the top
    float t = clamp((y - uCopyEnd + 0.12) / 0.3, 0.0, 1.0);
    float r = 1.0 - smoothstep(0.0, 1.0, pow(t, 1.5));
    if (r > 0.001) {
      vec3 soft = frost(vUv, 14.0 * r);
      soft = mix(soft, soft * 0.92 + 0.04, 0.5 * r);
      col = mix(col, soft, smoothstep(0.0, 0.1, r));
    }
    // page colour rising: clear at y .80, solid at y .10
    float g = clamp((0.8 - y) / 0.7, 0.0, 1.0);
    col = mix(col, uBg, 1.0 - (1.0 - g) * (1.0 - g));
    col = mix(col, uBg, 0.55 * smoothstep(0.6, 1.4, length((vUv - 0.5) * 2.0)));
    gl_FragColor = vec4(mix(uBg, col, uFade), 1.0);
  }
`

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })

/**
 * Mounts a canvas into `root`. copy = the text block over the wall (sets where the frost ends).
 * Returns null without WebGL, else { startIntro, destroy }.
 */
export function createWall(root, { items, copy, still, onOpen }) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: 'low-power' })
  } catch {
    return null
  }
  const canvas = renderer.domElement
  canvas.style.cssText = 'display:block;width:100%;height:100%'
  canvas.setAttribute('aria-hidden', 'true')
  root.appendChild(canvas)

  const bg = new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(BG.slice(i, i + 2), 16) / 255))
  const target = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false })
  const quad = new THREE.PlaneGeometry(2, 2)
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const pass = (fragmentShader, uniforms) => {
    const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader, uniforms, depthTest: false, depthWrite: false })
    const scene = new THREE.Scene()
    const mesh = new THREE.Mesh(quad, material)
    mesh.frustumCulled = false
    scene.add(mesh)
    return { scene, material, u: material.uniforms }
  }
  const rows = Math.ceil(items.length / ATLAS_COLS)
  const grid = pass(gridShader, {
    uAtlas: { value: null },
    uVideo: { value: null },
    uHasAtlas: { value: 0 },
    uVideoOn: { value: 0 },
    uCount: { value: items.length },
    uRes: { value: new THREE.Vector2(1, 1) },
    uCell: { value: new THREE.Vector2(1, 1) },
    uPan: { value: new THREE.Vector2() },
    uSlots: { value: new THREE.Vector2(ATLAS_COLS, rows) },
    uLens: { value: new THREE.Vector4() },
    uMedia: { value: new THREE.Vector4(CELL.x / CELL.w, CELL.y / CELL.h, (CELL.x + CELL.mw) / CELL.w, (CELL.y + CELL.mh) / CELL.h) },
    uHoverA: { value: new THREE.Vector4() },
    uHoverB: { value: new THREE.Vector4() },
    uBg: { value: bg },
  })
  const post = pass(postShader, {
    tScene: { value: target.texture },
    uRes: { value: new THREE.Vector2(1, 1) },
    uCopyEnd: { value: 0.45 },
    uFade: { value: 0 },
    uBg: { value: bg },
  })

  const s = {
    pan: { x: -0.5, y: -0.5 },
    vel: { x: 0, y: 0 },
    lean: { x: 0, y: 0 },
    leanTo: { x: 0, y: 0 },
    bend: 1,
    w: 1,
    h: 1,
    cellPx: 300,
    top: 0,
    copyEnd: 0.45,
    scrollP: 0,
    scrollY: window.scrollY,
    pointer: null, // { u, v } of a resting mouse, v from the bottom
    drag: null,
    down: null,
    introT: null,
    intro: !still,
    // what is on screen right now (used for picking)
    lens: [...LENS],
    cell: { x: 1, y: 1 },
    shown: { x: -0.5, y: -0.5 },
    hoverA: NONE,
    hoverB: NONE,
    playing: -1,
  }
  const videos = []
  let atlas = null
  let alive = true
  let visible = false
  let raf = 0
  let last = 0

  const cellAt = (u, v) => {
    const x = (u - 0.5) * 2 * (s.w / s.h)
    const y = (v - 0.5) * 2
    const l = s.lens
    const bx = (x * (1 + l[2] * x * x)) / (1 + l[1] * y * y)
    const by = (y * (1 + l[3] * y * y)) / (1 + l[0] * x * x)
    return { x: Math.floor(bx / s.cell.x - s.shown.x), y: Math.floor(by / s.cell.y - s.shown.y) }
  }
  const itemAt = (c) => (((c.x + STRIDE * c.y) % items.length) + items.length) % items.length
  // frost strength at height v: no hover or click through the copy
  const frosted = (v) => {
    const t = clamp01((1 - v - s.copyEnd + 0.12) / 0.3) ** 1.5
    return 1 - t * t * (3 - 2 * t) >= 0.3
  }

  const videoFor = (i) => {
    if (videos[i]) return videos[i]
    const el = document.createElement('video')
    Object.assign(el, { muted: true, loop: true, playsInline: true, preload: 'auto', src: items[i].video })
    const entry = (videos[i] = { el, tex: new THREE.VideoTexture(el) })
    return entry
  }

  const setHover = (cell) => {
    const a = s.hoverA
    if (cell ? !a.on || cell.x !== a.x || cell.y !== a.y : a.on) {
      s.hoverB = a
      s.hoverA = cell ? { ...cell, t: 0, on: true, item: itemAt(cell) } : NONE
      root.style.cursor = cell && !matchMedia('(hover: none)').matches ? 'pointer' : ''
    }
  }

  const play = (i) => {
    if (i === s.playing) return
    videos[s.playing]?.el.pause()
    s.playing = i
    if (i < 0) return
    const { el } = videoFor(i)
    el.currentTime = 0
    el.play().catch(() => {})
  }

  const render = (dt) => {
    const frames = dt * 60
    if (!still) {
      s.pan.x += 0.05 * dt
      if (!s.drag) {
        s.pan.x += s.vel.x * frames
        s.pan.y += s.vel.y * frames
        s.vel.x *= 0.94 ** frames
        s.vel.y *= 0.94 ** frames
      }
    }
    const speed = Math.hypot(s.vel.x, s.vel.y)
    s.bend += (1 + Math.min(0.6, 6 * speed) - s.bend) * (1 - 0.9 ** frames)
    const k = 1 - 0.95 ** frames
    s.lean.x += (s.leanTo.x - s.lean.x) * k
    s.lean.y += (s.leanTo.y - s.lean.y) * k

    let scale = 1
    let extra = 0
    let lift = 0
    let fade = 1
    if (s.intro) {
      if (s.introT == null) fade = 0
      else {
        s.introT += dt
        const expo = gsap.parseEase('expo.out')
        const e = expo(Math.min(1, s.introT / 1.6))
        scale = 0.7 + 0.3 * e
        extra = 1.6 * (1 - e)
        lift = -0.6 * (1 - e)
        fade = expo(Math.min(1, s.introT / 0.6))
        if (s.introT >= 1.6) s.intro = false
      }
    }
    const flat = still ? 1 : 1 - s.scrollP
    fade *= 1 - 0.5 * Math.min(1, s.scrollP / 0.35)
    s.lens = LENS.map((v) => v * (s.bend + extra) * flat)
    s.cell.x = (s.cellPx * scale) / (s.h / 2)
    s.cell.y = s.cell.x / RATIO
    s.shown.x = s.pan.x + s.lean.x
    s.shown.y = s.pan.y + s.lean.y + lift

    if (!still) {
      let cell = null
      if (!s.drag && !s.intro) {
        if (matchMedia('(hover: none)').matches) {
          if (speed < 0.004) cell = cellAt(0.5, (1 - s.copyEnd - 0.18) / 2)
        } else if (s.pointer && !frosted(s.pointer.v)) cell = cellAt(s.pointer.u, s.pointer.v)
      }
      setHover(cell)
      const h = 1 - 0.82 ** frames
      s.hoverA = { ...s.hoverA, t: s.hoverA.t + ((s.hoverA.on ? 1 : 0) - s.hoverA.t) * h }
      s.hoverB = { ...s.hoverB, t: s.hoverB.t * (1 - h) }
      play(s.hoverA.on ? s.hoverA.item : -1)
    }

    const video = videos[s.playing]
    const ready = video && video.el.readyState >= 2
    grid.u.uVideoOn.value = ready ? 1 : 0
    if (ready) grid.u.uVideo.value = video.tex
    grid.u.uLens.value.fromArray(s.lens)
    grid.u.uCell.value.set(s.cell.x, s.cell.y)
    grid.u.uPan.value.set(s.shown.x, s.shown.y)
    grid.u.uHoverA.value.set(s.hoverA.x, s.hoverA.y, s.hoverA.t, 0)
    grid.u.uHoverB.value.set(s.hoverB.x, s.hoverB.y, s.hoverB.t, 0)
    post.u.uCopyEnd.value = s.copyEnd
    post.u.uFade.value = fade
    renderer.setRenderTarget(target)
    renderer.render(grid.scene, camera)
    renderer.setRenderTarget(null)
    renderer.render(post.scene, camera)
    // handy for tests: which card is hovered
    root.dataset.hover = s.hoverA.on ? items[s.hoverA.item].slug : ''
  }

  const tick = (now) => {
    render(Math.min(0.1, Math.max(0, now - last) / 1000))
    last = now
    raf = requestAnimationFrame(tick)
  }
  const run = (on) => {
    cancelAnimationFrame(raf)
    raf = 0
    if (still) return render(0)
    if (on) {
      last = performance.now()
      raf = requestAnimationFrame(tick)
    } else play(-1)
  }

  const measure = () => {
    const w = root.clientWidth || 1
    const h = root.clientHeight || 1
    const dpr = Math.min(1.5, Math.max(1, window.devicePixelRatio))
    s.w = w
    s.h = h
    s.top = root.getBoundingClientRect().top + window.scrollY
    s.cellPx = w * (w / h < 1 ? 0.62 : w / h < 1.3 ? 0.36 : 0.26)
    // offsetTop ignores the intro transform: the frost sits where the copy will rest
    s.copyEnd = Math.min(0.8, (copy.offsetTop + copy.offsetHeight) / h)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    for (const u of [grid.u.uRes, post.u.uRes]) u.value.set(Math.round(w * dpr), Math.round(h * dpr))
    target.setSize(Math.round(w * dpr), Math.round(h * dpr))
    if (!raf) render(0)
  }

  // atlas: one canvas holding every card with its title
  Promise.all([document.fonts.load("500 19px 'Instrument Sans'"), ...items.map((i) => loadImage(i.cover))]).then(([, ...images]) => {
    if (!alive) return
    const c = document.createElement('canvas')
    c.width = CELL.w * ATLAS_COLS
    c.height = CELL.h * rows
    const ctx = c.getContext('2d')
    ctx.fillStyle = BG
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.font = "500 19px 'Instrument Sans', sans-serif"
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#eeeeee'
    items.forEach((item, i) => {
      const x = (i % ATLAS_COLS) * CELL.w
      const y = Math.floor(i / ATLAS_COLS) * CELL.h
      const img = images[i]
      if (img) {
        const k = Math.max(CELL.mw / img.width, CELL.mh / img.height)
        const sw = CELL.mw / k
        const sh = CELL.mh / k
        ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x + CELL.x, y + CELL.y, CELL.mw, CELL.mh)
      }
      ctx.fillText(item.title, x + CELL.x, y + CELL.h - CELL.y / 2)
    })
    atlas = new THREE.CanvasTexture(c)
    atlas.generateMipmaps = false
    atlas.minFilter = THREE.LinearFilter
    grid.u.uAtlas.value = atlas
    grid.u.uHasAtlas.value = 1
    if (!raf) render(0)
  })

  const uvOf = (e) => ({ u: (e.clientX - root.getBoundingClientRect().left) / s.w, v: 1 - (e.clientY - root.getBoundingClientRect().top) / s.h })
  const onDown = (e) => {
    if (e.button !== 0) return
    s.down = { x: e.clientX, y: e.clientY, moved: 0 }
    if (still) return
    s.drag = { x: e.clientX, y: e.clientY, t: performance.now(), touch: e.pointerType === 'touch' }
    s.vel.x = s.vel.y = 0
    root.dataset.dragging = ''
  }
  const onMove = (e) => {
    if (s.down) s.down.moved = Math.max(s.down.moved, Math.hypot(e.clientX - s.down.x, e.clientY - s.down.y))
    const d = s.drag
    if (!d) {
      if (e.pointerType === 'mouse' && root.contains(e.target)) {
        s.pointer = uvOf(e)
        s.leanTo.x = -0.06 * (2 * s.pointer.u - 1)
        s.leanTo.y = -0.06 * (2 * s.pointer.v - 1)
      }
      return
    }
    const now = performance.now()
    const dx = (e.clientX - d.x) / s.cellPx
    const dy = d.touch ? 0 : -(e.clientY - d.y) / (s.cellPx / RATIO)
    s.pan.x += dx
    s.pan.y += dy
    const perFrame = 1000 / 60 / Math.max(1, now - d.t)
    s.vel.x = dx * perFrame
    s.vel.y = dy * perFrame
    Object.assign(d, { x: e.clientX, y: e.clientY, t: now })
  }
  const onUp = () => {
    s.drag = null
    delete root.dataset.dragging
  }
  const onLeave = () => {
    s.pointer = null
    s.leanTo.x = s.leanTo.y = 0
  }
  const onClick = (e) => {
    if (s.down && s.down.moved >= 6) return
    const p = uvOf(e)
    if (!frosted(p.v)) onOpen(items[itemAt(cellAt(p.u, p.v))])
  }
  const onScroll = () => {
    const y = window.scrollY
    if (!still) {
      s.pan.y -= (0.4 * (y - s.scrollY)) / (s.cellPx / RATIO)
      s.scrollP = clamp01((y - s.top) / s.h)
    }
    s.scrollY = y
  }
  const onLost = (e) => e.preventDefault()

  canvas.addEventListener('webglcontextlost', onLost)
  root.addEventListener('pointerdown', onDown)
  root.addEventListener('pointerleave', onLeave)
  root.addEventListener('click', onClick)
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
  window.addEventListener('scroll', onScroll, { passive: true })

  measure()
  onScroll()
  const ro = new ResizeObserver(measure)
  ro.observe(root)
  ro.observe(copy)
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting === visible) return
      visible = e.isIntersecting
      run(visible)
    },
    { rootMargin: '200px 0px' },
  )
  io.observe(root)

  return {
    startIntro() {
      s.introT = 0
    },
    destroy() {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('click', onClick)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('scroll', onScroll)
      canvas.removeEventListener('webglcontextlost', onLost)
      videos.forEach(({ el, tex }) => {
        el.pause()
        el.removeAttribute('src')
        el.load()
        tex.dispose()
      })
      atlas?.dispose()
      target.dispose()
      quad.dispose()
      grid.material.dispose()
      post.material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
