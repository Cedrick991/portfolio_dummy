<script setup lang="ts">
import type { Tech } from '../data/logos'

withDefaults(defineProps<{ item: Tech; size?: 'sm' | 'md' }>(), { size: 'sm' })
</script>

<template>
  <li
    class="inline-flex items-center gap-1.5 border border-gray-200 bg-white text-gray-600 font-bold uppercase tracking-wider"
    :class="size === 'sm' ? 'px-2 py-1 text-[9px]' : 'px-3 py-1.5 text-[11px]'"
  >
    <img
      v-if="item.logo"
      :src="item.logo"
      alt=""
      loading="lazy"
      decoding="async"
      class="object-contain"
      :class="size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'"
    />
    {{ item.name }}
  </li>
</template>
