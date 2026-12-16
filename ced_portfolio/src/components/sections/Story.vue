<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SectionHeading from '../SectionHeading.vue'
import { stages } from '../../data/journey'
import { projects } from '../../data/projects'
import track from '../../assets/work/lf-track.webp'
import cedlms from '../../assets/work/cedlms.webp'
import thermal from '../../assets/work/droneview-thermal.webp'
import aiLab from '../../assets/work/agency-ailab.webp'

// Every number on this section is counted from my own data files or my resume.
// Nothing here is estimated.
const totalLearned = stages.reduce((n, s) => n + s.learned.length, 0)

const stats = [
  { value: totalLearned, label: 'languages, tools and skills picked up, stage by stage' },
  { value: projects.length, label: 'projects built, from AI apps to drones' },
  { value: 4, label: 'podium finishes in robotics and circuit contests' },
  { value: 4, label: 'certificates, including TESDA NC II' },
  { value: 240, label: 'OJT hours building CedLMS on my own' }
]

// The growth chart: how many things I had learned after each stage.
const W = 900
const H = 300
const padX = 40
const padTop = 28
const padBottom = 44
const cumulative = stages.reduce<number[]>((acc, s) => {
  acc.push((acc.at(-1) ?? 0) + s.learned.length)
  return acc
}, [])
const max = cumulative.at(-1) ?? 1
const points = cumulative.map((v, i) => ({
  x: padX + (i * (W - padX * 2)) / (stages.length - 1),
  y: padTop + (1 - v / max) * (H - padTop - padBottom),
  v,
  s: stages[i]!
}))
const linePath = points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
const areaPath = `${linePath} L${points.at(-1)!.x},${H - padBottom} L${points[0]!.x},${H - padBottom} Z`
const gridLines = [0.25, 0.5, 0.75, 1].map((f) => ({
  y: padTop + (1 - f) * (H - padTop - padBottom),
  label: Math.round(max * f)
}))

const selected = ref(stages.length - 1)
const stage = computed(() => stages[selected.value]!)
const totalSoFar = computed(() => cumulative[selected.value] ?? 0)
const added = computed(() => stage.value.learned.length)

// Where the jumps are biggest, so the chart can call them out.
const biggest = Math.max(...stages.map((s) => s.learned.length))

const chapters = [
  {
    tag: 'I compete',
    title: 'Champion, autonomous line-follower',
    text: 'IT Convention Robotics, August 2026. Also 1st place in a line-follower race, 2nd in logic and circuit design, and a silver medal in breadboarding.',
    img: track,
    alt: 'A black-line practice track on a tiled floor',
    w: 1000,
    h: 682,
    href: '#awards',
    cta: 'See the awards'
  },
  {
    tag: 'I ship',
    title: 'Built and ran CedLMS alone',
    text: 'My first production system, during a 240-hour OJT. First time with React, TypeScript, Express and MongoDB, and it served real students on a zero hosting budget.',
    img: cedlms,
    alt: 'CedLMS sign-in page with a red welcome panel',
    w: 1389,
    h: 868,
    href: '#cedlms',
    cta: 'Read the case study'
  },
  {
    tag: 'I build for real problems',
    title: 'Sinagtala rescue drone',
    text: 'A drone I built on commission for search and rescue where there is no cell signal, with Drone View, my app that shows its camera, thermal feed and map.',
    img: thermal,
    alt: 'Drone View thermal view with a person detected badge',
    w: 1400,
    h: 639,
    href: '#sinagtala',
    cta: 'See the drone'
  },
  {
    tag: 'I keep going deeper',
    title: 'Ced Agency, a company of AI agents',
    text: 'A desktop app where agents plan, write and review code. It runs on free local models, and has its own studio for fine-tuning a model to fit a 6 GB GPU.',
    img: aiLab,
    alt: 'Ced Agency AI Lab screen with model cards, training settings and a loss curve',
    w: 1280,
    h: 762,
    href: '#ced-agency',
    cta: 'See how it works'
  }
]

// Count the numbers up and draw the chart once they scroll into view.
const root = ref<HTMLElement | null>(null)
const chartWrap = ref<HTMLElement | null>(null)
const shown = ref(false)
const counts = ref(stats.map(() => 0))
let io: IntersectionObserver | null = null
let raf = 0

const finish = () => {
  shown.value = true
  counts.value = stats.map((s) => s.value)
}

const run = () => {
  shown.value = true
  const start = performance.now()
  const dur = 1400
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur)
    const e = 1 - Math.pow(1 - t, 3)
    counts.value = stats.map((s) => Math.round(s.value * e))
    if (t < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  // On a narrow screen the chart scrolls sideways: start at the newest stage.
  if (chartWrap.value) chartWrap.value.scrollLeft = chartWrap.value.scrollWidth
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced || !('IntersectionObserver' in window) || !root.value) return finish()
  io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        run()
        io?.disconnect()
      }
    },
    { threshold: 0.2 }
  )
  io.observe(root.value)
})

onBeforeUnmount(() => {
  io?.disconnect()
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div ref="root">
    <SectionHeading
      kicker="My story"
      title="I taught myself to code before any class, and I never stopped adding."
      highlight="never stopped adding."
      :index="1"
      intro="I learn something, build with it right away, and take it into competition when I can. Here is that path, counted."
    />

    <!-- The numbers -->
    <div class="relative overflow-hidden rounded-2xl bg-night p-1">
      <div class="bg-grid-dark absolute inset-0" aria-hidden="true"></div>
      <div class="glow -left-20 -top-24 h-72 w-72 bg-[#7aa2f7]/50" aria-hidden="true"></div>
      <div class="glow -bottom-24 right-0 h-64 w-64 bg-[#7dcfff]/25" aria-hidden="true"></div>
      <dl class="relative grid grid-cols-2 md:grid-cols-5">
        <div v-for="(s, i) in stats" :key="s.label" class="p-5 md:p-7" :class="[i === 0 ? 'col-span-2 md:col-span-1' : '', i > 0 ? 'md:border-l md:border-[#3b4261]' : '']">
          <dt class="sr-only">{{ s.label }}</dt>
          <dd>
            <span class="display grad-text-light block text-[2.8rem] leading-none tabular-nums md:text-[3.3rem]">{{ counts[i] }}<span v-if="i === 0">+</span></span>
            <span class="mt-3 block text-[14px] leading-snug text-[#a9b1d6]">{{ s.label }}</span>
          </dd>
        </div>
      </dl>
    </div>

    <!-- The growth chart -->
    <div class="mt-6 rounded-2xl border border-rule bg-card p-5 shadow-[0_30px_60px_-40px_rgba(122,162,247,0.35)] md:p-8">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-accent">How fast I learn</p>
          <h3 class="display mt-2 text-[1.4rem] leading-tight text-ink md:text-[1.7rem]">From 3 languages taught to myself as a kid to {{ max }} skills I use now.</h3>
        </div>
        <p class="text-[14px] text-muted">Tap a stage to see what I picked up.</p>
      </div>

      <div ref="chartWrap" class="-mx-5 mt-6 overflow-x-auto px-5 md:mx-0 md:px-0">
        <svg
          :viewBox="`0 0 ${W} ${H}`"
          class="growth block h-auto w-full min-w-[600px]"
          :class="{ 'is-shown': shown }"
          role="img"
          :aria-label="`Chart of skills learned over time, rising from ${cumulative[0] ?? 0} in childhood to ${max} now`"
        >
          <defs>
            <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#7dcfff" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#7aa2f7" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="growth-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#7aa2f7" />
              <stop offset="60%" stop-color="#7aa2f7" />
              <stop offset="100%" stop-color="#7dcfff" />
            </linearGradient>
          </defs>

          <g>
            <line v-for="g in gridLines" :key="g.y" :x1="padX" :x2="W - padX" :y1="g.y" :y2="g.y" stroke="#3b4261" stroke-dasharray="3 5" />
            <text v-for="g in gridLines" :key="'l' + g.y" :x="padX - 10" :y="g.y + 4" text-anchor="end" class="fill-[#a9b1d6] text-[12px]">{{ g.label }}</text>
            <line :x1="padX" :x2="W - padX" :y1="H - padBottom" :y2="H - padBottom" stroke="#c0caf5" />
          </g>

          <path :d="areaPath" fill="url(#growth-fill)" class="growth-area" />
          <path :d="linePath" fill="none" stroke="url(#growth-stroke)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" class="growth-line" />

          <g v-for="(p, i) in points" :key="i">
            <line v-if="selected === i" :x1="p.x" :x2="p.x" :y1="p.y" :y2="H - padBottom" stroke="#7aa2f7" stroke-opacity="0.35" />
            <text
              v-if="p.s.learned.length === biggest"
              :x="p.x"
              :y="p.y - 16"
              text-anchor="middle"
              class="growth-note fill-[#7aa2f7] text-[13px] font-semibold"
              :style="{ transitionDelay: `${300 + i * 90}ms` }"
            >+{{ p.s.learned.length }}</text>
            <circle
              :cx="p.x"
              :cy="p.y"
              :r="selected === i ? 8 : 5.5"
              :fill="selected === i ? '#7aa2f7' : '#ffffff'"
              stroke="#7aa2f7"
              stroke-width="2.5"
              class="growth-dot"
              :style="{ transitionDelay: `${300 + i * 90}ms` }"
            />
            <rect
              :x="p.x - 40"
              :y="0"
              width="80"
              :height="H"
              fill="transparent"
              class="cursor-pointer"
              tabindex="0"
              role="button"
              :aria-label="`${p.s.period}: ${p.s.title}`"
              :aria-pressed="selected === i"
              @click="selected = i"
              @mouseenter="selected = i"
              @focus="selected = i"
              @keydown.enter.prevent="selected = i"
              @keydown.space.prevent="selected = i"
            />
            <text
              :x="p.x"
              :y="H - padBottom + 24"
              text-anchor="middle"
              class="pointer-events-none text-[13px]"
              :class="selected === i ? 'fill-[#c0caf5] font-semibold' : 'fill-[#737aa2]'"
            >{{ p.s.short }}</text>
          </g>
        </svg>
      </div>

      <div class="mt-6 grid gap-4 border-t border-rule pt-6 md:grid-cols-12" aria-live="polite">
        <div class="md:col-span-5">
          <p class="text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">{{ stage.period }}</p>
          <h4 class="display mt-1.5 text-[1.3rem] leading-snug text-ink">{{ stage.title }}</h4>
          <p class="mt-2 text-[15px] text-accent">+{{ added }} {{ added === 1 ? 'new skill' : 'new skills' }} · {{ totalSoFar }} in total</p>
        </div>
        <div class="md:col-span-7">
          <p class="text-[15.5px] leading-relaxed text-ink-2">{{ stage.description }}</p>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="t in stage.learned" :key="t.name" class="rounded-md border border-rule bg-paper-2 px-2.5 py-1 text-[13.5px] text-ink">{{ t.name }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- The chapters -->
    <div class="mt-6 grid gap-5 sm:grid-cols-2">
      <a
        v-for="(c, i) in chapters"
        :key="c.title"
        v-reveal="(i % 2) * 80"
        :href="c.href"
        class="print ring-glow group flex flex-col"
      >
        <div class="relative aspect-[16/9] overflow-hidden rounded-t-[11px] bg-paper-2">
          <div class="absolute inset-0 z-[1] bg-gradient-to-t from-[#16161e]/55 via-transparent to-transparent" aria-hidden="true"></div>
          <img :src="c.img" :alt="c.alt" :width="c.w" :height="c.h" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          <span class="absolute left-3 top-3 z-[2] border-2 border-[#3b4261] bg-[#16161e] px-2.5 py-0.5 font-mono text-[12.5px] font-bold text-[#7dcfff]">
            <span class="mr-1.5 text-accent tabular-nums">0{{ i + 1 }}</span>{{ c.tag }}
          </span>
        </div>
        <div class="flex flex-1 flex-col p-5">
          <h3 class="display text-[1.3rem] leading-snug text-ink">{{ c.title }}</h3>
          <p class="mt-2 flex-1 text-[15px] leading-relaxed text-ink-2">{{ c.text }}</p>
          <span class="mt-4 text-[14.5px] font-semibold text-accent">{{ c.cta }} <span aria-hidden="true" class="inline-block transition-transform group-hover:translate-x-1">→</span></span>
        </div>
      </a>
    </div>
  </div>
</template>

<style scoped>
.growth-line {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.6s cubic-bezier(0.33, 1, 0.68, 1);
}
.growth-area,
.growth-dot,
.growth-note {
  opacity: 0;
  transition: opacity 0.5s ease, r 0.2s ease;
}
.growth.is-shown .growth-line { stroke-dashoffset: 0; }
.growth.is-shown .growth-area { opacity: 1; transition-delay: 0.6s; }
.growth.is-shown .growth-dot,
.growth.is-shown .growth-note { opacity: 1; }
rect[role='button']:focus { outline: none; }
rect[role='button']:focus-visible { outline: 2px solid #7aa2f7; outline-offset: -4px; }
@media (prefers-reduced-motion: reduce) {
  .growth-line { transition: none; stroke-dashoffset: 0; }
  .growth-area, .growth-dot, .growth-note { opacity: 1; transition: none; }
}
</style>
