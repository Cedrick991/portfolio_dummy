<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  kicker?: string
  title: string
  intro?: string
  dark?: boolean
  // A phrase inside the title to set in the two-tone pixel style.
  highlight?: string
  // Workspace number shown before the path, like [3].
  index?: number
}>()

const parts = computed(() => {
  const h = props.highlight
  if (!h || !props.title.includes(h)) return [props.title, '', '']
  const at = props.title.indexOf(h)
  return [props.title.slice(0, at), h, props.title.slice(at + h.length)]
})
</script>

<template>
  <header v-reveal class="mb-10 md:mb-12">
    <p v-if="kicker" class="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-ink">
      <span v-if="index" class="chip is-ink !px-1.5 !py-0.5">{{ String(index).padStart(2, '0') }}</span>
      <span>{{ kicker }}</span>
      <span class="h-[2px] w-10 bg-ink" aria-hidden="true"></span>
    </p>
    <h2 class="display mt-4 max-w-3xl text-[1.85rem] text-ink sm:text-[2.3rem] md:text-[2.75rem]">
      {{ parts[0] }}<span v-if="parts[1]" class="grad-text">{{ parts[1] }}</span>{{ parts[2] }}<span class="cursor-block" aria-hidden="true"></span>
    </h2>
    <p v-if="intro" class="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-ink-2">{{ intro }}</p>
    <slot />
  </header>
</template>
