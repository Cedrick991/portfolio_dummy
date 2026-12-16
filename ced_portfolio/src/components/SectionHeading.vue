<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  kicker?: string
  title: string
  intro?: string
  dark?: boolean
  // A phrase inside the title to set in the blue gradient.
  highlight?: string
  // Section number shown before the kicker, like 01.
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
  <header v-reveal class="mb-10 md:mb-14">
    <p v-if="kicker" class="flex items-center gap-3 font-mono text-[12.5px] font-semibold uppercase tracking-[0.16em]" :class="dark ? 'text-[#67e8f9]' : 'text-accent'">
      <span v-if="index" class="tabular-nums opacity-70">{{ String(index).padStart(2, '0') }}</span>
      <span class="h-px w-8 bg-gradient-to-r from-[#2563eb] to-[#22d3ee]" aria-hidden="true"></span>
      {{ kicker }}
    </p>
    <h2 class="display mt-4 max-w-3xl text-[2.1rem] leading-[1.06] tracking-[-0.03em] md:text-[3rem]" :class="dark ? 'text-white' : 'text-ink'">
      {{ parts[0] }}<span v-if="parts[1]" :class="dark ? 'grad-text-light' : 'grad-text'">{{ parts[1] }}</span>{{ parts[2] }}
    </h2>
    <p v-if="intro" class="mt-5 max-w-2xl text-[17px] leading-relaxed" :class="dark ? 'text-[#cbd5e1]' : 'text-ink-2'">{{ intro }}</p>
    <slot />
  </header>
</template>
