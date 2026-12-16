<script setup lang="ts">
import { ref } from 'vue'
import portrait from '../../assets/portrait.webp'
import droneNight from '../../assets/work/drone-night.webp'
import office from '../../assets/work/agency-office.webp'
import NetCanvas from './NetCanvas.vue'
import { mailto, profile } from '../../data/profile'
import { logoFor } from '../../data/logoFiles'

// Three plain facts a recruiter scans for first. Each one is on my resume.
const facts = [
  { label: 'Studying', text: 'B.S. Computer Engineering, Cagayan State University. Graduating 2027.' },
  { label: 'Shipped', text: 'CedLMS, a learning platform I built and ran alone during my 240-hour OJT.' },
  { label: 'Won', text: 'Champion, autonomous line-follower, IT Convention Robotics, August 2026.' }
]

// Tools from my own projects, shown as a slow strip of real logos.
const stack = ['Python', 'TypeScript', 'Rust', 'React', 'Vue', 'Node.js', 'FastAPI', 'Django', 'MongoDB', 'PostgreSQL', 'Docker', 'Ollama', 'OpenCV', 'ESP32', 'Arduino', 'Raspberry Pi', 'React Native', 'Tauri', 'C++', 'Linux']
  .map((name) => ({ name, src: logoFor(name) }))
  .filter((t): t is { name: string; src: string } => !!t.src)

// The photo stack leans a little toward the pointer, for depth.
const tilt = ref({ x: 0, y: 0 })
const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
const onMove = (e: PointerEvent) => {
  if (still || e.pointerType !== 'mouse') return
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  tilt.value = { x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 10 }
}
const onLeave = () => (tilt.value = { x: 0, y: 0 })
</script>

<template>
  <section id="top" class="relative overflow-hidden bg-night text-paper">
    <!-- Background: linked points, a faint grid and two soft lights. -->
    <div class="bg-grid-dark absolute inset-0" aria-hidden="true"></div>
    <div class="glow left-[-10%] top-[-20%] h-[520px] w-[520px] bg-[#2563eb]/40" aria-hidden="true"></div>
    <div class="glow right-[-8%] top-[20%] h-[420px] w-[420px] bg-[#22d3ee]/20" aria-hidden="true"></div>
    <NetCanvas />

    <div class="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-7">
        <p class="hero-in glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] text-[#cbd5e1]" style="--d: 0ms">
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60"></span>
            <span class="relative inline-flex h-2 w-2 rounded-full bg-[#4ade80]"></span>
          </span>
          Open to work · Tuguegarao City, PH
        </p>

        <h1 class="hero-in display mt-7 text-[2.9rem] leading-[1] tracking-[-0.035em] text-white sm:text-[4rem] lg:text-[4.8rem]" style="--d: 80ms">
          John Cedrick<br />Unida
        </h1>
        <p class="hero-in mt-5 text-[21px] font-semibold leading-snug sm:text-[24px]" style="--d: 140ms">
          <span class="grad-text-light">Junior AI and full-stack engineer</span>
          <span class="text-[#cbd5e1]"> who also builds the hardware.</span>
        </p>
        <p class="hero-in mt-5 max-w-xl text-[17px] leading-relaxed text-[#94a3b8]" style="--d: 180ms">
          Computer Engineering student who ships across software and hardware: multi-agent AI, full-stack apps, drones and competition robots. {{ profile.availability }}
        </p>

        <div class="hero-in mt-9 flex flex-wrap items-center gap-3" style="--d: 240ms">
          <a
            :href="profile.resume"
            :download="profile.resumeFileName"
            class="btn-shine inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] px-6 text-[16px] font-semibold text-white shadow-[0_12px_32px_-12px_rgba(37,99,235,0.9)] transition-transform hover:-translate-y-0.5"
          >Download CV <span aria-hidden="true">↓</span></a>
          <a
            :href="mailto('Opportunity for John Cedrick Unida')"
            class="glass inline-flex min-h-[50px] items-center rounded-xl px-6 text-[16px] font-semibold text-white transition-colors hover:border-[#67e8f9]/50"
          >Email me</a>
          <span class="flex gap-5 pl-2 text-[16px]">
            <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="text-[#cbd5e1] underline decoration-[#334155] underline-offset-4 transition-colors hover:text-white hover:decoration-[#67e8f9]">GitHub<span class="sr-only">, opens in a new tab</span></a>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="text-[#cbd5e1] underline decoration-[#334155] underline-offset-4 transition-colors hover:text-white hover:decoration-[#67e8f9]">LinkedIn<span class="sr-only">, opens in a new tab</span></a>
          </span>
        </div>
      </div>

      <!-- Portrait with two real builds floating beside it. -->
      <div class="hero-in relative mx-auto w-full max-w-[420px] lg:col-span-5" style="--d: 160ms; perspective: 1200px" @pointermove="onMove" @pointerleave="onLeave">
        <div
          class="relative transition-transform duration-300 ease-out"
          :style="{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: 'preserve-3d' }"
        >
          <div class="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-[#2563eb] via-[#22d3ee] to-[#8b5cf6] opacity-60 blur-2xl" aria-hidden="true"></div>
          <div class="relative rounded-[24px] bg-gradient-to-br from-[#3b82f6] via-[#22d3ee] to-[#8b5cf6] p-[2px]">
            <img :src="portrait" alt="Portrait of John Cedrick Unida" width="640" height="800" fetchpriority="high" class="aspect-[4/5] w-full rounded-[22px] object-cover" />
          </div>

          <a href="#sinagtala" class="float glass group absolute -left-6 bottom-10 w-[42%] overflow-hidden rounded-2xl p-1.5 shadow-2xl sm:-left-12" style="transform: translateZ(40px)">
            <img :src="droneNight" alt="Sinagtala rescue drone lit up at night" width="1600" height="720" class="aspect-[4/3] w-full rounded-xl object-cover" />
            <span class="block px-2 pb-1 pt-2 text-[12.5px] font-medium text-[#e2e8f0]">Rescue drone <span aria-hidden="true" class="text-[#67e8f9]">→</span></span>
          </a>
          <a href="#ced-agency" class="float-slow glass group absolute -right-4 -top-10 w-[46%] overflow-hidden rounded-2xl p-1.5 shadow-2xl sm:-right-10" style="transform: translateZ(60px)">
            <img :src="office" alt="Ced Agency's office where AI agents work" width="1440" height="862" class="aspect-[4/3] w-full rounded-xl object-cover" />
            <span class="block px-2 pb-1 pt-2 text-[12.5px] font-medium text-[#e2e8f0]">Multi-agent AI app <span aria-hidden="true" class="text-[#67e8f9]">→</span></span>
          </a>
          <a href="#awards" class="glass absolute -bottom-5 right-4 flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-white shadow-xl" style="transform: translateZ(80px)">
            <span aria-hidden="true">🏆</span> Line-follower champion
          </a>
        </div>
      </div>
    </div>

    <div class="relative mx-auto max-w-6xl px-5 pb-12 md:px-10">
      <dl class="grid gap-4 sm:grid-cols-3">
        <div v-for="(fact, n) in facts" :key="fact.label" v-reveal="n * 80" class="glass ring-glow rounded-2xl p-5">
          <dt class="font-mono text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#67e8f9]">{{ fact.label }}</dt>
          <dd class="mt-2 text-[16px] leading-snug text-[#e2e8f0]">{{ fact.text }}</dd>
        </div>
      </dl>
    </div>

    <!-- Real logos of tools from my projects. -->
    <div class="slide-wrap relative border-t border-white/10 py-6" aria-label="Tools I build with">
      <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-night to-transparent"></div>
      <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-night to-transparent"></div>
      <div class="overflow-hidden">
        <ul class="slide-track flex w-max items-center gap-10">
          <li v-for="(t, i) in [...stack, ...stack]" :key="i" class="flex shrink-0 items-center gap-2.5 text-[14px] text-[#94a3b8]" :aria-hidden="i >= stack.length ? 'true' : undefined">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 p-1.5"><img :src="t.src" alt="" class="max-h-full max-w-full object-contain" loading="lazy" /></span>
            {{ t.name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-in {
  animation: hero-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0ms);
}
@keyframes hero-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
.btn-shine { position: relative; overflow: hidden; }
.btn-shine::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.35) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 0.7s ease;
}
.btn-shine:hover::after { transform: translateX(120%); }
</style>
