<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeading from '../SectionHeading.vue'
import LatestRepos from './LatestRepos.vue'
import LoopVideo from '../media/LoopVideo.vue'
import ZoomBadge from '../media/ZoomBadge.vue'
import { useLightbox } from '../../composables/useLightbox'
import { categories, practiceRepos, projects, type Category } from '../../data/projects'
import plantModel from '../../assets/work/plant-model.webp'
import distill from '../../assets/work/distill-terminal.webp'
import pulsePcb from '../../assets/work/pulse-pcb.webp'
import atinaEnvelope from '../../assets/work/atina-envelope.webp'
import retailerHome from '../../assets/work/retailer-home.webp'
import simmerScreens from '../../assets/work/simmer-screens.webp'
import bsqScreens from '../../assets/work/bsq-desktop-phone.webp'

// The case studies above are left out of this list.
const shownAbove = ['ced-agency', 'cedlms', 'line-follower', 'dsp-study-lab', 'sinagtala', 'drone-view']

// Real pictures for the projects that have them. The rest show text only
// until I send a photo, so no card has an empty picture slot.
const media: Record<string, { src: string; alt: string; w: number; h: number; video?: string; contain?: boolean }> = {
  pulse: { src: pulsePcb, alt: 'Render of the Pulse v4 energy-monitor circuit board', w: 866, h: 586 },
  'tomato-scanner': { src: '/media/tomato-scanner.webp', video: '/media/tomato-scanner.mp4', alt: 'Clip of the tomato scanner: six tomatoes in their cups, then the LCD scanning each one and showing the result', w: 576, h: 1024 },
  'paper-plastic': { src: '/media/bottle-classifier.webp', video: '/media/bottle-classifier.mp4', alt: 'Clip of the model labelling a plastic bottle live from a webcam', w: 720, h: 1280 },
  'qwen-distill': { src: distill, alt: 'Terminal running the distillation script', w: 1400, h: 1050 },
  'esp32-fc': { src: '/media/drone-bench-test.webp', video: '/media/drone-bench-test.mp4', alt: 'Clip of a drone bench test with the FlySky transmitter, propellers off', w: 576, h: 1024 },
  bhms: { src: '/media/bhms-rooms.webp', video: '/media/bhms-rooms.mp4', alt: 'Clip of BHMS Rooms Management with the 3D house view and each room’s beds', w: 1280, h: 720 },
  'survival-game': { src: '/media/godot-survival.webp', video: '/media/godot-survival.mp4', alt: 'Clip of the Godot survival game with hunger, stamina and thirst meters', w: 576, h: 1024 },
  'plant-watering': { src: plantModel, alt: '3D model of the planter: three pots with moisture sensors, pumps, a water tank, solar panels and the controller box', w: 872, h: 654 },
  'retailer-manager': { src: retailerHome, alt: 'Retailer Manager home screen with Inventory, Loans, Weekly Report, Monthly Report and Guide', w: 1200, h: 900 },
  simmer: { src: simmerScreens, alt: 'Two Simmer screens: the home screen with Add a recipe, Favorites, All recipes and Settings, and the Add a recipe form with voice dictation', w: 1200, h: 900 },
  bsq: { src: bsqScreens, alt: 'B.S.Q. on desktop and phone: the booking calendar with its appointment request form, beside the phone view of the home page', w: 1600, h: 1200 },
  'atina-gift': { src: atinaEnvelope, alt: 'Atina Gift opening screen: a red envelope with stamps and a ribbon, tap to open', w: 820, h: 615 }
}

const { open } = useLightbox()
// True when the picture is close enough to 4:3 to fill the card without losing anything.
const fits = (id: string) => {
  const m = media[id]
  return !!m && Math.abs(m.w / m.h - 4 / 3) < 0.06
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
        class="inline-flex min-h-[40px] items-center gap-1.5 border-2 border-ink px-3.5 font-mono text-[12.5px] font-bold uppercase tracking-[0.05em] shadow-[2px_2px_0_0_#1f1a17] transition-colors"
        :class="filter === o.value ? 'bg-ink text-card' : 'bg-card text-ink hover:bg-paper-2'"
        :aria-pressed="filter === o.value"
        @click="filter = o.value"
      >{{ o.label }} <span class="text-[13px] opacity-60">{{ o.n }}</span></button>
    </div>

    <TransitionGroup tag="ul" name="card" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="p in visible"
        :id="p.id"
        :key="p.id"
        class="ring-glow group relative flex scroll-mt-24 flex-col overflow-hidden border-2 border-ink bg-card"
      >
        <div class="window-bar justify-between">
          <span class="truncate">{{ p.categories.join(' · ') }}</span>
          <span v-if="p.status" class="chip is-green !py-0.5 !text-[10.5px]">{{ p.status }}</span>
        </div>
        <button
          v-if="media[p.id]"
          type="button"
          class="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border-b-2 border-ink bg-ink"
          :aria-label="`View larger: ${media[p.id]!.alt}`"
          @click="open({ src: media[p.id]!.src, video: media[p.id]!.video, alt: media[p.id]!.alt, caption: p.title }, $event)"
        >
          <!-- Pictures that are not 4:3 sit whole on a blurred copy of themselves, so nothing is cut off. -->
          <img v-if="!fits(p.id)" :src="media[p.id]!.src" alt="" aria-hidden="true" class="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
          <LoopVideo v-if="media[p.id]!.video" :src="media[p.id]!.video!" :poster="media[p.id]!.src" :label="media[p.id]!.alt" :width="media[p.id]!.w" :height="media[p.id]!.h" class="relative h-full w-full" :class="fits(p.id) ? 'object-cover' : 'object-contain'" />
          <img v-else :src="media[p.id]!.src" :alt="media[p.id]!.alt" :width="media[p.id]!.w" :height="media[p.id]!.h" loading="lazy" decoding="async" class="relative h-full w-full" :class="fits(p.id) ? 'object-cover' : 'object-contain'" />
          <ZoomBadge />
        </button>
        <div class="flex flex-1 flex-col p-5">
          <p class="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-accent">{{ p.kind }}</p>
          <h3 class="display mt-1.5 text-[1.35rem] leading-tight text-ink">{{ p.title }}</h3>
          <p class="mt-2 text-[15.5px] leading-relaxed text-ink-2">{{ p.summary }}</p>
          <p v-if="p.highlights[0]" class="mt-2 text-[14.5px] leading-relaxed text-muted">{{ p.highlights[0] }}</p>
          <p class="mt-4 flex flex-wrap gap-1.5">
            <span v-for="t in p.tech" :key="t.name" class="border-[1.5px] border-ink bg-paper-2 px-2 py-0.5 font-mono text-[12px] text-ink-2">{{ t.name }}</span>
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
