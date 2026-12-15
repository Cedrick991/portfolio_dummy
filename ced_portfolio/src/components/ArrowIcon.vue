<script setup lang="ts">
defineProps<{ external?: boolean }>()
</script>

<template>
  <svg
    class="h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out"
    :class="external ? 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5' : 'group-hover:translate-x-1'"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path v-if="external" stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8" />
    <path v-else stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
</template>
