<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLightbox } from '../../composables/useLightbox'
import type { Media } from './Thumb.vue'

// A project's pictures held like a hand of playing cards. The picture being
// viewed is pulled up out of the middle of the fan, larger and straight; the
// rest fan out behind it, tilted. Tap a side card (or swipe, or use the
// arrows) to pull it to the middle. Tap the middle card to see it full size.
// Clips play inside the middle card.
const props = defineProps<{ items: Media[] }>()
const { open } = useLightbox()

const index = ref(0)
const n = computed(() => props.items.length)
const current = computed(() => props.items[index.value] ?? props.items[0]!)
const go = (step: number) => { index.value = (index.value + step + n.value) % n.value }

// Where each card sits in the fan, measured from the middle one. The others
// wrap around so the fan always spreads evenly to both sides.
const offsetOf = (i: number) => {
  const half = Math.floor(n.value / 2)
  return ((i - index.value + n.value + half) % n.value) - half
}
const cardStyle = (i: number) => {
  const off = offsetOf(i)
  const d = Math.abs(off)
  if (off === 0) return { transform: 'translate(-50%, -14px) rotate(0deg) scale(1)', zIndex: 50 }
  return {
    transform: `translate(calc(-50% + ${off * 22}%), ${d * 12}px) rotate(${off * 8}deg) scale(${1 - Math.min(d, 3) * 0.08})`,
    zIndex: 50 - d,
    opacity: d > 3 ? 0 : 1,
    pointerEvents: d > 3 ? ('none' as const) : undefined
  }
}

const tap = (i: number, e: MouseEvent) => {
  if (i !== index.value) { index.value = i; return }
  const m = props.items[i]!
  if (!m.video) open({ src: m.src, alt: m.alt, caption: m.caption }, e)
}

// Swipe left or right on a phone.
let startX = 0
const onDown = (e: PointerEvent) => { startX = e.clientX }
const onUp = (e: PointerEvent) => {
  const dx = e.clientX - startX
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
}
</script>

<template>
  <div>
    <div class="fan relative mx-auto h-[290px] select-none sm:h-[400px] lg:h-[440px]" @pointerdown="onDown" @pointerup="onUp">
      <div
        v-for="(m, i) in items"
        :key="m.src + i"
        class="card"
        :class="{ 'is-up': i === index }"
        :style="cardStyle(i)"
      >
        <video
          v-if="m.video && i === index"
          :src="m.video"
          :poster="m.src"
          :aria-label="m.alt"
          class="h-full w-full rounded-[10px] bg-[#0f1115] object-contain"
          controls
          muted
          loop
          playsinline
          preload="none"
        ></video>
        <button
          v-else
          type="button"
          class="relative block h-full w-full overflow-hidden rounded-[10px] bg-[#0f1115]"
          :class="i === index ? 'cursor-zoom-in' : 'cursor-pointer'"
          :aria-label="i === index ? `View full size: ${m.alt}` : `Show picture: ${m.alt}`"
          @click="tap(i, $event)"
        >
          <img :src="m.src" :alt="i === index ? m.alt : ''" loading="lazy" decoding="async" draggable="false" class="h-full w-full" :class="i === index ? 'object-contain' : 'object-cover'" />
          <span v-if="m.video" class="absolute inset-0 flex items-center justify-center" aria-hidden="true"><span class="rounded-full bg-black/60 px-2.5 py-1 text-[13px] text-white">▶</span></span>
        </button>
      </div>
    </div>

    <!-- The small description of the picture being viewed. -->
    <div class="mt-2 flex items-center justify-center gap-3">
      <button v-if="n > 1" type="button" class="nav-btn" aria-label="Previous picture" @click="go(-1)">‹</button>
      <p class="min-h-[2.6em] max-w-[34ch] text-center text-[13.5px] leading-snug text-ink-2" aria-live="polite">
        <span class="font-semibold text-ink">{{ index + 1 }} / {{ n }}</span>
        <span class="mx-1.5 text-muted">·</span>{{ current.caption ?? current.alt }}
      </p>
      <button v-if="n > 1" type="button" class="nav-btn" aria-label="Next picture" @click="go(1)">›</button>
    </div>
  </div>
</template>

<style scoped>
.card {
  position: absolute;
  left: 50%;
  top: 24px;
  width: min(62%, 420px);
  height: calc(100% - 76px);
  padding: 6px;
  border-radius: 16px;
  background: #fff;
  border: 1px solid #e4e7ec;
  box-shadow: 0 6px 18px rgb(16 24 40 / 0.12);
  transform-origin: 50% 110%;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s, box-shadow 0.3s;
}
.card.is-up {
  box-shadow: 0 22px 48px rgb(16 24 40 / 0.28);
  border-color: #c7d7fe;
}
.card:not(.is-up):hover { filter: brightness(1.04); }
.nav-btn {
  display: flex;
  height: 34px;
  width: 34px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid #e4e7ec;
  background: #fff;
  color: #16181d;
  font-size: 20px;
  line-height: 1;
}
.nav-btn:hover { border-color: #1d4ed8; color: #1d4ed8; }
@media (prefers-reduced-motion: reduce) { .card { transition: none; } }
</style>
