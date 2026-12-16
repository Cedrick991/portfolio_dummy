<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// A quiet field of linked points behind the hero, like signals on a board.
// Points near the pointer link up and brighten. It stops when off screen,
// and draws one still frame for visitors who prefer reduced motion.
const canvas = ref<HTMLCanvasElement | null>(null)

interface Node { x: number; y: number; vx: number; vy: number; r: number }

let ctx: CanvasRenderingContext2D | null = null
let nodes: Node[] = []
let raf = 0
let w = 0
let h = 0
let visible = true
const mouse = { x: -9999, y: -9999 }
let io: IntersectionObserver | null = null
let ro: ResizeObserver | null = null
const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

const resize = () => {
  const el = canvas.value
  if (!el || !ctx) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = el.clientWidth
  h = el.clientHeight
  el.width = Math.round(w * dpr)
  el.height = Math.round(h * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const count = Math.round(Math.min(90, Math.max(34, (w * h) / 16000)))
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    r: Math.random() * 1.4 + 0.8
  }))
  if (still) draw()
}

const draw = () => {
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)
  const link = 130
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]!
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j]!
      const dx = a.x - b.x
      const dy = a.y - b.y
      const d = Math.hypot(dx, dy)
      if (d < link) {
        const near = Math.hypot(a.x - mouse.x, a.y - mouse.y) < 180
        const alpha = (1 - d / link) * (near ? 0.55 : 0.16)
        ctx.strokeStyle = near ? `rgba(34,211,238,${alpha})` : `rgba(96,165,250,${alpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
  }
  for (const n of nodes) {
    const near = Math.hypot(n.x - mouse.x, n.y - mouse.y) < 180
    ctx.fillStyle = near ? 'rgba(103,232,249,0.95)' : 'rgba(147,197,253,0.55)'
    ctx.beginPath()
    ctx.arc(n.x, n.y, near ? n.r + 0.8 : n.r, 0, Math.PI * 2)
    ctx.fill()
  }
}

const step = () => {
  raf = requestAnimationFrame(step)
  if (!visible) return
  for (const n of nodes) {
    n.x += n.vx
    n.y += n.vy
    const dx = mouse.x - n.x
    const dy = mouse.y - n.y
    const d = Math.hypot(dx, dy)
    if (d < 180 && d > 1) {
      n.x += (dx / d) * 0.25
      n.y += (dy / d) * 0.25
    }
    if (n.x < -10) n.x = w + 10
    if (n.x > w + 10) n.x = -10
    if (n.y < -10) n.y = h + 10
    if (n.y > h + 10) n.y = -10
  }
  draw()
}

const onMove = (e: PointerEvent) => {
  const rect = canvas.value?.getBoundingClientRect()
  if (!rect) return
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
}
const onLeave = () => {
  mouse.x = -9999
  mouse.y = -9999
}

onMounted(() => {
  const el = canvas.value
  if (!el) return
  ctx = el.getContext('2d')
  resize()
  ro = new ResizeObserver(resize)
  ro.observe(el)
  const host = el.parentElement
  host?.addEventListener('pointermove', onMove, { passive: true })
  host?.addEventListener('pointerleave', onLeave)
  if (!still) {
    io = new IntersectionObserver(([entry]) => (visible = !!entry?.isIntersecting))
    io.observe(el)
    raf = requestAnimationFrame(step)
  }
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
  ro?.disconnect()
  const host = canvas.value?.parentElement
  host?.removeEventListener('pointermove', onMove)
  host?.removeEventListener('pointerleave', onLeave)
})
</script>

<template>
  <canvas ref="canvas" class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"></canvas>
</template>
