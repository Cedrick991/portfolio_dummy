<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeading from '../SectionHeading.vue'
import LatestRepos from './LatestRepos.vue'
import { categories, practiceRepos, projects, type Category } from '../../data/projects'

// The four case studies above are left out of this list.
const shownAbove = ['ced-agency', 'cedlms', 'line-follower', 'dsp-study-lab']
const rest = projects.filter((p) => !shownAbove.includes(p.id))

const filter = ref<Category | 'All'>('All')
const visible = computed(() => (filter.value === 'All' ? rest : rest.filter((p) => p.categories.includes(filter.value as Category))))
const count = (c: Category) => rest.filter((p) => p.categories.includes(c)).length
const options = computed(() => [
  { value: 'All' as const, label: 'All', n: rest.length },
  ...categories.map((c) => ({ value: c, label: c, n: count(c) })).filter((o) => o.n > 0)
])

const showPractice = ref(false)
</script>

<template>
  <div>
    <SectionHeading
      kicker="More projects"
      title="Everything else I've built."
      intro="Robots, drones, mobile apps, fine-tuned models and client sites. Pick a kind of work to narrow the list."
    />

    <div class="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
      <button
        v-for="o in options"
        :key="o.value"
        type="button"
        class="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-[15px] transition-colors"
        :class="filter === o.value ? 'border-ink bg-ink text-paper' : 'border-rule text-ink-2 hover:border-ink'"
        :aria-pressed="filter === o.value"
        @click="filter = o.value"
      >{{ o.label }} <span class="text-[13px] opacity-60">{{ o.n }}</span></button>
    </div>

    <ul class="border-t border-rule">
      <li
        v-for="p in visible"
        :key="p.id"
        class="grid gap-2 border-b border-rule py-6 md:grid-cols-12 md:gap-8"
      >
        <div class="md:col-span-4">
          <h3 class="display text-[1.45rem] leading-tight text-ink">{{ p.title }}</h3>
          <p class="mt-1 text-[14px] text-muted">{{ p.kind }}<template v-if="p.status"> · {{ p.status }}</template></p>
        </div>
        <div class="md:col-span-6">
          <p class="text-[16px] leading-relaxed text-ink-2">{{ p.summary }}</p>
          <p v-if="p.highlights[0]" class="mt-2 text-[15px] leading-relaxed text-muted">{{ p.highlights[0] }}</p>
          <p class="mt-3 text-[14px] text-muted">{{ p.tech.map((t) => t.name).join(', ') }}</p>
        </div>
        <div class="flex gap-5 text-[15px] md:col-span-2 md:flex-col md:items-end md:gap-1 md:text-right">
          <a v-if="p.demo" :href="p.demo.href" target="_blank" rel="noopener noreferrer" class="link inline-flex min-h-[40px] items-center text-ink">{{ p.demo.label }}<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
          <a v-if="p.repo" :href="p.repo.href" target="_blank" rel="noopener noreferrer" class="link inline-flex min-h-[40px] items-center text-ink">{{ p.repo.label }}<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
          <span v-if="!p.demo && !p.repo" class="text-[14px] text-muted md:pt-2">Private code</span>
        </div>
      </li>
    </ul>

    <LatestRepos class="mt-20" />

    <div class="mt-16">
      <button
        type="button"
        class="link inline-flex min-h-[44px] items-center text-[16px] text-ink"
        :aria-expanded="showPractice"
        aria-controls="practice-list"
        @click="showPractice = !showPractice"
      >{{ showPractice ? 'Hide' : 'Show' }} {{ practiceRepos.length }} smaller builds and coursework</button>
      <ul v-show="showPractice" id="practice-list" class="mt-4 grid gap-x-10 border-t border-rule sm:grid-cols-2">
        <li v-for="r in practiceRepos" :key="r.repo" class="border-b border-rule py-4">
          <a :href="`https://github.com/Cedrick991/${r.repo}`" target="_blank" rel="noopener noreferrer" class="link text-[16px] text-ink">{{ r.title }}<span class="sr-only">, opens in a new tab</span></a>
          <p class="mt-1 text-[14px] text-muted">{{ r.note }} {{ r.tags.join(', ') }}.</p>
        </li>
      </ul>
    </div>
  </div>
</template>
