<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLightbox } from '../../composables/useLightbox'
import type { Media } from './Thumb.vue'

// A project's pictures and clips in one viewer: a large main view with the
// whole picture shown (never cropped), and a strip of thumbnails to switch.
// Tapping a picture opens it full screen. Clips play inline, muted.
const props = defineProps<{ items: Media[]; ratio?: string }>()
const { open } = useLightbox()

const index = ref(0)
const current = computed(() => props.items[index.value] ?? props.items[0]!)
const go = (step: number) => {
  const n = props.items.length
  index.value = (index.value + step + n) % n
}
</script>

<template>
  <div>
    <div class="relative overflow-hidden rounded-xl bg-[#0f1115]" :class="ratio ?? 'aspect-[16/10]'">
      <video
        v-if="current.video"
        :key="current.video"
        :src="current.video"
        :poster="current.src"
        :aria-label="current.alt"
        class="absolute inset-0 h-full w-full object-contain"
        controls
        muted
        loop
        playsinline
        preload="none"
      ></video>
      <button
        v-else
        type="button"
        class="absolute inset-0 h-full w-full cursor-zoom-in"
        :aria-label="`View full size: ${current.alt}`"
        @click="open({ src: current.src, alt: current.alt, caption: current.caption }, $event)"
      >
        <img :key="current.src" :src="current.src" :alt="current.alt" loading="lazy" decoding="async" class="fade-in h-full w-full object-contain" />
      </button>

      <template v-if="items.length > 1">
        <button type="button" class="nav-btn left-2" aria-label="Previous picture" @click="go(-1)">‹</button>
        <button type="button" class="nav-btn right-2" aria-label="Next picture" @click="go(1)">›</button>
        <span class="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[12px] font-medium text-white">{{ index + 1 }} / {{ items.length }}</span>
      </template>
    </div>

    <p v-if="current.caption" class="mt-2 min-h-[1.5em] text-[13.5px] text-muted">{{ current.caption }}</p>

    <div v-if="items.length > 1" class="mt-2 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Pictures">
      <button
        v-for="(m, i) in items"
        :key="m.src"
        type="button"
        role="tab"
        :aria-selected="i === index"
        :aria-label="m.alt"
        class="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all sm:h-16 sm:w-24"
        :class="i === index ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'"
        @click="index = i"
      >
        <img :src="m.src" alt="" loading="lazy" decoding="async" class="h-full w-full object-cover" />
        <span v-if="m.video" class="absolute inset-0 flex items-center justify-center text-[12px] text-white" aria-hidden="true"><span class="rounded-full bg-black/60 px-1.5">▶</span></span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  height: 36px;
  width: 36px;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.9);
  color: #16181d;
  font-size: 22px;
  line-height: 1;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.25);
}
.nav-btn:hover { background: #fff; }
.fade-in { animation: fade 0.25s ease both; }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .fade-in { animation: none; } }
</style>
