<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { loadLineFollower, readTrack, type LineFollower } from './lineFollowerWasm'

interface Preset {
  id: string
  label: string
  note: string
  kp: number
  ki: number
  kd: number
  speed: number
}

// Settings checked against the simulator's own tests (wasm/line-follower).
const presets: Preset[] = [
  { id: 'tuned', label: 'Race tuned', note: 'P and D together: fast, and it holds every corner.', kp: 45, ki: 0, kd: 1.0, speed: 1.4 },
  { id: 'p-only', label: 'P only', note: 'No D term: it overshoots each correction and flies off in the corners.', kp: 30, ki: 0, kd: 0, speed: 1.4 },
  { id: 'soft', label: 'Too soft', note: 'Low gain: it reacts too late and runs wide.', kp: 10, ki: 0, kd: 0.5, speed: 1.4 },
  { id: 'safe', label: 'Slow and safe', note: 'Never loses the line, but every lap is 3 seconds slower.', kp: 20, ki: 0, kd: 1.0, speed: 0.8 }
]

const gains = reactive({ kp: 45, ki: 0, kd: 1.0, speed: 1.4 })
const presetId = ref<string | null>('tuned')
const preset = computed(() => presets.find((p) => p.id === presetId.value) ?? null)

const stats = reactive({ lap: 0, last: 0, best: 0, laps: 0, off: 0, lost: false, mask: 0, error: 0 })
const status = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const playing = ref(false)
const reduceMotion = ref(false)

const root = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const spark = ref<HTMLCanvasElement | null>(null)

let sim: LineFollower | null = null
let track: Float32Array | null = null
let raf = 0
let last = 0
let inView = false
let io: IntersectionObserver | null = null
let ro: ResizeObserver | null = null
const trail: { x: number; y: number; lost: boolean }[] = []
const errors: number[] = []
const sensorCount = 8

function applyGains(reset: boolean) {
  if (!sim) return
  sim.set_gains(gains.kp, gains.ki, gains.kd, gains.speed)
  if (reset) {
    sim.reset()
    trail.length = 0
    errors.length = 0
  }
}

function choose(p: Preset) {
  presetId.value = p.id
  gains.kp = p.kp
  gains.ki = p.ki
  gains.kd = p.kd
  gains.speed = p.speed
  applyGains(true)
  if (!playing.value) draw()
}

// Moving a slider tunes the robot live, like on the bench.
watch(
  () => [gains.kp, gains.ki, gains.kd, gains.speed],
  () => {
    const match = presets.find((p) => p.kp === gains.kp && p.ki === gains.ki && p.kd === gains.kd && p.speed === gains.speed)
    presetId.value = match?.id ?? null
    applyGains(false)
  }
)

function resetRun() {
  applyGains(true)
  readStats()
  draw()
}

function readStats() {
  if (!sim) return
  stats.lap = sim.lap_time()
  stats.last = sim.last_lap()
  stats.best = sim.best_lap()
  stats.laps = sim.laps()
  stats.off = sim.off_track_count()
  stats.lost = sim.is_lost() === 1
  stats.mask = sim.sensor_mask()
  stats.error = sim.line_error()
}

// World to canvas, with the track fitted and centred.
let view = { scale: 1, ox: 0, oy: 0, w: 0, h: 0, dpr: 1 }
function fit() {
  const c = canvas.value
  if (!c || !track) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = c.clientWidth
  const h = c.clientHeight
  c.width = Math.round(w * dpr)
  c.height = Math.round(h * dpr)
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
  for (let i = 0; i < track.length; i += 2) {
    minX = Math.min(minX, track[i]!)
    maxX = Math.max(maxX, track[i]!)
    minY = Math.min(minY, track[i + 1]!)
    maxY = Math.max(maxY, track[i + 1]!)
  }
  const pad = 28
  const scale = Math.min((w - pad * 2) / (maxX - minX), (h - pad * 2) / (maxY - minY))
  view = { scale, ox: w / 2 - ((minX + maxX) / 2) * scale, oy: h / 2 + ((minY + maxY) / 2) * scale, w, h, dpr }
  const s = spark.value
  if (s) {
    s.width = Math.round(s.clientWidth * dpr)
    s.height = Math.round(s.clientHeight * dpr)
  }
}
const sx = (x: number) => view.ox + x * view.scale
const sy = (y: number) => view.oy - y * view.scale

function draw() {
  const c = canvas.value
  if (!c || !sim || !track) return
  const g = c.getContext('2d')!
  g.setTransform(view.dpr, 0, 0, view.dpr, 0, 0)
  g.clearRect(0, 0, view.w, view.h)

  // The tape line: 18 mm wide, like a real competition track.
  g.lineJoin = 'round'
  g.lineCap = 'round'
  g.strokeStyle = 'rgba(255,255,255,0.9)'
  g.lineWidth = Math.max(3, 0.018 * view.scale)
  g.beginPath()
  for (let i = 0; i < track.length; i += 2) {
    const X = sx(track[i]!)
    const Y = sy(track[i + 1]!)
    if (i === 0) g.moveTo(X, Y)
    else g.lineTo(X, Y)
  }
  g.closePath()
  g.stroke()

  // Start line.
  const a = Math.atan2(track[3]! - track[1]!, track[2]! - track[0]!)
  g.save()
  g.translate(sx(track[0]!), sy(track[1]!))
  g.rotate(-a)
  g.fillStyle = '#a3a3a3'
  g.fillRect(-1.5, -14, 3, 28)
  g.restore()

  // Trail, fading with age; red where the robot had lost the line.
  for (let i = 1; i < trail.length; i++) {
    const p0 = trail[i - 1]!
    const p1 = trail[i]!
    const k = i / trail.length
    g.strokeStyle = p1.lost ? `rgba(248,113,113,${0.9 * k})` : `rgba(52,211,153,${0.75 * k})`
    g.lineWidth = 2
    g.beginPath()
    g.moveTo(sx(p0.x), sy(p0.y))
    g.lineTo(sx(p1.x), sy(p1.y))
    g.stroke()
  }

  // The robot, to scale: 10 cm wheelbase and an 8-sensor bar 7 cm ahead.
  const x = sim.robot_x()
  const y = sim.robot_y()
  const h = sim.robot_heading()
  const m = view.scale
  g.save()
  g.translate(sx(x), sy(y))
  g.rotate(-h)
  g.fillStyle = '#0a0a0a'
  g.strokeStyle = '#fff'
  g.lineWidth = 1.5
  g.beginPath()
  g.rect(-0.03 * m, -0.055 * m, 0.1 * m, 0.11 * m)
  g.fill()
  g.stroke()
  g.fillStyle = '#fff'
  g.fillRect(-0.02 * m, -0.066 * m, 0.04 * m, 0.012 * m)
  g.fillRect(-0.02 * m, 0.054 * m, 0.04 * m, 0.012 * m)
  const mask = sim.sensor_mask()
  for (let i = 0; i < sensorCount; i++) {
    const off = (i - (sensorCount - 1) / 2) * 0.012
    const on = (mask >> i) & 1
    g.fillStyle = on ? '#34d399' : '#525252'
    g.beginPath()
    g.arc(0.07 * m, -off * m, Math.max(1.6, 0.0035 * m), 0, Math.PI * 2)
    g.fill()
  }
  g.restore()

  drawSpark()
}

function drawSpark() {
  const s = spark.value
  if (!s) return
  const g = s.getContext('2d')!
  const w = s.width
  const hgt = s.height
  g.clearRect(0, 0, w, hgt)
  g.strokeStyle = 'rgba(255,255,255,0.15)'
  g.lineWidth = 1
  g.beginPath()
  g.moveTo(0, hgt / 2)
  g.lineTo(w, hgt / 2)
  g.stroke()
  if (errors.length < 2) return
  g.strokeStyle = '#fff'
  g.lineWidth = 1.5 * view.dpr
  g.beginPath()
  const range = 0.045
  errors.forEach((e, i) => {
    const X = (i / 299) * w
    const Y = hgt / 2 - Math.max(-1, Math.min(1, e / range)) * (hgt / 2 - 2)
    if (i === 0) g.moveTo(X, Y)
    else g.lineTo(X, Y)
  })
  g.stroke()
}

let sample = 0
function frame(now: number) {
  raf = 0
  if (!sim || !playing.value || !inView || document.hidden) return
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  sim.step(dt)
  sample += dt
  if (sample > 1 / 60) {
    sample = 0
    trail.push({ x: sim.robot_x(), y: sim.robot_y(), lost: sim.is_lost() === 1 })
    if (trail.length > 260) trail.shift()
    errors.push(sim.line_error())
    if (errors.length > 300) errors.shift()
  }
  readStats()
  draw()
  schedule()
}
function schedule() {
  if (raf || !playing.value || !inView || document.hidden) return
  last = performance.now()
  raf = requestAnimationFrame(frame)
}

function toggle() {
  playing.value = !playing.value
  if (playing.value) schedule()
}

async function boot() {
  if (status.value !== 'idle') return
  status.value = 'loading'
  try {
    sim = await loadLineFollower()
    track = readTrack(sim)
    applyGains(true)
    status.value = 'ready'
    fit()
    readStats()
    draw()
    playing.value = !reduceMotion.value
    schedule()
  } catch {
    status.value = 'error'
  }
}

const onVisibility = () => schedule()

onMounted(() => {
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  io = new IntersectionObserver(
    ([e]) => {
      inView = !!e?.isIntersecting
      if (inView) {
        void boot()
        schedule()
      }
    },
    { rootMargin: '300px 0px' }
  )
  if (root.value) io.observe(root.value)
  ro = new ResizeObserver(() => {
    fit()
    draw()
  })
  if (canvas.value) ro.observe(canvas.value)
  document.addEventListener('visibilitychange', onVisibility)
})

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
  io?.disconnect()
  ro?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})

const fmt = (s: number) => (s > 0 ? `${s.toFixed(2)} s` : '–')
const sliders = [
  { key: 'kp', label: 'Kp', hint: 'How hard it steers back', min: 0, max: 80, step: 1 },
  { key: 'kd', label: 'Kd', hint: 'Damping, stops the wobble', min: 0, max: 4, step: 0.1 },
  { key: 'ki', label: 'Ki', hint: 'Fixes steady drift', min: 0, max: 4, step: 0.1 },
  { key: 'speed', label: 'Speed', hint: 'Metres per second', min: 0.4, max: 1.6, step: 0.05 }
] as const
</script>

<template>
  <div ref="root" class="grid grid-cols-1 gap-px border border-neutral-800 bg-neutral-800 lg:grid-cols-[1.5fr_1fr]">
    <!-- Track -->
    <div class="relative flex flex-col bg-neutral-950">
      <div class="flex items-center justify-between gap-3 border-b border-neutral-800 px-4 py-3">
        <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
          line_follower.wasm · 500 Hz · Rust
        </span>
        <span
          class="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em]"
          :class="stats.lost ? 'text-red-400' : 'text-emerald-400'"
          aria-live="polite"
        >
          <span class="h-1.5 w-1.5 rounded-full" :class="stats.lost ? 'bg-red-400' : 'bg-emerald-400'"></span>
          {{ stats.lost ? 'Line lost' : 'On line' }}
        </span>
      </div>
      <div class="relative aspect-[16/10] w-full">
        <canvas ref="canvas" class="absolute inset-0 h-full w-full" role="img" aria-label="Top-down view of the robot following a figure-eight track"></canvas>
        <div v-if="status !== 'ready'" class="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-widest text-neutral-500">
          {{ status === 'error' ? 'The simulator could not load in this browser.' : 'Loading the Rust simulator…' }}
        </div>
      </div>
      <!-- Sensor bar, as the robot sees the line -->
      <div class="flex items-center gap-3 border-t border-neutral-800 px-4 py-3">
        <span class="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500">IR</span>
        <div class="flex gap-1" aria-hidden="true">
          <span
            v-for="i in sensorCount"
            :key="i"
            class="h-3 w-5 transition-colors duration-75"
            :class="(stats.mask >> (sensorCount - i)) & 1 ? 'bg-emerald-400' : 'bg-neutral-800'"
          ></span>
        </div>
        <canvas ref="spark" class="h-8 flex-1" aria-hidden="true"></canvas>
        <span class="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500">error</span>
      </div>
    </div>

    <!-- Controls -->
    <div class="flex flex-col gap-6 bg-neutral-950 p-5 md:p-6">
      <div class="flex flex-col gap-3">
        <span class="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Try a tune</span>
        <div class="grid grid-cols-2 gap-2">
          <button
            v-for="p in presets"
            :key="p.id"
            type="button"
            class="min-h-[44px] border px-3 text-[10px] font-bold uppercase tracking-widest transition-colors duration-200"
            :class="presetId === p.id ? 'border-white bg-white text-black' : 'border-neutral-700 text-neutral-300 hover:border-white'"
            :aria-pressed="presetId === p.id"
            :disabled="status !== 'ready'"
            @click="choose(p)"
          >
            {{ p.label }}
          </button>
        </div>
        <p class="min-h-[2.6em] text-[13px] leading-snug text-neutral-400">
          {{ preset ? preset.note : 'Your own tune. Press Reset to count from a clean lap.' }}
        </p>
      </div>

      <div class="flex flex-col gap-4">
        <label v-for="s in sliders" :key="s.key" class="flex flex-col gap-1.5">
          <span class="flex items-baseline justify-between gap-3">
            <span class="font-mono text-[12px] text-white">{{ s.label }}</span>
            <span class="text-[11px] text-neutral-500">{{ s.hint }}</span>
            <span class="ml-auto font-mono text-[12px] tabular-nums text-white">{{ gains[s.key].toFixed(s.step < 1 ? 2 : 0) }}</span>
          </span>
          <input
            v-model.number="gains[s.key]"
            type="range"
            :min="s.min"
            :max="s.max"
            :step="s.step"
            :disabled="status !== 'ready'"
            class="lab-range"
          />
        </label>
      </div>

      <dl class="grid grid-cols-2 gap-px border border-neutral-800 bg-neutral-800">
        <div class="bg-neutral-950 px-3 py-2.5">
          <dt class="text-[9px] font-bold uppercase tracking-widest text-neutral-500">Best lap</dt>
          <dd class="font-mono text-lg tabular-nums text-white">{{ fmt(stats.best) }}</dd>
        </div>
        <div class="bg-neutral-950 px-3 py-2.5">
          <dt class="text-[9px] font-bold uppercase tracking-widest text-neutral-500">This lap</dt>
          <dd class="font-mono text-lg tabular-nums text-white">{{ fmt(stats.lap) }}</dd>
        </div>
        <div class="bg-neutral-950 px-3 py-2.5">
          <dt class="text-[9px] font-bold uppercase tracking-widest text-neutral-500">Laps</dt>
          <dd class="font-mono text-lg tabular-nums text-white">{{ stats.laps }}</dd>
        </div>
        <div class="bg-neutral-950 px-3 py-2.5">
          <dt class="text-[9px] font-bold uppercase tracking-widest text-neutral-500">Lost the line</dt>
          <dd class="font-mono text-lg tabular-nums" :class="stats.off ? 'text-red-400' : 'text-white'">{{ stats.off }}×</dd>
        </div>
      </dl>

      <div class="flex gap-2">
        <button
          type="button"
          class="min-h-[44px] flex-1 bg-white px-4 text-[10px] font-bold uppercase tracking-widest text-black transition-colors hover:bg-neutral-300 disabled:opacity-40"
          :disabled="status !== 'ready'"
          @click="toggle"
        >
          {{ playing ? 'Pause' : 'Run' }}
        </button>
        <button
          type="button"
          class="min-h-[44px] flex-1 border border-neutral-700 px-4 text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:border-white disabled:opacity-40"
          :disabled="status !== 'ready'"
          @click="resetRun"
        >
          Reset
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lab-range {
  appearance: none;
  width: 100%;
  height: 28px;
  background: transparent;
  cursor: pointer;
}
.lab-range::-webkit-slider-runnable-track {
  height: 2px;
  background: #404040;
}
.lab-range::-moz-range-track {
  height: 2px;
  background: #404040;
}
.lab-range::-webkit-slider-thumb {
  appearance: none;
  width: 16px;
  height: 16px;
  margin-top: -7px;
  background: #fff;
  border: 0;
}
.lab-range::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #fff;
  border: 0;
  border-radius: 0;
}
.lab-range:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
</style>
