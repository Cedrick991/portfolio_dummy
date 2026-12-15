<script setup lang="ts">
import type { Category } from '../data/projects'

// A small schematic of how a project works: each stage in a box, and a pulse
// running through them in order. Drawn in HTML so long labels can wrap on phones.
const props = withDefaults(defineProps<{ stages: string[]; category: Category; large?: boolean }>(), { large: false })

const period = 0.7 // seconds per hop
const total = () => props.stages.length * period
</script>

<template>
  <div
    class="flow-board relative overflow-hidden bg-neutral-950 text-white"
    :class="large ? 'px-5 py-8 md:px-6 md:py-10' : 'px-4 py-6'"
    role="img"
    :aria-label="`How it works: ${stages.join(', then ')}`"
  >
    <span class="absolute left-3 top-2.5 font-mono text-[8px] uppercase tracking-[0.2em] text-neutral-500" aria-hidden="true">
      {{ category }} · {{ stages.length }} stages
    </span>
    <ol class="relative flex items-stretch" aria-hidden="true">
      <template v-for="(stage, i) in stages" :key="stage">
        <li
          class="stage relative flex min-w-0 flex-1 items-center justify-center border border-neutral-700 px-1.5 text-center font-mono uppercase leading-tight tracking-wider text-neutral-200"
          :class="large ? 'min-h-[52px] text-[9.5px] md:text-[10px]' : 'min-h-[44px] text-[8.5px]'"
          :style="{ '--d': `${i * period}s`, '--t': `${total()}s` }"
        >
          <span class="break-words [hyphens:auto]">{{ stage }}</span>
        </li>
        <li v-if="i < stages.length - 1" class="wire relative w-3 shrink-0 self-center md:w-4">
          <span class="block h-px w-full bg-neutral-600"></span>
          <span class="dot" :style="{ '--d': `${(i + 1) * period - 0.06 * total()}s`, '--t': `${total()}s` }"></span>
        </li>
      </template>
    </ol>
  </div>
</template>

<style scoped>
.flow-board {
  background-image: radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.09) 1px, transparent 0);
  background-size: 12px 12px;
}
.stage {
  animation: lit var(--t) linear infinite;
  animation-delay: var(--d);
}
@keyframes lit {
  0% { border-color: #fff; color: #000; background: #fff; }
  14% { border-color: #fff; color: #000; background: #fff; }
  22%, 100% { border-color: #404040; color: #e5e5e5; background: transparent; }
}
.dot {
  position: absolute;
  left: 0;
  top: 50%;
  width: 5px;
  height: 5px;
  margin-top: -2.5px;
  border-radius: 9999px;
  background: #fff;
  box-shadow: 0 0 6px #fff;
  opacity: 0;
  animation: hop var(--t) linear infinite;
  animation-delay: var(--d);
}
@keyframes hop {
  0% { left: 0; opacity: 1; }
  6% { left: calc(100% - 5px); opacity: 1; }
  7%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .stage, .dot { animation: none; }
}
</style>
