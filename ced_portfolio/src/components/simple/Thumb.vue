<script setup lang="ts">
import { useLightbox } from '../../composables/useLightbox'

// A small picture or clip you can tap to see full size. Clips show their
// still frame with a play mark, and only play in the viewer, so the page
// stays calm.
export interface Media {
  src: string
  alt: string
  caption?: string
  video?: string
}

defineProps<{ item: Media; ratio?: string; fit?: 'cover' | 'contain' }>()
const { open } = useLightbox()
</script>

<template>
  <button
    type="button"
    class="zoom-btn group relative overflow-hidden rounded-lg border border-rule bg-paper-2"
    :aria-label="`${item.video ? 'Play' : 'View larger'}: ${item.alt}`"
    @click="open({ src: item.src, alt: item.alt, caption: item.caption, video: item.video }, $event)"
  >
    <img
      :src="item.src"
      :alt="item.alt"
      loading="lazy"
      decoding="async"
      class="w-full transition-transform duration-300 group-hover:scale-[1.02]"
      :class="[ratio ?? 'aspect-[4/3]', fit === 'contain' ? 'object-contain' : 'object-cover']"
    />
    <span v-if="item.video" class="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <span class="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 pl-0.5 text-[15px] text-white">▶</span>
    </span>
  </button>
</template>
