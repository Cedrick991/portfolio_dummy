<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import portrait from '../../assets/portrait.webp'
import droneNight from '../../assets/work/drone-night.webp'
import pulsePcb from '../../assets/work/pulse-pcb.webp'
import thermal from '../../assets/work/droneview-thermal.webp'
import office from '../../assets/work/agency-office.webp'
import { mailto, profile } from '../../data/profile'

// Three plain facts a recruiter scans for first. Each one is on my resume.
const facts = [
  { label: 'Studying', text: 'B.S. Computer Engineering, Cagayan State University. Graduating 2027.' },
  { label: 'Shipped', text: 'CedLMS, a learning platform I built and ran alone during my 240-hour OJT.' },
  { label: 'Won', text: 'Champion, autonomous line-follower, IT Convention Robotics, August 2026.' }
]

// What I build, cycled in the headline.
const words = ['AI agents', 'rescue drones', 'robots', 'web apps', 'circuit boards']
const i = ref(0)
let timer: number | undefined

// The pinned prints drift a little with the pointer, each at its own depth.
const stage = ref<HTMLElement | null>(null)
const mx = ref(0)
const my = ref(0)
let raf = 0
const onMove = (e: PointerEvent) => {
  const r = stage.value?.getBoundingClientRect()
  if (!r) return
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => { mx.value = x; my.value = y })
}
const shift = (depth: number) => ({ translate: `${mx.value * depth}px ${my.value * depth}px` })

onMounted(() => {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced) return
  timer = window.setInterval(() => { i.value = (i.value + 1) % words.length }, 2200)
  if (window.matchMedia?.('(pointer: fine)').matches) window.addEventListener('pointermove', onMove, { passive: true })
})
onBeforeUnmount(() => {
  window.clearInterval(timer)
  window.removeEventListener('pointermove', onMove)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <section id="top" class="grain blueprint relative overflow-hidden">
    <div class="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-6">
        <p class="hero-in flex flex-wrap items-center gap-3 text-[15px] text-ink-2" style="--d: 0ms">
          <span class="sticker is-paper" style="--s: -2deg">
            <span class="relative flex h-2.5 w-2.5"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2f9e5b] opacity-60"></span><span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2f9e5b]"></span></span>
            Open to work
          </span>
          John Cedrick F. Unida · Tuguegarao City, PH
        </p>

        <h1 class="hero-in display mt-6 text-[2.7rem] leading-[1.0] text-ink sm:text-6xl lg:text-[4.6rem]" style="--d: 80ms">
          I build
          <span class="relative inline-grid align-baseline">
            <Transition name="word" mode="out-in">
              <span :key="words[i]" class="marker italic text-copper">{{ words[i] }}</span>
            </Transition>
          </span>
          <br class="hidden sm:block" />
          from the code down to the solder.
        </h1>
        <p class="hero-in mt-7 max-w-xl text-[18px] leading-relaxed text-ink-2" style="--d: 160ms">
          Computer Engineering student who ships across software and hardware: multi-agent AI, full-stack apps, drones and competition robots. {{ profile.availability }}
        </p>

        <div class="hero-in mt-9 flex flex-wrap items-center gap-3" style="--d: 240ms">
          <a
            :href="mailto('Opportunity for John Cedrick Unida')"
            class="inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-ink bg-copper px-6 text-[16px] font-semibold text-card shadow-[3px_3px_0_var(--color-ink)] transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--color-ink)]"
          >Email me</a>
          <a
            :href="profile.resume"
            :download="profile.resumeFileName"
            class="inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-ink bg-card px-6 text-[16px] font-semibold text-ink shadow-[3px_3px_0_var(--color-ink)] transition-all hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--color-ink)]"
          >Download CV</a>
          <span class="flex gap-5 pl-2 text-[16px]">
            <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-ink-2">GitHub<span class="sr-only">, opens in a new tab</span></a>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="link text-ink-2">LinkedIn<span class="sr-only">, opens in a new tab</span></a>
          </span>
        </div>
      </div>

      <!-- A pinboard of real builds around the portrait. -->
      <div ref="stage" class="hero-in relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[540px] lg:col-span-6 lg:max-w-none" style="--d: 120ms" aria-label="Photos of my work">
        <a href="#work" class="print absolute left-0 top-2 w-[48%] sm:w-[52%]" style="--r: -7deg" :style="shift(-14)">
          <span class="tape" style="--t: 4deg"></span>
          <img :src="droneNight" alt="Sinagtala rescue drone lit up with blue and red lights at night" width="1600" height="720" class="aspect-[16/10] object-cover" />
          <span class="mt-2 block font-mono text-[11px] text-muted">sinagtala_drone.jpg</span>
        </a>
        <a href="#ced-agency" class="print absolute right-0 top-0 w-[44%] sm:w-[46%]" style="--r: 5deg" :style="shift(-8)">
          <span class="tape" style="--t: -5deg"></span>
          <img :src="office" alt="Ced Agency's pixel-art office where AI agents work" width="1440" height="862" class="aspect-[16/10] object-cover" />
          <span class="mt-2 block font-mono text-[11px] text-muted">ced_agency.png</span>
        </a>
        <figure class="print absolute left-[27%] top-[22%] z-10 w-[46%] sm:left-[30%] sm:w-[40%]" style="--r: -2deg" :style="shift(10)">
          <span class="tape" style="--t: 2deg"></span>
          <img :src="portrait" alt="Portrait of John Cedrick Unida" width="640" height="800" fetchpriority="high" class="aspect-[4/5] object-cover" />
          <figcaption class="mt-2 text-center font-mono text-[11px] text-muted">that's me</figcaption>
        </figure>
        <a href="#projects" class="print absolute bottom-6 left-[2%] w-[42%]" style="--r: 6deg" :style="shift(16)">
          <img :src="pulsePcb" alt="Pulse v4 energy monitor circuit board render" width="866" height="586" class="aspect-[3/2] object-cover" />
          <span class="mt-2 block font-mono text-[11px] text-muted">pulse_v4_pcb.png</span>
        </a>
        <a href="#drone-view" class="print absolute bottom-0 right-[2%] w-[46%]" style="--r: -4deg" :style="shift(-18)">
          <img :src="thermal" alt="Drone View app in thermal view with a person detected warning" width="1400" height="639" class="aspect-[2/1] object-cover" />
          <span class="mt-2 block font-mono text-[11px] text-muted">drone_view_thermal.png</span>
        </a>

        <!-- Rubber stamp for the championship. -->
        <div class="pointer-events-none absolute right-[30%] top-[2%] z-20 hidden h-[118px] w-[118px] sm:block" :style="shift(24)" aria-hidden="true">
          <svg viewBox="0 0 120 120" class="spin-slow h-full w-full text-copper">
            <defs><path id="ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
            <circle cx="60" cy="60" r="57" fill="#fffdf8" stroke="currentColor" stroke-width="2" />
            <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3" />
            <text fill="currentColor" font-size="11.5" font-weight="700" letter-spacing="2.2"><textPath href="#ring">CHAMPION · LINE-FOLLOWER · 2026 ·</textPath></text>
          </svg>
          <svg viewBox="0 0 24 24" class="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 text-copper"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>
        </div>
        <span class="sticker is-ink absolute bottom-[38%] right-[-2%] z-20 hidden sm:inline-flex" style="--s: 6deg" :style="shift(20)">12 agent roles, 1 office</span>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-5 pb-16 md:px-10 md:pb-20">
      <dl class="grid gap-4 sm:grid-cols-3">
        <div v-for="(fact, n) in facts" :key="fact.label" v-reveal="n * 80" class="rounded-xl border-[1.5px] border-ink bg-card p-5 shadow-[3px_3px_0_var(--color-ink)]">
          <dt class="text-[13px] font-semibold uppercase tracking-[0.08em] text-copper">{{ fact.label }}</dt>
          <dd class="mt-2 text-[16px] leading-snug text-ink">{{ fact.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero-in {
  animation: hero-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0ms);
}
@keyframes hero-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
.print { transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), translate 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s; }
.word-enter-active, .word-leave-active { transition: opacity 0.35s, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
.word-enter-from { opacity: 0; transform: translateY(0.4em); }
.word-leave-to { opacity: 0; transform: translateY(-0.4em); }
</style>
