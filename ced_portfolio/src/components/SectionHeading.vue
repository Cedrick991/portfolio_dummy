<script setup lang="ts">
defineProps<{
  kicker?: string
  title: string
  intro?: string
  dark?: boolean
}>()
</script>

<template>
  <header v-reveal class="mb-10 md:mb-14">
    <p v-if="kicker" class="text-[13px] font-semibold uppercase tracking-[0.12em]" :class="dark ? 'text-[#93c5fd]' : 'text-accent'">{{ kicker }}</p>
    <h2 class="display mt-3 max-w-3xl text-[2rem] leading-[1.1] md:text-[2.75rem]" :class="dark ? 'text-paper' : 'text-ink'">{{ title }}</h2>
    <p v-if="intro" class="mt-5 max-w-2xl text-[17px] leading-relaxed" :class="dark ? 'text-[#cbd5e1]' : 'text-ink-2'">{{ intro }}</p>
    <slot />
  </header>
</template>
