<script setup lang="ts">
import { computed, ref } from 'vue'
import { categories, practiceRepos, projects, type Category } from '../../data/projects'
import SectionHeading from '../SectionHeading.vue'
import ProjectCard from '../ProjectCard.vue'
import ArrowIcon from '../ArrowIcon.vue'

type Filter = 'All' | Category

const filters: Filter[] = ['All', ...categories]
const active = ref<Filter>('All')

const featured = projects.filter((p) => p.featured)
const others = projects.filter((p) => !p.featured)

const counts = computed(() => {
  const map = new Map<Filter, number>([['All', others.length]])
  for (const c of categories) map.set(c, others.filter((p) => p.categories.includes(c)).length)
  return map
})

const visible = computed(() =>
  active.value === 'All' ? others : others.filter((p) => p.categories.includes(active.value as Category))
)
</script>

<template>
  <div class="flex flex-col">
    <SectionHeading
      eyebrow="Selected work"
      title="Projects"
      intro="AI systems, full-stack apps and hardware I have designed and shipped. Live links and public code are marked; private repos can be walked through on request."
    />

    <!-- Featured -->
    <div class="mb-16 flex flex-col gap-4">
      <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500">Featured</span>
      <ul class="grid grid-cols-1 lg:grid-cols-3 gap-px border border-gray-200 bg-gray-200">
        <li v-for="(project, i) in featured" :key="project.id" v-reveal="i * 90" class="flex">
          <ProjectCard :project="project" featured class="w-full" />
        </li>
      </ul>
    </div>

    <!-- All other projects, filterable -->
    <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-gray-300 pb-6 mb-8">
      <h3 v-reveal class="text-2xl font-serif text-black">More projects</h3>
      <div class="-mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto no-scrollbar">
        <div class="flex gap-2 w-max md:w-auto md:flex-wrap md:justify-end" role="group" aria-label="Filter projects">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            :aria-pressed="active === filter"
            class="inline-flex items-center gap-2 px-4 min-h-[44px] text-[10px] font-bold uppercase tracking-widest border transition-colors duration-300"
            :class="active === filter
              ? 'bg-black text-white border-black'
              : 'bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black'"
            @click="active = filter"
          >
            {{ filter }}
            <span class="tabular-nums" :class="active === filter ? 'text-gray-400' : 'text-gray-300'">{{ counts.get(filter) }}</span>
          </button>
        </div>
      </div>
    </div>

    <p class="sr-only" aria-live="polite">{{ visible.length }} projects shown</p>

    <TransitionGroup
      tag="ul"
      name="card"
      class="relative grid grid-cols-1 md:grid-cols-2 gap-px border border-gray-200 bg-gray-200"
    >
      <li v-for="project in visible" :key="project.id" class="flex bg-white">
        <ProjectCard :project="project" class="w-full" />
      </li>
    </TransitionGroup>

    <!-- Practice and smaller repos -->
    <div class="mt-16 flex flex-col gap-4">
      <div v-reveal class="flex flex-col gap-2">
        <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500">Practice and smaller builds</span>
        <p class="max-w-2xl text-[14px] leading-relaxed text-gray-500">
          Coursework and experiments, from my first C++ console app to Rust practice. Every one of these opens a public repo.
        </p>
      </div>
      <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200">
        <li v-for="(repo, i) in practiceRepos" :key="repo.repo" v-reveal="(i % 3) * 60" class="border-r border-b border-gray-200">
          <a
            :href="`https://github.com/Cedrick991/${repo.repo}`"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex h-full flex-col gap-2 p-5 bg-white hover:bg-gray-50 transition-colors duration-300"
          >
            <span class="flex items-start justify-between gap-3">
              <span class="font-serif text-lg text-black leading-snug">{{ repo.title }}</span>
              <span class="mt-1 text-gray-400 group-hover:text-black transition-colors"><ArrowIcon external /></span>
            </span>
            <span class="text-[13px] leading-relaxed text-gray-500">{{ repo.note }}</span>
            <span class="mt-auto pt-1 text-[9px] font-bold uppercase tracking-widest text-gray-400">{{ repo.tags.join(' · ') }}</span>
            <span class="sr-only">Opens on GitHub in a new tab</span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.card-enter-active,
.card-leave-active {
  transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.card-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.card-leave-to {
  opacity: 0;
}
/* Leaving cards are taken out of the grid at once, so the others don't jump twice. */
.card-leave-active {
  position: absolute;
  visibility: hidden;
}
.card-move {
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
</style>
