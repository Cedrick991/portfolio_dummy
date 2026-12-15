// The hero's 3D board: a chip in the middle, wired by PCB traces to the four
// kinds of work. Loaded with a dynamic import so Three.js never blocks first paint.
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D
} from 'three'

export interface HeroSceneOptions {
  /** Called every frame with each node's position in CSS pixels inside the container. */
  onProject: (points: { x: number; y: number; visible: boolean }[]) => void
  /** Called once, after the first frame is on screen. */
  onReady: () => void
}

export interface HeroScene {
  setActive: (index: number | null) => void
  destroy: () => void
}

const WHITE = new Color('#ffffff')

/** A soft round dot, drawn once, used for the pulses that run along the traces. */
function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,0.85)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  return new CanvasTexture(c)
}

/** A trace with a 45 degree bend, the way a PCB router would draw it. */
function tracePath(from: Vector3, to: Vector3, bendFirst: 'x' | 'z'): Vector3[] {
  const dx = to.x - from.x
  const dz = to.z - from.z
  const pts = [from.clone()]
  if (bendFirst === 'x') {
    const diag = Math.min(Math.abs(dx), Math.abs(dz))
    const straight = dx - Math.sign(dx) * diag
    pts.push(new Vector3(from.x + straight, 0, from.z))
  } else {
    const diag = Math.min(Math.abs(dx), Math.abs(dz))
    const straight = dz - Math.sign(dz) * diag
    pts.push(new Vector3(from.x, 0, from.z + straight))
  }
  pts.push(to.clone())
  return pts
}

/** Cumulative lengths, so a pulse can move at an even speed along a bent path. */
function measure(pts: Vector3[]) {
  const acc = [0]
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1]! + pts[i]!.distanceTo(pts[i - 1]!))
  return acc
}

function pointAt(pts: Vector3[], acc: number[], t: number, out: Vector3) {
  const total = acc[acc.length - 1]!
  const d = t * total
  let i = 1
  while (i < acc.length - 1 && acc[i]! < d) i++
  const a = pts[i - 1]!
  const b = pts[i]!
  const seg = acc[i]! - acc[i - 1]!
  const k = seg > 0 ? (d - acc[i - 1]!) / seg : 0
  return out.copy(a).lerp(b, k)
}

export function createHeroScene(canvas: HTMLCanvasElement, container: HTMLElement, opts: HeroSceneOptions): HeroScene {
  const small = container.clientWidth < 640
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75))
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 9.5, 9.2)
  camera.lookAt(0, -0.4, 0)

  const board = new Group()
  scene.add(board)

  const disposables: { dispose: () => void }[] = []
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x)

  const lineMat = (opacity: number) =>
    track(new LineBasicMaterial({ color: WHITE, transparent: true, opacity }))

  // Board: a faint dot grid, like the copper pour seen through solder mask.
  {
    const pts: number[] = []
    const step = small ? 0.5 : 0.4
    for (let x = -5.2; x <= 5.2001; x += step) {
      for (let z = -3.2; z <= 3.2001; z += step) pts.push(x, -0.02, z)
    }
    const g = track(new BufferGeometry())
    g.setAttribute('position', new BufferAttribute(new Float32Array(pts), 3))
    const m = track(new PointsMaterial({ color: WHITE, size: 0.025, transparent: true, opacity: 0.22, sizeAttenuation: true }))
    board.add(new Points(g, m))

    const outline = track(new EdgesGeometry(track(new BoxGeometry(10.8, 0.001, 6.8))))
    board.add(new LineSegments(outline, lineMat(0.18)))
  }

  // The chip: a package outline, its die, and a row of pins on every side.
  const chip = new Group()
  board.add(chip)
  {
    const body = track(new EdgesGeometry(track(new BoxGeometry(1.7, 0.28, 1.7))))
    const bodyLines = new LineSegments(body, lineMat(0.95))
    bodyLines.position.y = 0.14
    chip.add(bodyLines)
    const die = track(new EdgesGeometry(track(new BoxGeometry(0.8, 0.02, 0.8))))
    const dieLines = new LineSegments(die, lineMat(0.6))
    dieLines.position.y = 0.3
    chip.add(dieLines)

    const pin: number[] = []
    const n = 7
    for (let i = 0; i < n; i++) {
      const o = -0.6 + (1.2 * i) / (n - 1)
      pin.push(o, 0.02, 0.85, o, 0.02, 1.02)
      pin.push(o, 0.02, -0.85, o, 0.02, -1.02)
      pin.push(0.85, 0.02, o, 1.02, 0.02, o)
      pin.push(-0.85, 0.02, o, -1.02, 0.02, o)
    }
    const g = track(new BufferGeometry())
    g.setAttribute('position', new BufferAttribute(new Float32Array(pin), 3))
    chip.add(new LineSegments(g, lineMat(0.75)))
  }

  // Four nodes, one shape each: AI, embedded, robotics, full-stack.
  const nodePositions = [new Vector3(-3.6, 0, -2.0), new Vector3(3.6, 0, -2.0), new Vector3(-3.6, 0, 2.0), new Vector3(3.6, 0, 2.0)]
  const nodes: Group[] = []
  const nodeMats: LineBasicMaterial[] = []
  const makeNode = (i: number): Object3D => {
    const mat = lineMat(0.85)
    nodeMats.push(mat)
    if (i === 0) {
      const e = new LineSegments(track(new EdgesGeometry(track(new IcosahedronGeometry(0.42, 0)))), mat)
      e.position.y = 0.5
      return e
    }
    if (i === 1) {
      const e = new LineSegments(track(new EdgesGeometry(track(new BoxGeometry(0.7, 0.16, 0.7)))), mat)
      e.position.y = 0.08
      return e
    }
    if (i === 2) {
      const e = new LineSegments(track(new EdgesGeometry(track(new TorusGeometry(0.34, 0.09, 6, 14)))), mat)
      e.position.y = 0.44
      return e
    }
    const stack = new Group()
    for (let k = 0; k < 3; k++) {
      const l = new LineSegments(track(new EdgesGeometry(track(new BoxGeometry(0.8, 0.01, 0.55)))), mat)
      l.position.y = 0.08 + k * 0.2
      stack.add(l)
    }
    return stack
  }
  nodePositions.forEach((p, i) => {
    const g = new Group()
    g.position.copy(p)
    g.add(makeNode(i))
    // A pad under each node, where the traces land.
    const pad = new LineSegments(track(new EdgesGeometry(track(new BoxGeometry(1.1, 0.001, 1.1)))), lineMat(0.3))
    g.add(pad)
    board.add(g)
    nodes.push(g)
  })

  // Traces: two per node, leaving the chip's pins and bending once.
  interface Trace { pts: Vector3[]; acc: number[]; node: number; mat: LineBasicMaterial }
  const traces: Trace[] = []
  nodePositions.forEach((p, i) => {
    const sx = Math.sign(p.x)
    const sz = Math.sign(p.z)
    for (let k = 0; k < 2; k++) {
      const off = k === 0 ? 0.2 : 0.5
      const from = new Vector3(sx * 1.02, 0, sz * off)
      const to = new Vector3(p.x - sx * 0.55, 0, p.z + (k === 0 ? -0.18 : 0.18) * sz)
      const pts = tracePath(from, to, 'x')
      const g = track(new BufferGeometry().setFromPoints(pts))
      const mat = lineMat(0.38)
      board.add(new Line(g, mat))
      traces.push({ pts, acc: measure(pts), node: i, mat })
    }
  })

  // A few dead-end traces toward the edge of the board, so it reads as a real layout.
  {
    const extra: [number, number, number, number][] = [
      [0.4, 1.02, 0.4, 3.0],
      [-0.4, 1.02, -0.4, 3.0],
      [0.4, -1.02, 0.4, -3.0],
      [-0.2, -1.02, -1.1, -3.0]
    ]
    for (const [x0, z0, x1, z1] of extra) {
      const pts = tracePath(new Vector3(x0, 0, z0), new Vector3(x1, 0, z1), 'z')
      board.add(new Line(track(new BufferGeometry().setFromPoints(pts)), lineMat(0.16)))
    }
  }

  // Pulses: data moving from the chip out to each node.
  const perTrace = small ? 2 : 3
  const pulseCount = traces.length * perTrace
  const pulsePos = new Float32Array(pulseCount * 3)
  const pulseGeo = track(new BufferGeometry())
  pulseGeo.setAttribute('position', new BufferAttribute(pulsePos, 3))
  const tex = track(dotTexture())
  const pulseMat = track(
    new PointsMaterial({ map: tex, size: 0.22, transparent: true, depthWrite: false, blending: AdditiveBlending, color: WHITE })
  )
  board.add(new Points(pulseGeo, pulseMat))
  const phases = Array.from({ length: pulseCount }, (_, i) => (i % perTrace) / perTrace + Math.random() * 0.08)
  const speeds = Array.from({ length: pulseCount }, () => 0.16 + Math.random() * 0.08)

  // Sizing and pointer parallax.
  let width = 0
  let height = 0
  const resize = () => {
    width = container.clientWidth
    height = container.clientHeight
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // Pull back on narrow screens so all four nodes stay in view.
    const fit = camera.aspect < 1.1 ? 1.1 / camera.aspect : 1
    camera.position.set(0, 9.5 * fit, 9.2 * fit)
    camera.lookAt(0, -0.4, 0)
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  resize()

  let targetX = 0
  let targetY = 0
  const onPointer = (e: PointerEvent) => {
    const r = container.getBoundingClientRect()
    targetX = ((e.clientX - r.left) / r.width - 0.5) * 2
    targetY = ((e.clientY - r.top) / r.height - 0.5) * 2
  }
  const onLeave = () => {
    targetX = 0
    targetY = 0
  }
  container.addEventListener('pointermove', onPointer, { passive: true })
  container.addEventListener('pointerleave', onLeave)

  let active: number | null = null
  const setActive = (i: number | null) => {
    active = i
  }

  // Only draw while the hero is on screen and the tab is visible.
  let inView = true
  let raf = 0
  let last = performance.now()
  let ready = false
  const io = new IntersectionObserver(([e]) => {
    inView = !!e?.isIntersecting
    if (inView) start()
  })
  io.observe(container)
  const onVisibility = () => {
    if (!document.hidden) start()
  }
  document.addEventListener('visibilitychange', onVisibility)

  const tmp = new Vector3()
  const proj = nodePositions.map(() => ({ x: 0, y: 0, visible: true }))
  let rx = 0
  let ry = 0

  const frame = (now: number) => {
    raf = 0
    if (!inView || document.hidden) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const t = now / 1000

    rx += (targetY * 0.08 - rx) * 0.06
    ry += (targetX * 0.16 + Math.sin(t * 0.25) * 0.05 - ry) * 0.06
    board.rotation.x = rx
    board.rotation.y = ry

    chip.position.y = Math.sin(t * 1.2) * 0.03

    nodes.forEach((g, i) => {
      const shape = g.children[0]!
      shape.rotation.y += dt * (i === 0 ? 0.6 : 0.25)
      const on = active === i
      const s = on ? 1.25 : 1
      shape.scale.lerp(tmp.set(s, s, s), 0.15)
      nodeMats[i]!.opacity += ((on ? 1 : active === null ? 0.85 : 0.45) - nodeMats[i]!.opacity) * 0.15
    })
    for (const tr of traces) {
      const want = active === null ? 0.38 : active === tr.node ? 0.95 : 0.14
      tr.mat.opacity += (want - tr.mat.opacity) * 0.15
    }

    for (let p = 0; p < pulseCount; p++) {
      const tr = traces[Math.floor(p / perTrace)]!
      const boost = active !== null && tr.node === active ? 1.8 : 1
      phases[p] = (phases[p]! + dt * speeds[p]! * boost) % 1
      pointAt(tr.pts, tr.acc, phases[p]!, tmp)
      pulsePos[p * 3] = tmp.x
      pulsePos[p * 3 + 1] = 0.03
      pulsePos[p * 3 + 2] = tmp.z
    }
    pulseGeo.attributes.position!.needsUpdate = true

    renderer.render(scene, camera)

    board.updateMatrixWorld()
    nodes.forEach((g, i) => {
      tmp.set(0, 0.9, 0)
      g.localToWorld(tmp)
      tmp.project(camera)
      proj[i]!.x = (tmp.x * 0.5 + 0.5) * width
      proj[i]!.y = (-tmp.y * 0.5 + 0.5) * height
      proj[i]!.visible = tmp.z < 1
    })
    opts.onProject(proj)

    if (!ready) {
      ready = true
      opts.onReady()
    }
    start()
  }

  function start() {
    if (raf || !inView || document.hidden) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  start()

  return {
    setActive,
    destroy() {
      if (raf) cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      container.removeEventListener('pointermove', onPointer)
      container.removeEventListener('pointerleave', onLeave)
      for (const d of disposables) d.dispose()
      scene.traverse((o) => {
        const m = (o as unknown as { material?: Material }).material
        m?.dispose()
      })
      renderer.dispose()
    }
  }
}
