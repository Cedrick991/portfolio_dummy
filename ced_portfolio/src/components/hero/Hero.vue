<script setup lang="ts">
import portrait from '../../assets/portrait.webp'
import IsoScene from './IsoScene.vue'
import { mailto, profile } from '../../data/profile'

// The hero follows Omarchy's layout: a news pill, a huge banded pixel
// wordmark and two buttons on a page dusted with pixel squares. Below it sit
// two Paper panels, like the windows in my Ced Agency app.

// Pixel squares on an 18px grid, denser toward the sides and the bottom so
// the wordmark in the middle stays clear. Seeded, so the pattern never jumps.
const COLS = 64
const ROWS = 30
let seed = 7
const rand = () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}
const tones = ['#2c5d8f', '#3f74a6', '#5b88b5', '#1f4670', '#8d6041', '#d9cfbd']
const squares: { x: number; y: number; c: string; o: number; t: boolean }[] = []
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const edge = Math.abs(c / (COLS - 1) - 0.5) * 2
    const low = r / (ROWS - 1)
    const p = 0.008 + Math.pow(edge, 3) * 0.2 + Math.pow(low, 4) * 0.1
    if (rand() < p) {
      squares.push({ x: (c / COLS) * 100, y: (r / ROWS) * 100, c: tones[Math.floor(rand() * tones.length)]!, o: 0.25 + rand() * 0.6, t: rand() < 0.12 })
    }
  }
}

const builds = [
  { label: 'Rescue drone', href: '#sinagtala' },
  { label: 'Line-follower', href: '#awards' },
  { label: 'Agents desk', href: '#ced-agency' },
  { label: 'LMS server', href: '#cedlms' }
]
</script>

<template>
  <section id="top" class="relative overflow-hidden border-b-2 border-ink bg-paper text-ink">
    <div class="absolute inset-0" aria-hidden="true">
      <span
        v-for="(s, i) in squares"
        :key="i"
        class="absolute h-[14px] w-[14px] sm:h-[18px] sm:w-[18px]"
        :class="s.t ? 'twinkle' : ''"
        :style="{ left: s.x + '%', top: s.y + '%', background: s.c, opacity: s.o, animationDelay: (i % 9) * 0.4 + 's' }"
      ></span>
    </div>

    <div class="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-5 md:px-8 md:pt-32">
      <div class="flex flex-col items-center text-center">
        <a href="#work" class="rise inline-flex items-center gap-2 border-2 border-ink bg-card px-3 py-1.5 font-mono text-[12.5px] font-bold text-ink shadow-[3px_3px_0_0_#1f1a17] transition-transform hover:-translate-y-0.5" style="--d: 0ms">
          <span class="h-2 w-2 shrink-0 bg-green" aria-hidden="true"></span>
          Open to junior AI, automation and full-stack roles
          <span aria-hidden="true">→</span>
        </a>

        <h1 class="rise mt-8" style="--d: 80ms">
          <span class="sr-only">{{ profile.name }}</span>
          <span class="wordmark pixel grad-text block" aria-hidden="true">Ced Unida</span>
        </h1>
        <p class="rise mt-4 font-mono text-[12.5px] font-bold uppercase tracking-[0.12em] text-muted sm:text-[13px]" style="--d: 140ms">{{ profile.name }} · Computer Engineering, Cagayan State University</p>

        <p class="rise mt-6 max-w-2xl text-[17px] font-bold leading-snug text-ink sm:text-[20px]" style="--d: 200ms">
          A junior AI and full-stack engineer who also builds the hardware.
        </p>
        <p class="rise mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-2" style="--d: 240ms">
          Multi-agent AI, full-stack apps, rescue drones and competition robots. {{ profile.availability }}
        </p>

        <div class="rise mt-8 flex flex-wrap justify-center gap-3" style="--d: 300ms">
          <a :href="profile.resume" :download="profile.resumeFileName" class="btn-px">Download CV <span aria-hidden="true">↓</span></a>
          <a :href="mailto('Opportunity for John Cedrick Unida')" class="btn-px is-ghost">Email me</a>
          <a href="#work" class="btn-px is-ghost">See my work</a>
        </div>
      </div>

      <!-- Contact strip, styled like the Ced Agency toolbar. -->
      <div class="rise mt-12 flex flex-wrap items-center justify-center gap-2 border-y-2 border-ink bg-paper-2/90 px-3 py-3" style="--d: 360ms">
        <span class="chip is-ink">Contact</span>
        <a :href="mailto()" class="chip !normal-case !tracking-normal hover:bg-paper-2">{{ profile.email }}</a>
        <a :href="profile.phoneHref" class="chip hover:bg-paper-2">{{ profile.phone }}</a>
        <span class="chip is-amber !whitespace-normal">{{ profile.location }}</span>
        <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="chip is-blue hover:bg-accent hover:text-card">GitHub<span class="sr-only">, opens in a new tab</span></a>
        <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="chip is-blue hover:bg-accent hover:text-card">LinkedIn<span class="sr-only">, opens in a new tab</span></a>
      </div>

      <div class="mt-10 grid gap-5 lg:grid-cols-12">
        <figure class="rise window flex flex-col lg:col-span-4" style="--d: 420ms">
          <div class="window-bar justify-between"><span>1. Profile</span><span class="chip is-green !py-0.5 !text-[10.5px]">Available</span></div>
          <img :src="portrait" alt="Portrait of John Cedrick Unida" width="640" height="800" fetchpriority="high" class="aspect-square w-full object-cover object-[50%_22%] lg:aspect-auto lg:h-0 lg:min-h-[380px] lg:flex-1" />
          <figcaption class="border-t-2 border-ink px-4 py-3 font-mono text-[13px] leading-relaxed text-ink-2">
            B.S. Computer Engineering, 4th year, graduating 2027.
          </figcaption>
        </figure>

        <div class="rise window lg:col-span-8" style="--d: 480ms">
          <div class="window-bar justify-between"><span>2. Workbench</span><span class="hidden text-muted sm:inline">Hover or tap a build</span></div>
          <IsoScene />
          <nav class="flex flex-wrap gap-2 border-t-2 border-ink bg-paper-2 px-3 py-3" aria-label="Builds in the room">
            <a v-for="b in builds" :key="b.href + b.label" :href="b.href" class="chip hover:bg-ink hover:text-card">{{ b.label }}</a>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wordmark {
  font-weight: 700;
  font-size: clamp(3.1rem, 14.5vw, 9.5rem);
  line-height: 0.95;
  text-transform: uppercase;
}
.rise {
  animation: rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0ms);
}
@keyframes rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
.twinkle { animation: twinkle 3.6s steps(2) infinite; }
@keyframes twinkle { 50% { opacity: 0.08; } }
@media (prefers-reduced-motion: reduce) {
  .rise, .twinkle { animation: none; }
}
</style>
