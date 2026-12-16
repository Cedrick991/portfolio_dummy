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
const path = computed(() => (props.kicker ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))
</script>

<template>
  <header v-reveal class="mb-10 md:mb-12">
    <p v-if="kicker" class="flex items-center gap-2 font-mono text-[13px] font-bold">
      <span v-if="index" class="bg-[#7aa2f7] px-1.5 text-[#16161e]">{{ index }}</span>
      <span class="text-[#9ece6a]">~/{{ path }}</span>
      <span class="text-[#565f89]">$</span>
    </p>
    <h2 class="display mt-4 max-w-3xl text-[1.75rem] text-[#c0caf5] sm:text-[2.2rem] md:text-[2.6rem]">
      {{ parts[0] }}<span v-if="parts[1]" class="grad-text">{{ parts[1] }}</span>{{ parts[2] }}
    </h2>
    <p v-if="intro" class="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-[#a9b1d6]">{{ intro }}</p>
    <slot />
  </header>
</template>
