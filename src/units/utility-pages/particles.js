// "404" made of points: a drifting wave, pushed around by the pointer (spring back), drag to turn.
const COUNT = 40000

/** random points inside the glyphs, in world units */
function sample(count) {
  const w = 1000
  const h = 625
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.font = `700 400px ${getComputedStyle(document.body).fontFamily}`
  ctx.textAlign = 'center'
  const m = ctx.measureText('404')
  ctx.setTransform(690 / m.width, 0, 0, 290 / m.actualBoundingBoxAscent, w / 2, h / 2 + 175)
  ctx.fillText('404', 0, 0)
  const data = ctx.getImageData(0, 0, w, h).data
  const inside = []
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) inside.push((i - 3) / 4)
  const unit = 2.98 / h // visible height at z=0 for fov 50, distance 3.2
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const p = inside[(Math.random() * inside.length) | 0]
    const stray = Math.random() < 0.07 ? 0.4 : 0.045
    out[i * 3] = ((p % w) + Math.random() - w / 2) * unit + (Math.random() - 0.5) * stray
    out[i * 3 + 1] = (h / 2 - ((p / w) | 0) - Math.random()) * unit + (Math.random() - 0.5) * stray
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.3
  }
  return out
}

/** mounts into host; returns { setRunning, destroy } */
export function createParticles(THREE, host, { still }) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  const canvas = renderer.domElement
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none'
  host.appendChild(canvas)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(50, 1.6, 0.1, 20)
  camera.position.z = 3.2

  const base = sample(COUNT)
  const position = new Float32Array(base)
  const offset = new Float32Array(COUNT * 3)
  const velocity = new Float32Array(COUNT * 3)
  const color = new Float32Array(COUNT * 3)
  const from = new THREE.Color('#888888')
  const to = new THREE.Color('#fafafa')
  const mixed = new THREE.Color()
  for (let i = 0; i < COUNT; i++) mixed.lerpColors(from, to, Math.random()).toArray(color, i * 3)

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3).setUsage(THREE.DynamicDrawUsage))
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3))
  const material = new THREE.PointsMaterial({ size: 1.1 * renderer.getPixelRatio(), sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.75 })
  const points = new THREE.Points(geometry, material)
  scene.add(points)

  const pointer = { x: 99, y: 99, dx: 0, dy: 0, drag: null, turn: 0 }
  const toWorld = (e) => {
    const r = canvas.getBoundingClientRect()
    return [((e.clientX - r.left) / r.width - 0.5) * 2.98 * (r.width / r.height), (0.5 - (e.clientY - r.top) / r.height) * 2.98]
  }
  const onMove = (e) => {
    const [x, y] = toWorld(e)
    if (pointer.x !== 99) {
      pointer.dx = x - pointer.x
      pointer.dy = y - pointer.y
    }
    pointer.x = x
    pointer.y = y
    if (pointer.drag != null) {
      pointer.turn += (e.clientX - pointer.drag) * 0.005
      pointer.drag = e.clientX
    }
  }
  const onLeave = () => Object.assign(pointer, { x: 99, y: 99, dx: 0, dy: 0 })
  const onDown = (e) => {
    pointer.drag = e.clientX
    canvas.setPointerCapture(e.pointerId)
  }
  const onUp = () => (pointer.drag = null)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)

  let time = 0
  let last = 0
  let frame = 0
  const draw = (now) => {
    const dt = Math.min((now - last) / 1000 || 0.016, 0.033)
    last = now
    time += dt * 0.6
    const damp = Math.pow(0.962, dt * 60)
    for (let i = 0; i < COUNT * 3; i += 3) {
      const x = base[i]
      const y = base[i + 1]
      const px = position[i] - pointer.x
      const py = position[i + 1] - pointer.y
      const d2 = px * px + py * py
      if (d2 < 0.09) {
        const f = 1 - d2 / 0.09
        velocity[i] += (px * 6 * dt + pointer.dx * 4) * f
        velocity[i + 1] += (py * 6 * dt + pointer.dy * 4) * f
        velocity[i + 2] += (Math.random() - 0.5) * f * 0.4
      }
      for (let k = i; k < i + 3; k++) {
        velocity[k] = (velocity[k] - offset[k] * 9 * dt) * damp
        offset[k] += velocity[k] * dt
      }
      position[i] = x + Math.sin(y * 3.1 + time * 1.7) * 0.14 + offset[i]
      position[i + 1] = y + Math.sin(x * 2.3 + time * 1.3) * 0.11 + offset[i + 1]
      position[i + 2] = base[i + 2] + Math.sin(x * 2.6 + y * 1.8 + time * 2) * 0.45 + offset[i + 2]
    }
    pointer.dx = pointer.dy = 0
    points.rotation.y += (pointer.turn - points.rotation.y) * 0.1
    geometry.attributes.position.needsUpdate = true
    renderer.render(scene, camera)
  }
  const loop = (now) => {
    draw(now)
    frame = requestAnimationFrame(loop)
  }

  const resize = new ResizeObserver(() => {
    renderer.setSize(host.clientWidth, host.clientHeight, false)
    camera.aspect = host.clientWidth / host.clientHeight || 1.6
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
  })
  resize.observe(host)
  draw(0)

  return {
    setRunning(run) {
      cancelAnimationFrame(frame)
      last = 0
      if (run && !still) frame = requestAnimationFrame(loop)
    },
    destroy() {
      cancelAnimationFrame(frame)
      resize.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
