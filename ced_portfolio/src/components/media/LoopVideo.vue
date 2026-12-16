<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// A short, silent clip that plays only while it is on screen.
// Visitors who prefer reduced motion get the still frame and normal controls.
const props = defineProps<{ src: string; poster: string; label: string; width: number; height: number }>()

const el = ref<HTMLVideoElement | null>(null)
const reduced = ref(false)
let io: IntersectionObserver | null = null

onMounted(() => {
  reduced.value = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const v = el.value
  if (!v || reduced.value || !('IntersectionObserver' in window)) return
  io = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) v.play().catch(() => {})
      else v.pause()
    },
    { threshold: 0.35 }
  )
  io.observe(v)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <video
    ref="el"
    :src="props.src"
    :poster="props.poster"
    :width="props.width"
    :height="props.height"
    :aria-label="props.label"
    :controls="reduced"
    muted
    loop
    playsinline
    preload="none"
  ></video>
</template>
