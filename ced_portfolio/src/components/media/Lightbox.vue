<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useLightbox } from '../../composables/useLightbox'

const { current, close } = useLightbox()
const closeBtn = ref<HTMLButtonElement | null>(null)

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && current.value) close()
}
watch(current, async (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) {
    await nextTick()
    closeBtn.value?.focus()
  }
})
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Transition name="lb">
    <div
      v-if="current"
      class="fixed inset-0 z-[70] flex flex-col bg-[#1f1a17]/95 font-mono"
      role="dialog"
      aria-modal="true"
      :aria-label="current.alt"
      @click.self="close"
    >
      <div class="flex items-center justify-end p-3 sm:p-4">
        <button
          ref="closeBtn"
          type="button"
          class="inline-flex min-h-[44px] items-center border-2 border-card bg-card px-4 text-[13px] font-bold uppercase tracking-[0.05em] text-ink"
          @click="close"
        >Close ✕</button>
      </div>
      <div class="flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-6" @click.self="close">
        <video
          v-if="current.video"
          :key="current.video"
          :src="current.video"
          :poster="current.src"
          :aria-label="current.alt"
          class="max-h-full max-w-full border-2 border-card object-contain"
          controls
          autoplay
          muted
          loop
          playsinline
        ></video>
        <img v-else :src="current.src" :alt="current.alt" class="max-h-full max-w-full border-2 border-card object-contain" />
      </div>
      <p v-if="current.caption" class="mx-auto max-w-3xl px-4 pb-5 text-center text-[13px] leading-relaxed text-[#d9cfbd] sm:text-[14px]">{{ current.caption }}</p>
    </div>
  </Transition>
</template>

<style scoped>
.lb-enter-active, .lb-leave-active { transition: opacity 0.18s ease; }
.lb-enter-from, .lb-leave-to { opacity: 0; }
</style>
