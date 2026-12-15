<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import { stages } from '../../data/journey'
</script>

<template>
  <div>
    <SectionHeading
      kicker="How I learn"
      title="Self-taught first, then every course turned into something I shipped."
      intro="Each stage below is what I picked up and what I built with it."
    />
    <ol class="relative md:ml-[25%]">
      <li v-for="(s, i) in stages" :key="s.short" v-reveal="(i % 3) * 60" class="relative border-l border-rule pb-10 pl-8 last:pb-0">
        <span class="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full" :class="i === stages.length - 1 ? 'bg-copper' : 'bg-rule'" aria-hidden="true"></span>
        <p class="text-[14px] text-muted">{{ s.period }}</p>
        <h3 class="display mt-1 text-xl text-ink md:text-2xl">{{ s.title }}</h3>
        <p class="mt-2 max-w-2xl text-[16px] leading-relaxed text-ink-2">{{ s.description }}</p>
        <p v-if="s.learned.length" class="mt-2 text-[14px] text-muted">{{ s.learned.map((t) => t.name).join(', ') }}</p>
      </li>
    </ol>
  </div>
</template>
