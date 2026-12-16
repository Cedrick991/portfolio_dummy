<script setup lang="ts">
defineProps<{
  kicker?: string
  title: string
  intro?: string
  dark?: boolean
}>()
</script>

<template>
  <header v-reveal class="mb-12 md:mb-16">
    <p v-if="kicker" class="sticker" style="--s: -2deg">{{ kicker }}</p>
    <h2 class="display mt-6 max-w-4xl text-[2.4rem] leading-[1.02] md:text-[3.6rem]" :class="dark ? 'text-paper' : 'text-ink'">{{ title }}</h2>
    <p v-if="intro" class="mt-5 max-w-2xl text-[17px] leading-relaxed" :class="dark ? 'text-[#b9b0a2]' : 'text-ink-2'">{{ intro }}</p>
    <slot />
  </header>
</template>
