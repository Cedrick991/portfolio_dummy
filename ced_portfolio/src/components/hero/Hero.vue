<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { mailto, profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { capabilities } from '../../data/capabilities'
import { scrollToId, showCapability } from '../../stores/projectFilter'
import type { HeroScene } from './heroScene'
import HeroBoard from './HeroBoard.vue'

// Facts a recruiter can check, each one backed by the resume.
const proof = [
  { value: 'Champion', label: 'IT Convention Robotics 2026' },
  { value: String(projects.length), label: 'projects across AI, web, mobile and hardware' },
  { value: '240 h', label: 'OJT, shipped CedLMS to real users solo' },
  { value: 'NC II', label: 'TESDA Computer Systems Servicing' }
]

const stage = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const labels = ref<HTMLElement[]>([])
const live = ref(false)
const hovered = ref<number | null>(null)
let scene: HeroScene | null = null
let cancelled = false
let idle = 0

function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

async function load() {
  if (cancelled || !stage.value || !canvas.value) return
  const { createHeroScene } = await import('./heroScene')
  if (cancelled || !stage.value || !canvas.value) return
  scene = createHeroScene(canvas.value, stage.value, {
    onProject(points) {
      points.forEach((p, i) => {
        const el = labels.value[i]
        if (!el) return
        el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -100%)`
        el.style.opacity = p.visible ? '' : '0'
      })
    },
    onReady() {
      live.value = true
    }
  })
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  if (reduce || saveData || !webglAvailable()) return
  // Wait until the page is idle, so the 3D never delays the text from showing.
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
  if (ric) idle = ric(() => void load(), { timeout: 1200 })
  else idle = window.setTimeout(() => void load(), 300)
})

onBeforeUnmount(() => {
  cancelled = true
  window.clearTimeout(idle)
  scene?.destroy()
})

const focus = (i: number | null) => {
  hovered.value = i
  scene?.setActive(i)
}
</script>

<template>
  <section id="top" class="relative overflow-hidden bg-neutral-950 text-white">
    <div class="pointer-events-none absolute inset-0 hero-grain" aria-hidden="true"></div>

    <div class="relative mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 pb-14 pt-28 md:px-12 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:px-16 lg:pb-20 lg:pt-32">
      <!-- Words first: a recruiter should get this in five seconds. -->
      <div class="flex flex-col gap-6 lg:py-8">
        <span class="rise inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
          <span class="relative flex h-2 w-2" aria-hidden="true">
            <span class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
          </span>
          {{ profile.availability }}
        </span>

        <h1 class="rise font-serif text-[2.7rem] leading-[1.02] md:text-6xl lg:text-[4.4rem]" style="--rise-delay: 80ms">
          {{ profile.name }}
        </h1>

        <p class="rise max-w-xl text-lg leading-relaxed text-neutral-300 md:text-xl" style="--rise-delay: 160ms">
          I build <span class="text-white">AI agents</span>, <span class="text-white">embedded systems</span>,
          <span class="text-white">robots</span> and the <span class="text-white">full-stack apps</span> around them.
          Computer Engineering student who ships to real users.
        </p>

        <div class="rise flex flex-wrap gap-3" style="--rise-delay: 240ms">
          <a
            href="#work"
            class="inline-flex min-h-[48px] items-center gap-2 bg-white px-6 text-[11px] font-bold uppercase tracking-widest text-black transition-colors duration-300 hover:bg-neutral-300"
            @click.prevent="scrollToId('work')"
          >
            See what I can do
            <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </a>
          <a
            :href="profile.resume"
            :download="profile.resumeFileName"
            class="inline-flex min-h-[48px] items-center gap-2 border border-neutral-600 px-6 text-[11px] font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:border-white"
          >
            Download CV
          </a>
          <a
            :href="mailto('Hiring: Ced Unida')"
            class="inline-flex min-h-[48px] items-center gap-2 border border-neutral-600 px-6 text-[11px] font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:border-white"
          >
            Email me
          </a>
        </div>
      </div>

      <!-- The board. The drawing shows at once; the 3D replaces it when it is ready. -->
      <div
        ref="stage"
        class="rise relative h-[300px] select-none sm:h-[380px] lg:h-[460px]"
        style="--rise-delay: 200ms"
      >
        <HeroBoard
          class="absolute inset-0 h-full w-full transition-opacity duration-700"
          :class="live ? 'opacity-0' : 'opacity-100'"
          :active="hovered"
          :inert="live || undefined"
          :aria-hidden="live || undefined"
          @pick="showCapability($event)"
          @focus="focus"
        />
        <canvas
          ref="canvas"
          class="absolute inset-0 h-full w-full transition-opacity duration-700"
          :class="live ? 'opacity-100' : 'opacity-0'"
          aria-hidden="true"
        ></canvas>
        <div v-show="live" class="absolute inset-0">
          <button
            v-for="(cap, i) in capabilities"
            :key="cap.id"
            :ref="(el) => { if (el) labels[i] = el as HTMLElement }"
            type="button"
            class="hero-label absolute left-0 top-0 whitespace-nowrap border px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-colors duration-200"
            :class="hovered === i ? 'border-white bg-white text-black' : 'border-neutral-700 bg-neutral-950/80 text-neutral-200'"
            @mouseenter="focus(i)"
            @mouseleave="focus(null)"
            @focus="focus(i)"
            @blur="focus(null)"
            @click="showCapability(cap.id)"
          >
            {{ cap.short }}
          </button>
        </div>
        <p class="pointer-events-none absolute bottom-0 right-0 text-[9px] font-bold uppercase tracking-widest text-neutral-600">
          Tap a node to see the work
        </p>
      </div>
    </div>

    <!-- Proof strip -->
    <div class="relative border-t border-neutral-800">
      <dl class="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(item, i) in proof"
          :key="item.label"
          class="rise flex flex-col gap-1 border-neutral-800 px-6 py-5 md:px-12 lg:px-8 lg:first:pl-16"
          :class="[i % 2 === 1 ? 'border-l' : '', i >= 2 ? 'border-t lg:border-t-0' : '', i >= 1 ? 'lg:border-l' : '']"
          :style="{ '--rise-delay': `${320 + i * 60}ms` }"
        >
          <dt class="order-2 text-[12px] leading-snug text-neutral-400">{{ item.label }}</dt>
          <dd class="order-1 font-serif text-2xl text-white md:text-3xl">{{ item.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero-grain {
  background:
    radial-gradient(60% 70% at 75% 45%, rgba(255, 255, 255, 0.07), transparent 70%),
    radial-gradient(40% 50% at 10% 10%, rgba(255, 255, 255, 0.04), transparent 70%);
}
.hero-label {
  will-change: transform;
  transition-property: color, background-color, border-color, opacity;
}
</style>
