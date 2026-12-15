<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  intro?: string
}>()
</script>

<template>
  <header v-reveal class="flex flex-col gap-3 border-b border-gray-300 pb-8 mb-10">
    <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500">{{ eyebrow }}</span>
    <h2 class="text-4xl md:text-[2.75rem] font-serif text-black leading-tight">{{ title }}</h2>
    <p v-if="intro" class="max-w-2xl text-[15px] leading-relaxed text-gray-600">{{ intro }}</p>
    <slot />
  </header>
</template>
