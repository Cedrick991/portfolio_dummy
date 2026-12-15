<script setup lang="ts">
import type { CapabilityId } from '../../data/capabilities'

// A small moving sketch for each kind of work. CSS only, and it stops for reduced motion.
defineProps<{ kind: CapabilityId }>()

const spokes = [
  { x: 20, y: 18 },
  { x: 100, y: 14 },
  { x: 108, y: 58 },
  { x: 60, y: 70 },
  { x: 14, y: 58 }
]
</script>

<template>
  <svg viewBox="0 0 120 80" class="h-20 w-full" fill="none" stroke="currentColor" aria-hidden="true">
    <!-- AI: one planner hands work to five roles and gets it back. -->
    <g v-if="kind === 'ai'">
      <line v-for="(s, i) in spokes" :key="i" x1="60" y1="38" :x2="s.x" :y2="s.y" stroke-opacity="0.25" />
      <line
        v-for="(s, i) in spokes"
        :key="`f${i}`"
        x1="60" y1="38" :x2="s.x" :y2="s.y"
        stroke-width="2" stroke-linecap="round" class="flow" :style="{ animationDelay: `${i * 0.35}s` }"
      />
      <circle v-for="(s, i) in spokes" :key="`n${i}`" :cx="s.x" :cy="s.y" r="4" fill="white" />
      <rect x="52" y="30" width="16" height="16" fill="black" stroke="black" class="breathe" />
    </g>

    <!-- Embedded: a clock and a data line, scrolling like a logic analyzer. -->
    <g v-else-if="kind === 'embedded'">
      <g class="scroll">
        <path d="M0 26 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12 h10 v-12 h10 v12" />
        <path d="M0 60 h20 v-12 h30 v12 h10 v-12 h20 v12 h40 v-12 h20 v12 h30 v-12 h10 v12 h20 v-12 h20 v12 h20" stroke-opacity="0.55" />
      </g>
      <text x="0" y="8" font-size="7" fill="currentColor" stroke="none" opacity="0.5" font-family="ui-monospace, monospace">CLK</text>
      <text x="0" y="44" font-size="7" fill="currentColor" stroke="none" opacity="0.5" font-family="ui-monospace, monospace">SDA</text>
    </g>

    <!-- Robotics: a robot following a curved line. -->
    <g v-else-if="kind === 'robotics'">
      <path id="robot-path" d="M8 58 C 28 6, 52 6, 60 40 S 96 74, 112 22" stroke-width="5" stroke-opacity="0.15" stroke-linecap="round" />
      <path d="M8 58 C 28 6, 52 6, 60 40 S 96 74, 112 22" stroke-dasharray="2 4" stroke-opacity="0.45" />
      <g class="drive">
        <rect x="-6" y="-4" width="12" height="8" fill="black" stroke="black" />
        <line x1="6" y1="-6" x2="6" y2="6" stroke-width="1.5" />
      </g>
    </g>

    <!-- Full-stack: requests going down through the layers and coming back. -->
    <g v-else>
      <rect x="14" y="6" width="92" height="16" stroke-opacity="0.7" />
      <rect x="14" y="32" width="92" height="16" stroke-opacity="0.7" />
      <rect x="14" y="58" width="92" height="16" stroke-opacity="0.7" />
      <text x="20" y="17" font-size="7" fill="currentColor" stroke="none" font-family="ui-monospace, monospace">UI</text>
      <text x="20" y="43" font-size="7" fill="currentColor" stroke="none" font-family="ui-monospace, monospace">API</text>
      <text x="20" y="69" font-size="7" fill="currentColor" stroke="none" font-family="ui-monospace, monospace">DB</text>
      <circle cx="74" cy="14" r="3" fill="black" stroke="none" class="req" />
      <circle cx="90" cy="66" r="3" fill="white" class="res" />
    </g>
  </svg>
</template>

<style scoped>
.flow {
  stroke-dasharray: 6 120;
  stroke-dashoffset: 126;
  animation: flow 1.75s ease-in-out infinite;
}
@keyframes flow {
  to { stroke-dashoffset: 0; }
}
.breathe {
  transform-box: fill-box;
  transform-origin: center;
  animation: breathe 1.75s ease-in-out infinite;
}
@keyframes breathe {
  50% { transform: scale(0.8); }
}
.scroll {
  animation: scroll 3s linear infinite;
}
@keyframes scroll {
  to { transform: translateX(-40px); }
}
.drive {
  offset-path: path('M8 58 C 28 6, 52 6, 60 40 S 96 74, 112 22');
  offset-rotate: auto;
  animation: drive 3.2s ease-in-out infinite alternate;
}
@keyframes drive {
  from { offset-distance: 0%; }
  to { offset-distance: 100%; }
}
.req {
  animation: req 2.4s ease-in-out infinite;
}
@keyframes req {
  0% { transform: translateY(0); opacity: 0; }
  10% { opacity: 1; }
  45% { transform: translateY(52px); opacity: 1; }
  55%, 100% { transform: translateY(52px); opacity: 0; }
}
.res {
  animation: res 2.4s ease-in-out infinite;
}
@keyframes res {
  0%, 45% { transform: translateY(0); opacity: 0; }
  55% { opacity: 1; }
  95% { transform: translateY(-52px); opacity: 1; }
  100% { transform: translateY(-52px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .flow, .breathe, .scroll, .drive, .req, .res { animation: none; }
  .drive { offset-distance: 50%; }
  .req, .res { opacity: 1; }
}
</style>
