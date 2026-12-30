<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLightbox } from '../../composables/useLightbox'
import type { Media } from './Thumb.vue'

// A project's pictures held like a hand of playing cards on a dark stage. The
// picture being viewed is pulled up out of the middle, large and sharp; the
// rest fan out behind it, tilted, dimmed and blurred so the eye stays on the
// one in front. Swipe left or right (or drag with a mouse) to deal the next
// card to the front. Tap the front card to see it full screen. Clips play
// inside the front card.
const props = defineProps<{ items: Media[] }>()
const { open } = useLightbox()

const index = ref(0)
const n = computed(() => props.items.length)
const current = computed(() => props.items[index.value] ?? props.items[0]!)
const go = (step: number) => { index.value = (index.value + step + n.value) % n.value }

// Where each card sits in the fan, measured from the front one. The others
// wrap around so the fan always spreads evenly to both sides.
const offsetOf = (i: number) => {
  const half = Math.floor(n.value / 2)
  return ((i - index.value + n.value + half) % n.value) - half
}
const drag = ref(0)
const cardStyle = (i: number) => {
  const off = offsetOf(i)
  const d = Math.abs(off)
  const pull = drag.value / 6
  if (off === 0) return { transform: `translate(calc(-50% + ${pull}px), -10px) rotate(${pull / 12}deg) scale(1)`, zIndex: 50 }
  return {
    transform: `translate(calc(-50% + ${off * 24}% + ${pull}px), ${d * 16}px) rotate(${off * 7}deg) scale(${1 - Math.min(d, 3) * 0.09})`,
    zIndex: 50 - d,
    opacity: d > 2 ? 0 : 1,
    pointerEvents: d > 2 ? ('none' as const) : undefined
  }
}

// Swipe or drag sideways to move through the hand.
let startX = 0
let startY = 0
let dragging = false
let moved = false
const onDown = (e: PointerEvent) => { startX = e.clientX; startY = e.clientY; dragging = true; moved = false }
let frame = 0
const onMove = (e: PointerEvent) => {
  if (!dragging) return
  const dx = e.clientX - startX
  if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - startY)) {
    moved = true
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => { drag.value = dx })
  }
}
const onUp = (e: PointerEvent) => {
  if (!dragging) return
  dragging = false
  cancelAnimationFrame(frame)
  const dx = e.clientX - startX
  drag.value = 0
  if (moved && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
}

const tap = (i: number, e: MouseEvent) => {
  if (moved) { moved = false; return }
  if (i !== index.value) { index.value = i; return }
  const m = props.items[i]!
  if (!m.video) open({ src: m.src, alt: m.alt, caption: m.caption }, e)
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') { go(1); e.preventDefault() }
  if (e.key === 'ArrowLeft') { go(-1); e.preventDefault() }
}
</script>

<template>
  <div>
    <div
      class="fan relative mx-auto h-[350px] select-none sm:h-[440px] lg:h-[540px]"
      role="region"
      aria-roledescription="carousel"
      :aria-label="`Pictures, ${n} in all. Swipe or use the arrow keys.`"
      tabindex="0"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
      @pointerleave="onUp"
      @keydown="onKey"
    >
      <div
        v-for="(m, i) in items"
        :key="m.src + i"
        class="card"
        :class="{ 'is-up': i === index, 'is-dragging': drag !== 0 }"
        :style="cardStyle(i)"
      >
        <video
          v-if="m.video && i === index"
          :src="m.video"
          :poster="m.src"
          :aria-label="m.alt"
          class="h-full w-full rounded-[12px] bg-[#10131a] object-contain"
          controls
          muted
          loop
          playsinline
          preload="none"
        ></video>
        <button
          v-else
          type="button"
          class="relative block h-full w-full overflow-hidden rounded-[12px] bg-[#10131a]"
          :class="i === index ? 'cursor-zoom-in' : 'cursor-pointer'"
          :aria-label="i === index ? `View full size: ${m.alt}` : `Show picture: ${m.alt}`"
          :tabindex="i === index ? 0 : -1"
          @click="tap(i, $event)"
        >
          <img :src="m.src" :alt="i === index ? m.alt : ''" loading="lazy" decoding="async" draggable="false" class="pointer-events-none h-full w-full" :class="i === index ? 'object-contain' : 'object-cover'" />
          <span v-if="m.video" class="absolute inset-0 flex items-center justify-center" aria-hidden="true"><span class="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[16px] text-black shadow-lg">▶</span></span>
        </button>
      </div>
    </div>

    <!-- The small description of the picture in front, and where it sits in the hand. -->
    <div class="mt-3 text-center">
      <div class="flex items-center justify-center gap-1.5" aria-hidden="true">
        <span v-for="(_, i) in items" :key="i" class="h-1.5 rounded-full transition-all duration-300" :class="i === index ? 'w-6 bg-[#7aa2ff]' : 'w-1.5 bg-white/30'"></span>
      </div>
      <p class="mx-auto mt-3 min-h-[2.6em] max-w-[40ch] text-[13.5px] leading-snug text-white/75" aria-live="polite">{{ current.caption ?? current.alt }}</p>
      <p v-if="n > 1" class="mt-1 text-[12px] uppercase tracking-[0.14em] text-white/40" aria-hidden="true">← Swipe →</p>
    </div>
  </div>
</template>

<style scoped>
.fan { touch-action: pan-y; outline: none; contain: layout paint; }
.fan:focus-visible { outline: 2px solid #7aa2ff; outline-offset: 6px; border-radius: 16px; }
/* Glass cards that blend into the dark band. Only transform and opacity
   animate, which phones can do smoothly; the side cards are dimmed by a
   plain overlay rather than a blur filter. */
.card {
  position: absolute;
  left: 50%;
  top: 22px;
  width: min(84%, 560px);
  height: calc(100% - 60px);
  padding: 6px;
  border-radius: 18px;
  background: rgb(255 255 255 / 0.07);
  border: 1px solid rgb(255 255 255 / 0.12);
  transform-origin: 50% 115%;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s;
  will-change: transform;
}
.card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: #0b0d12;
  opacity: 0.62;
  transition: opacity 0.3s;
  pointer-events: none;
}
.card.is-up {
  border-color: rgb(157 184 255 / 0.45);
  box-shadow: 0 24px 60px rgb(0 0 0 / 0.55), 0 0 50px rgb(77 124 255 / 0.22);
}
.card.is-up::after { opacity: 0; }
.card.is-dragging { transition: opacity 0.3s; }
@media (min-width: 1024px) { .card { width: min(64%, 600px); } }
@media (prefers-reduced-motion: reduce) { .card, .card::after { transition: none; } }
</style>
