<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeading from '../SectionHeading.vue'
import LatestRepos from './LatestRepos.vue'
import LoopVideo from '../media/LoopVideo.vue'
import { categories, practiceRepos, projects, type Category } from '../../data/projects'
import tomatoCad from '../../assets/work/tomato-cad.webp'
import distill from '../../assets/work/distill-terminal.webp'
import pulsePcb from '../../assets/work/pulse-pcb.webp'
import droneBench from '../../assets/work/drone-bench.webp'

// The case studies above are left out of this list.
const shownAbove = ['ced-agency', 'cedlms', 'line-follower', 'dsp-study-lab', 'sinagtala', 'drone-view']

// Real pictures for the projects that have them. The rest stay as text rows.
const media: Record<string, { src: string; alt: string; w: number; h: number; video?: string }> = {
  pulse: { src: pulsePcb, alt: 'Render of the Pulse v4 energy-monitor circuit board', w: 866, h: 586 },
  'tomato-scanner': { src: tomatoCad, alt: 'Exploded CAD drawing of the tomato scanner enclosure', w: 1000, h: 1189 },
  'paper-plastic': { src: '/media/bottle-classifier.webp', video: '/media/bottle-classifier.mp4', alt: 'Clip of the model labelling a plastic bottle live from a webcam', w: 480, h: 854 },
  'qwen-distill': { src: distill, alt: 'Terminal running the distillation script', w: 1400, h: 1050 },
  'esp32-fc': { src: droneBench, alt: 'The Sinagtala drone, which flies on this firmware, on the bench', w: 576, h: 1024 }
}

const rest = projects.filter((p) => !shownAbove.includes(p.id))
rest.sort((a, b) => Number(b.id in media) - Number(a.id in media))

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
      highlight="I've built."
      :index="5"
      intro="Robots, drones, mobile apps, fine-tuned models and client sites. Pick a kind of work to narrow the list."
    />

    <div class="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
      <button
        v-for="o in options"
        :key="o.value"
        type="button"
        class="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 text-[15px] font-medium transition-colors"
        :class="filter === o.value ? 'border-accent bg-accent text-paper' : 'border-rule bg-card text-ink-2 hover:border-ink'"
        :aria-pressed="filter === o.value"
        @click="filter = o.value"
      >{{ o.label }} <span class="text-[13px] opacity-60">{{ o.n }}</span></button>
    </div>

    <TransitionGroup tag="ul" name="card" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="p in visible"
        :id="p.id"
        :key="p.id"
        class="ring-glow group relative flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-rule bg-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-30px_rgba(122,162,247,0.45)]"
      >
        <div v-if="media[p.id]" class="relative aspect-[4/3] overflow-hidden border-b border-rule bg-paper-2">
          <LoopVideo v-if="media[p.id]!.video" :src="media[p.id]!.video!" :poster="media[p.id]!.src" :label="media[p.id]!.alt" :width="media[p.id]!.w" :height="media[p.id]!.h" class="h-full w-full object-cover" />
          <img v-else :src="media[p.id]!.src" :alt="media[p.id]!.alt" :width="media[p.id]!.w" :height="media[p.id]!.h" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
        </div>
        <div v-else class="relative flex aspect-[4/3] items-end overflow-hidden border-b border-rule bg-night p-5" aria-hidden="true">
          <span class="bg-grid-dark absolute inset-0"></span>
          <span class="glow -right-10 -top-10 h-40 w-40 bg-[#7aa2f7]/50 transition-transform duration-700 group-hover:scale-125"></span>
          <span class="glow -bottom-16 left-0 h-32 w-32 bg-[#7dcfff]/30"></span>
          <span class="display grad-text-light relative text-[2.2rem] leading-[1]">{{ p.title }}</span>
          <span class="absolute right-4 top-4 font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#a9b1d6]">{{ p.categories.join(' · ') }}</span>
        </div>
        <span v-if="p.status" class="sticker absolute left-3 top-3 !bg-[#16161e] border-2 border-[#3b4261]">{{ p.status }}</span>

        <div class="flex flex-1 flex-col p-5">
          <p class="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">{{ p.kind }}</p>
          <h3 class="display mt-1.5 text-[1.35rem] leading-tight text-ink">{{ p.title }}</h3>
          <p class="mt-2 text-[15.5px] leading-relaxed text-ink-2">{{ p.summary }}</p>
          <p v-if="p.highlights[0]" class="mt-2 text-[14.5px] leading-relaxed text-muted">{{ p.highlights[0] }}</p>
          <p class="mt-4 flex flex-wrap gap-1.5">
            <span v-for="t in p.tech" :key="t.name" class="rounded-md border border-rule bg-paper-2 px-2 py-0.5 text-[12.5px] text-ink-2">{{ t.name }}</span>
          </p>
          <div class="mt-auto flex flex-wrap gap-4 pt-5 text-[15px]">
            <a v-if="p.demo" :href="p.demo.href" target="_blank" rel="noopener noreferrer" class="link inline-flex min-h-[40px] items-center font-semibold text-ink">{{ p.demo.label }} ↗<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
            <a v-if="p.repo" :href="p.repo.href" target="_blank" rel="noopener noreferrer" class="link inline-flex min-h-[40px] items-center font-semibold text-ink">{{ p.repo.label }} ↗<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
            <span v-if="!p.demo && !p.repo" class="inline-flex min-h-[40px] items-center text-[14px] text-muted">Private code</span>
          </div>
        </div>
      </li>
    </TransitionGroup>

    <LatestRepos class="mt-24" />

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

<style scoped>
.card-enter-active, .card-leave-active { transition: opacity 0.3s, transform 0.3s; }
.card-enter-from, .card-leave-to { opacity: 0; transform: translateY(10px) scale(0.98); }
.card-leave-active { position: absolute; }
.card-move { transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
</style>
