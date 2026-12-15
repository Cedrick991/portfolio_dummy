<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Project } from '../data/projects'
import { mailto } from '../data/profile'
import TechChip from './TechChip.vue'
import ArrowIcon from './ArrowIcon.vue'
import ProjectFlow from './ProjectFlow.vue'
import { flows } from '../data/flows'

const props = withDefaults(defineProps<{ project: Project; featured?: boolean }>(), { featured: false })

// Long highlight lists stay short until the visitor asks for more.
// Featured cards show four points first, the rest show one.
const expanded = ref(false)
const limit = computed(() => (props.featured ? 4 : 1))
const visibleHighlights = computed(() =>
  expanded.value ? props.project.highlights : props.project.highlights.slice(0, limit.value)
)
const hiddenCount = computed(() => props.project.highlights.length - visibleHighlights.value.length)
const stages = computed(() => flows[props.project.id] ?? [])
const hasPublicLink = computed(() => Boolean(props.project.demo || props.project.repo))
</script>

<template>
  <article
    class="group/card relative flex h-full flex-col gap-5 bg-white p-6 md:p-8 transition-colors duration-300 hover:bg-gray-50"
  >
    <!-- Top line grows in on hover: a quiet sign the card is interactive. -->
    <span
      class="pointer-events-none absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-500 ease-out group-hover/card:scale-x-100"
      aria-hidden="true"
    ></span>

    <ProjectFlow
      v-if="stages.length"
      :stages="stages"
      :category="project.categories[0]!"
      :large="featured"
      class="-mx-6 -mt-6 md:-mx-8 md:-mt-8"
    />

    <div class="flex flex-col gap-2">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold uppercase tracking-widest text-gray-500">
        <span>{{ project.kind }}</span>
        <span v-if="project.status" class="text-black">· {{ project.status }}</span>
      </div>
      <h3 class="font-serif text-black leading-tight" :class="featured ? 'text-2xl md:text-[1.75rem]' : 'text-xl md:text-2xl'">
        {{ project.title }}
      </h3>
      <p class="text-[14px] leading-relaxed text-gray-600">{{ project.summary }}</p>
    </div>

    <ul v-if="visibleHighlights.length" class="flex flex-col gap-2">
      <li
        v-for="point in visibleHighlights"
        :key="point"
        class="relative pl-4 text-[13px] leading-relaxed text-gray-500 before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2 before:bg-gray-400"
      >
        {{ point }}
      </li>
    </ul>
    <button
      v-if="hiddenCount > 0 || (expanded && project.highlights.length > limit)"
      type="button"
      class="-mt-2 self-start min-h-[36px] text-[10px] font-bold uppercase tracking-widest text-gray-500 underline decoration-gray-300 underline-offset-4 hover:text-black hover:decoration-black transition-colors"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      {{ expanded ? 'Show less' : `Show ${hiddenCount} more` }}
    </button>

    <ul class="mt-auto flex flex-wrap gap-1.5" aria-label="Built with">
      <TechChip v-for="item in project.tech" :key="item.name" :item="item" />
    </ul>

    <div class="flex flex-wrap gap-2">
      <a
        v-if="project.demo"
        :href="project.demo.href"
        target="_blank"
        rel="noopener noreferrer"
        class="group inline-flex flex-1 items-center justify-between gap-3 min-h-[44px] px-4 border border-black bg-black text-[10px] font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors duration-300"
      >
        <span>{{ project.demo.label }}<span class="sr-only">: {{ project.title }}, opens in a new tab</span></span>
        <ArrowIcon external />
      </a>
      <a
        v-if="project.repo"
        :href="project.repo.href"
        target="_blank"
        rel="noopener noreferrer"
        class="group inline-flex flex-1 items-center justify-between gap-3 min-h-[44px] px-4 border border-gray-300 bg-white text-[10px] font-bold uppercase tracking-widest text-gray-700 hover:border-black hover:bg-black hover:text-white transition-colors duration-300"
      >
        <span>{{ project.repo.label }}<span class="sr-only">: {{ project.title }} on GitHub, opens in a new tab</span></span>
        <ArrowIcon external />
      </a>
      <a
        v-if="!hasPublicLink"
        :href="mailto(`Source request: ${project.title}`)"
        class="group inline-flex flex-1 items-center justify-between gap-3 min-h-[44px] px-4 border border-dashed border-gray-300 bg-white text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:border-black hover:text-black transition-colors duration-300"
      >
        <span>Private · source on request<span class="sr-only">: {{ project.title }}</span></span>
        <ArrowIcon />
      </a>
    </div>
  </article>
</template>
