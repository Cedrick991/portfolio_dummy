<script setup lang="ts">
defineProps<{
  kicker?: string
  title: string
  intro?: string
  dark?: boolean
}>()
</script>

<template>
  <header v-reveal class="mb-12 grid gap-4 md:mb-16 md:grid-cols-12 md:gap-8">
    <p v-if="kicker" class="text-sm md:col-span-3 md:pt-3" :class="dark ? 'text-[#c98a6c]' : 'text-copper'">{{ kicker }}</p>
    <div class="flex flex-col gap-4" :class="kicker ? 'md:col-span-9' : 'md:col-span-12'">
      <h2 class="display text-[2.1rem] leading-[1.08] md:text-5xl" :class="dark ? 'text-paper' : 'text-ink'">{{ title }}</h2>
      <p v-if="intro" class="max-w-2xl text-[17px] leading-relaxed" :class="dark ? 'text-[#b9b0a2]' : 'text-ink-2'">{{ intro }}</p>
      <slot />
    </div>
  </header>
</template>
