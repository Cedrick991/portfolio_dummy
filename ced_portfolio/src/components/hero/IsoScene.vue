<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// An isometric pixel-art room drawn on a small canvas and scaled up with
// crisp pixels. Every object is something I actually built: the rescue drone,
// the line-follower on its track, the desk where my AI agents work, and the
// server that ran CedLMS. Hover or tap an object to jump to it.
const W = 184
const H = 126
const canvas = ref<HTMLCanvasElement | null>(null)
const hoverLabel = ref('')

interface Spot { id: string; label: string; href: string; x0: number; y0: number; x1: number; y1: number }
const spots: Spot[] = []

// Warm Paper office colors: wood floor, navy walls, cream mat. Every drawn pixel snaps to
// the nearest one, which keeps edges hard like hand-placed pixel art.
const PALETTE = [
  '#cfe0f0', '#ffffff', '#e6eef6', '#2f3350', '#3a3f63', '#1f2235', '#9ec3e6', '#f3dfb5', '#8d6041',
  '#3d7a57', '#1f1a17', '#a3653c', '#6e4a31', '#c9864f', '#b8733f', '#5a3a24', '#e0af68', '#b7791f',
  '#3a2a1e', '#1f2433', '#7aa2f7', '#9ece6a', '#bb9af7', '#7dcfff', '#efe7d6', '#d9cfbd', '#b8ab95',
  '#fbf9f4', '#2c5d8f', '#1f4670', '#16324f', '#2b3242', '#232838', '#1a1e29', '#2d4f3a', '#c0453a',
  '#8f2f27', '#ff9e64', '#3f3832', '#f7768e'
].map((h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)] as const)

const cache = new Map<number, readonly [number, number, number]>()
const nearest = (r: number, g: number, b: number) => {
  const key = (r << 16) | (g << 8) | b
  const hit = cache.get(key)
  if (hit) return hit
  let best = PALETTE[0]!
  let bd = Infinity
  for (const c of PALETTE) {
    const d = (c[0] - r) ** 2 + (c[1] - g) ** 2 + (c[2] - b) ** 2
    if (d < bd) { bd = d; best = c }
  }
  cache.set(key, best)
  return best
}

// Isometric projection: tiles are 16 x 8 pixels, z is in pixels.
const OX = W / 2
const OY = 40
const iso = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 8, OY + (x + y) * 4 - z]

let off: HTMLCanvasElement | null = null
let o: CanvasRenderingContext2D | null = null
let ctx: CanvasRenderingContext2D | null = null

const poly = (pts: [number, number][], fill: string) => {
  if (!o) return
  o.fillStyle = fill
  o.beginPath()
  pts.forEach(([x, y], i) => (i ? o!.lineTo(x, y) : o!.moveTo(x, y)))
  o.closePath()
  o.fill()
}
const px = (x: number, y: number, c: string, w = 1, h = 1) => {
  if (!o) return
  o.fillStyle = c
  o.fillRect(Math.round(x), Math.round(y), w, h)
}
const line = (a: [number, number], b: [number, number], c: string, w = 1) => {
  if (!o) return
  o.strokeStyle = c
  o.lineWidth = w
  o.beginPath()
  o.moveTo(a[0], a[1])
  o.lineTo(b[0], b[1])
  o.stroke()
}

// A box from (x, y, z) with size (w, d, h). Returns its screen bounds.
const box = (x: number, y: number, z: number, w: number, d: number, h: number, top: string, left: string, right: string) => {
  const t = [iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)]
  poly([iso(x, y + d, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x, y + d, z)], left)
  poly([iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x + w, y, z)], right)
  poly(t as [number, number][], top)
  const xs = [iso(x, y + d, z)[0], iso(x + w, y, z)[0]]
  return { x0: xs[0]!, x1: xs[1]!, y0: iso(x, y, z + h)[1], y1: iso(x + w, y + d, z)[1] }
}

const stars = Array.from({ length: 34 }, (_, i) => ({ x: (i * 73) % W, y: (i * 37) % 40, p: i % 5 }))
const winStars = Array.from({ length: 7 }, (_, i) => ({ y: 4.2 + ((i * 0.37) % 2.1), z: 17 + ((i * 5.3) % 13), p: i % 3 }))

// The track the robot follows: a loop on the mat, in tile units.
const track: [number, number][] = [[4.7, 3.9], [8.2, 3.9], [8.2, 8.2], [4.7, 8.2]]
const trackLen = track.reduce((s, p, i) => {
  const q = track[(i + 1) % track.length]!
  return s + Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1])
}, 0)
const along = (d: number): [number, number] => {
  let rest = ((d % trackLen) + trackLen) % trackLen
  for (let i = 0; i < track.length; i++) {
    const a = track[i]!
    const b = track[(i + 1) % track.length]!
    const seg = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1])
    if (rest <= seg) {
      const f = rest / seg
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
    }
    rest -= seg
  }
  return track[0]!
}

const draw = (frame: number) => {
  if (!o || !ctx) return
  spots.length = 0
  o.fillStyle = '#cfe0f0'
  o.fillRect(0, 0, W, H)

  // Night sky dots that twinkle.
  for (const s of stars) if ((frame + s.p) % 9 !== 0) px(s.x, s.y, s.p % 2 ? '#ffffff' : '#e6eef6')

  // Back walls.
  poly([iso(0, 0, 0), iso(0, 9, 0), iso(0, 9, 38), iso(0, 0, 38)], '#2f3350')
  poly([iso(0, 0, 0), iso(9, 0, 0), iso(9, 0, 38), iso(0, 0, 38)], '#3a3f63')
  line(iso(0, 0, 0), iso(0, 0, 38), '#1f2235')
  line(iso(0, 0, 38), iso(9, 0, 38), '#1f2235')
  line(iso(0, 0, 38), iso(0, 9, 38), '#1f2235')

  // A window on the left wall with the night outside.
  poly([iso(0, 3.9, 15), iso(0, 6.6, 15), iso(0, 6.6, 31), iso(0, 3.9, 31)], '#9ec3e6')
  for (const s of winStars) if ((frame + s.p) % 7 !== 0) { const [sx, sy] = iso(0, s.y, s.z); px(sx, sy, '#ffffff') }
  { const [mx, my] = iso(0, 6.0, 27); px(mx - 1, my - 1, '#f3dfb5', 3, 3) }
  line(iso(0, 5.25, 15), iso(0, 5.25, 31), '#8d6041')
  line(iso(0, 3.9, 23), iso(0, 6.6, 23), '#8d6041')

  // A circuit board poster on the right wall: the PCB studio.
  poly([iso(3.9, 0, 15), iso(5.6, 0, 15), iso(5.6, 0, 31), iso(3.9, 0, 31)], '#3d7a57')
  line(iso(4.1, 0, 27), iso(5.3, 0, 27), '#f3dfb5')
  line(iso(4.1, 0, 21), iso(4.8, 0, 21), '#f3dfb5')
  line(iso(4.8, 0, 21), iso(4.8, 0, 27), '#f3dfb5')
  { const [cx, cy] = iso(5.05, 0, 21); px(cx - 1, cy - 1, '#1f1a17', 4, 3) }

  // Floor slab and checker tiles.
  box(0, 0, -6, 9, 9, 6, '#a3653c', '#8d6041', '#6e4a31')
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    poly([iso(i, j), iso(i + 1, j), iso(i + 1, j + 1), iso(i, j + 1)], (i + j) % 2 ? '#c9864f' : '#b8733f')
  }
  line(iso(0, 9, 0), iso(9, 9, 0), '#6e4a31')
  line(iso(9, 0, 0), iso(9, 9, 0), '#6e4a31')

  // Shelf with the champion trophy.
  box(0, 1.2, 20, 0.7, 1.6, 2, '#8d6041', '#6e4a31', '#5a3a24')
  const tb = box(0.15, 1.75, 22, 0.4, 0.4, 3, '#e0af68', '#b7791f', '#e0af68')
  box(0.05, 1.65, 25, 0.6, 0.6, 3, '#e0af68', '#b7791f', '#e0af68')
  if (frame % 14 < 2) { const [gx, gy] = iso(0.4, 1.9, 29); px(gx, gy - 1, '#ffffff') }
  spots.push({ id: 'trophy', label: 'Line-follower champion', href: '#awards', x0: tb.x0 - 4, x1: tb.x1 + 4, y0: tb.y0 - 8, y1: tb.y1 })

  // Desk, monitor and keyboard: where the agents work.
  const desk = box(1, 0.25, 0, 3.2, 1.5, 12, '#8d6041', '#6e4a31', '#5a3a24')
  box(1.15, 1.5, 0, 0.2, 0.2, 12, '#6e4a31', '#5a3a24', '#3a2a1e')
  box(1.9, 0.4, 12, 1.8, 0.2, 13, '#1f2433', '#1f1a17', '#1f2433')
  // Code scrolling on the screen, drawn along the screen's slope.
  for (let r = 0; r < 5; r++) {
    const row = (r + Math.floor(frame / 3)) % 7
    const len = [1.2, 0.8, 1.4, 0.6, 1.1, 0.9, 1.3][row]!
    const col = ['#7aa2f7', '#9ece6a', '#bb9af7', '#7dcfff', '#e0af68', '#9ece6a', '#7aa2f7'][row]!
    const z = 22.5 - r * 2.1
    line(iso(2.05, 0.6, z), iso(2.05 + len, 0.6, z), col)
  }
  box(2.1, 1.0, 12, 1.3, 0.35, 1, '#efe7d6', '#d9cfbd', '#b8ab95')
  // Agents talking: a bubble with dots that take turns.
  { const [bx, by] = iso(3.8, 0.5, 34); px(bx - 6, by - 4, '#fbf9f4', 13, 7); px(bx - 3, by + 3, '#fbf9f4', 2, 2)
    for (let k = 0; k < 3; k++) px(bx - 4 + k * 4, by - 1, Math.floor(frame / 4) % 3 === k ? '#2c5d8f' : '#b8ab95', 2, 2) }
  // Chair.
  box(2.3, 2.15, 0, 0.9, 0.9, 7, '#2c5d8f', '#1f4670', '#16324f')
  box(2.3, 2.85, 7, 0.9, 0.2, 9, '#2c5d8f', '#2c5d8f', '#16324f')
  spots.push({ id: 'desk', label: 'Ced Agency: AI agents at work', href: '#ced-agency', x0: desk.x0, x1: desk.x1 + 8, y0: desk.y0 - 30, y1: desk.y1 })

  // Server rack that kept CedLMS running.
  const rack = box(6.2, 0.25, 0, 1.4, 1.3, 34, '#2b3242', '#1f2433', '#232838')
  for (let r = 0; r < 7; r++) {
    const z = 30 - r * 4
    line(iso(6.3, 1.55, z - 1.5), iso(7.5, 1.55, z - 1.5), '#1a1e29')
    for (let k = 0; k < 3; k++) {
      const on = (frame * 7 + r * 5 + k * 3) % 11 > 3
      const [lx, ly] = iso(6.45 + k * 0.28, 1.55, z)
      px(lx, ly, on ? (k === 2 && r % 3 === 0 ? '#e0af68' : '#9ece6a') : '#2d4f3a')
    }
  }
  spots.push({ id: 'rack', label: 'CedLMS server', href: '#cedlms', x0: rack.x0, x1: rack.x1, y0: rack.y0, y1: rack.y1 })

  // Competition mat with a black line loop.
  poly([iso(4.3, 3.5), iso(8.6, 3.5), iso(8.6, 8.6), iso(4.3, 8.6)], '#efe7d6')
  for (let i = 0; i < track.length; i++) line(iso(...track[i]!), iso(...track[(i + 1) % track.length]!), '#1f1a17', 2)

  // Drone shadow, then the line-follower, then the drone above it all.
  const t = frame / 10
  const dz = 34 + Math.round(Math.sin(t * 1.4) * 3)
  const dxT = 6.45 + Math.sin(t * 0.5) * 0.5
  const dyT = 6.05 + Math.cos(t * 0.5) * 0.4
  { const [sx, sy] = iso(dxT, dyT, 0); o.fillStyle = '#8d6041'; o.beginPath(); o.ellipse(sx, sy, 9 - dz / 12, 4 - dz / 24, 0, 0, Math.PI * 2); o.fill() }

  const [rx, ry] = along(frame * 0.07)
  const robot = box(rx - 0.22, ry - 0.22, 0, 0.44, 0.44, 4, '#c0453a', '#8f2f27', '#c0453a')
  { const [hx, hy] = iso(rx, ry, 5); px(hx, hy - 1, frame % 4 < 2 ? '#ff9e64' : '#e0af68') }
  spots.push({ id: 'robot', label: 'Line-follower robot', href: '#awards', x0: robot.x0 - 5, x1: robot.x1 + 5, y0: robot.y0 - 5, y1: robot.y1 + 3 })

  const body = box(dxT - 0.22, dyT - 0.22, dz, 0.44, 0.44, 3, '#fbf9f4', '#2c5d8f', '#1f4670')
  const arms: [number, number][] = [[-0.62, -0.62], [0.62, -0.62], [0.62, 0.62], [-0.62, 0.62]]
  arms.forEach(([ax, ay], k) => {
    const end = iso(dxT + ax, dyT + ay, dz + 2)
    line(iso(dxT, dyT, dz + 2), end, '#3f3832')
    // Spinning blades: a bar and a dot, alternating each frame.
    if ((frame + k) % 2) px(end[0] - 3, end[1] - 2, '#ffffff', 7, 1)
    else px(end[0] - 1, end[1] - 2, '#fbf9f4', 2, 1)
    // Navigation lights, blue and red like the real drone at night.
    if (k === 0 && frame % 6 < 3) px(end[0], end[1], '#7aa2f7', 2, 2)
    if (k === 2 && frame % 6 >= 3) px(end[0], end[1], '#f7768e', 2, 2)
  })
  { const [cx, cy] = iso(dxT, dyT, dz - 1); px(cx - 1, cy, '#1f1a17', 2, 2) }
  spots.push({ id: 'drone', label: 'Sinagtala rescue drone', href: '#sinagtala', x0: body.x0 - 12, x1: body.x1 + 12, y0: body.y0 - 8, y1: body.y1 + 6 })

  // Snap every pixel to the palette and show the frame.
  const img = o.getImageData(0, 0, W, H)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    const c = nearest(d[i]!, d[i + 1]!, d[i + 2]!)
    d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
}

let frame = 0
let raf = 0
let last = 0
let visible = true
let io: IntersectionObserver | null = null
const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

const loop = (now: number) => {
  raf = requestAnimationFrame(loop)
  if (!visible || now - last < 100) return
  last = now
  draw(frame++)
}

const spotAt = (e: PointerEvent | MouseEvent) => {
  const el = canvas.value
  if (!el) return undefined
  const r = el.getBoundingClientRect()
  const x = ((e.clientX - r.left) / r.width) * W
  const y = ((e.clientY - r.top) / r.height) * H
  // Last drawn wins, so the drone beats the floor under it.
  for (let i = spots.length - 1; i >= 0; i--) {
    const s = spots[i]!
    if (x >= s.x0 && x <= s.x1 && y >= s.y0 && y <= s.y1) return s
  }
  return undefined
}
const onMove = (e: PointerEvent) => {
  const s = spotAt(e)
  hoverLabel.value = s ? s.label : ''
  if (canvas.value) canvas.value.style.cursor = s ? 'pointer' : 'default'
}
const onClick = (e: MouseEvent) => {
  const s = spotAt(e)
  if (s) document.querySelector(s.href)?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' })
}

onMounted(() => {
  const el = canvas.value
  if (!el) return
  el.width = W
  el.height = H
  ctx = el.getContext('2d')
  off = document.createElement('canvas')
  off.width = W
  off.height = H
  o = off.getContext('2d', { willReadFrequently: true })
  draw(frame++)
  if (still) return
  io = new IntersectionObserver(([entry]) => (visible = !!entry?.isIntersecting))
  io.observe(el)
  raf = requestAnimationFrame(loop)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
})
</script>

<template>
  <div class="relative">
    <canvas
      ref="canvas"
      class="pixelated block aspect-[184/126] w-full bg-[#cfe0f0]"
      role="img"
      aria-label="Pixel-art room with my builds: a hovering rescue drone, a line-follower robot on its track, a desk where my AI agents work, a server rack and a trophy"
      @pointermove="onMove"
      @pointerleave="hoverLabel = ''"
      @click="onClick"
    ></canvas>
    <p
      class="pointer-events-none absolute left-3 top-3 border-2 border-[#1f1a17] bg-[#fbf9f4] px-2 py-1 font-mono text-[12px] font-bold uppercase text-[#1f1a17] transition-opacity"
      :class="hoverLabel ? 'opacity-100' : 'opacity-0'"
      aria-hidden="true"
    >▸ {{ hoverLabel || ' ' }}</p>
  </div>
</template>
