<script setup lang="ts">
// "View" badge on anything that opens full size. Small pictures get the
// icon-only version so the label never covers what it labels.
defineProps<{ compact?: boolean }>()
</script>

<template>
  <span
    v-if="compact"
    class="pointer-events-none absolute bottom-1.5 right-1.5 z-10 inline-flex h-6 w-6 items-center justify-center border-2 border-ink bg-card font-mono text-[12px] font-bold leading-none text-ink shadow-[1px_1px_0_0_#1f1a17]"
    aria-hidden="true"
  >⤢</span>
  <span
    v-else
    class="pointer-events-none absolute bottom-2 right-2 z-10 inline-flex items-center gap-1 border-2 border-ink bg-card px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-ink shadow-[2px_2px_0_0_#1f1a17]"
    aria-hidden="true"
  >⤢ View</span>
</template>
