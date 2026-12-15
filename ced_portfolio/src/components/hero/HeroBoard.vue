<script setup lang="ts">
import { capabilities, type CapabilityId } from '../../data/capabilities'

// The flat version of the hero board. It shows on first paint, and stays for
// phones without WebGL, data saver, or reduced motion.
defineProps<{ active: number | null }>()
const emit = defineEmits<{ pick: [id: CapabilityId]; focus: [index: number | null] }>()

const W = 600
const H = 460
const nodes = [
  { x: 112, y: 112 },
  { x: 488, y: 112 },
  { x: 112, y: 348 },
  { x: 488, y: 348 }
]
const cx = W / 2
const cy = H / 2

// Two traces per node, each leaving a pin and bending 45 degrees once.
const traces = nodes.flatMap((n, i) => {
  const sx = Math.sign(n.x - cx)
  const sy = Math.sign(n.y - cy)
  return [12, 30].map((off, k) => {
    const x0 = cx + sx * 52
    const y0 = cy + sy * off
    const x1 = n.x - sx * 34
    const y1 = n.y + (k === 0 ? -10 : 10) * sy
    const diag = Math.min(Math.abs(x1 - x0), Math.abs(y1 - y0))
    const xm = x1 - sx * diag
    return { node: i, d: `M${x0} ${y0} L${xm} ${y0} L${x1} ${y1}` }
  })
})

const pins = Array.from({ length: 7 }, (_, i) => -36 + i * 12)
</script>

<template>
  <div class="relative">
    <svg :viewBox="`0 0 ${W} ${H}`" class="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#fff" fill-opacity="0.12" />
        </pattern>
      </defs>
      <rect x="20" y="30" :width="W - 40" :height="H - 60" fill="url(#dots)" stroke="#fff" stroke-opacity="0.12" />

      <g v-for="(t, i) in traces" :key="i">
        <path :d="t.d" stroke="#fff" :stroke-opacity="active === null ? 0.35 : active === t.node ? 0.95 : 0.12" stroke-width="1.5" class="transition-[stroke-opacity] duration-300" />
        <path :d="t.d" stroke="#fff" stroke-width="2.5" stroke-linecap="round" class="pulse" :style="{ animationDelay: `${(i % 4) * -0.7}s` }" />
      </g>

      <!-- Chip -->
      <g :transform="`translate(${cx} ${cy})`" stroke="#fff">
        <rect x="-48" y="-48" width="96" height="96" stroke-opacity="0.95" stroke-width="1.5" />
        <rect x="-22" y="-22" width="44" height="44" stroke-opacity="0.55" />
        <g stroke-opacity="0.7">
          <template v-for="p in pins" :key="p">
            <line :x1="p" y1="-48" :x2="p" y2="-58" />
            <line :x1="p" y1="48" :x2="p" y2="58" />
            <line x1="-48" :y1="p" x2="-58" :y2="p" />
            <line x1="48" :y1="p" x2="58" :y2="p" />
          </template>
        </g>
      </g>

      <!-- Nodes: AI, embedded, robotics, full-stack -->
      <g v-for="(n, i) in nodes" :key="i" :transform="`translate(${n.x} ${n.y})`" stroke="#fff" :stroke-opacity="active === null || active === i ? 0.9 : 0.4" stroke-width="1.5">
        <rect x="-32" y="-32" width="64" height="64" stroke-opacity="0.25" stroke-width="1" />
        <polygon v-if="i === 0" points="0,-18 16,-6 10,14 -10,14 -16,-6" />
        <g v-else-if="i === 1"><rect x="-16" y="-12" width="32" height="24" /><line x1="-8" y1="-12" x2="-8" y2="-18" /><line x1="0" y1="-12" x2="0" y2="-18" /><line x1="8" y1="-12" x2="8" y2="-18" /></g>
        <g v-else-if="i === 2"><circle r="15" /><circle r="6" /></g>
        <g v-else><rect x="-18" y="-14" width="36" height="8" /><rect x="-18" y="-3" width="36" height="8" /><rect x="-18" y="8" width="36" height="8" /></g>
      </g>
    </svg>

    <button
      v-for="(cap, i) in capabilities"
      :key="cap.id"
      type="button"
      class="absolute -translate-x-1/2 border px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors duration-200"
      :class="active === i ? 'border-white bg-white text-black' : 'border-neutral-700 bg-neutral-950/80 text-neutral-200 hover:border-white'"
      :style="{ left: `${(nodes[i]!.x / W) * 100}%`, top: `${((nodes[i]!.y - 70) / H) * 100}%` }"
      @mouseenter="emit('focus', i)"
      @mouseleave="emit('focus', null)"
      @focus="emit('focus', i)"
      @blur="emit('focus', null)"
      @click="emit('pick', cap.id)"
    >
      {{ cap.short }}
    </button>
  </div>
</template>

<style scoped>
.pulse {
  stroke-dasharray: 3 400;
  stroke-dashoffset: 403;
  animation: run 2.8s linear infinite;
}
@keyframes run {
  to { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .pulse { display: none; }
}
</style>
