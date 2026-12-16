<script setup lang="ts">
import portrait from '../../assets/portrait.webp'
import IsoScene from './IsoScene.vue'
import { mailto, profile } from '../../data/profile'
import { logoFor } from '../../data/logoFiles'

// The hero is laid out like a tiling desktop: a terminal, my photo, a pixel
// room of my builds and a system-info panel. Every fact is on my resume.
const fetchRows = [
  { k: 'study', v: 'B.S. Computer Engineering, Cagayan State University, graduating 2027' },
  { k: 'shipped', v: 'CedLMS, built and run alone in a 240-hour OJT' },
  { k: 'won', v: 'Champion, autonomous line-follower, IT Convention Robotics 2026' },
  { k: 'ai', v: 'multi-agent apps, local models, LoRA fine-tuning' },
  { k: 'web', v: 'Vue, React, TypeScript, FastAPI, Django' },
  { k: 'hardware', v: 'ESP32, Arduino, Raspberry Pi, custom PCBs' },
  { k: 'status', v: 'open to work, available now' }
]
const swatches = ['#f7768e', '#ff9e64', '#e0af68', '#9ece6a', '#7dcfff', '#7aa2f7', '#bb9af7', '#c0caf5']

const builds = [
  { label: 'rescue drone', href: '#sinagtala' },
  { label: 'line-follower', href: '#awards' },
  { label: 'agents desk', href: '#ced-agency' },
  { label: 'LMS server', href: '#cedlms' }
]

// Tools from my own projects, shown as a slow strip of real logos.
const stack = ['Python', 'TypeScript', 'Rust', 'React', 'Vue', 'Node.js', 'FastAPI', 'Django', 'MongoDB', 'PostgreSQL', 'Docker', 'Ollama', 'OpenCV', 'ESP32', 'Arduino', 'Raspberry Pi', 'React Native', 'Tauri', 'C++', 'Linux']
  .map((name) => ({ name, src: logoFor(name) }))
  .filter((t): t is { name: string; src: string } => !!t.src)
</script>

<template>
  <section id="top" class="relative overflow-hidden bg-[#16161e] text-ink">
    <div class="bg-grid absolute inset-0" aria-hidden="true"></div>
    <div class="glow left-[-10%] top-[-10%] h-[460px] w-[460px] bg-[#3d59a1]/50" aria-hidden="true"></div>
    <div class="glow right-[-10%] top-[30%] h-[420px] w-[420px] bg-[#bb9af7]/20" aria-hidden="true"></div>

    <div class="relative mx-auto grid max-w-6xl gap-3 px-3 pb-10 pt-16 sm:px-5 md:px-8 md:pt-20 lg:grid-cols-12">
      <!-- Terminal: the focused window. -->
      <div class="tile-in window !border-[#7aa2f7] lg:col-span-7" style="--d: 0ms">
        <div class="window-bar justify-between"><span>ced@portfolio: ~</span><span class="text-[#565f89]">zsh</span></div>
        <div class="p-5 sm:p-7">
          <p class="font-mono text-[14px] text-[#9ece6a]">$ <span class="type text-ink" style="--n: 6">whoami</span></p>
          <h1 class="display mt-4 text-[2.35rem] text-[#c0caf5] sm:text-[3.4rem] lg:text-[3.6rem]">
            John Cedrick <span class="grad-text">Unida</span>
          </h1>
          <p class="mt-4 text-[17px] font-bold leading-snug text-[#c0caf5] sm:text-[19px]">
            <span class="text-[#bb9af7]">Junior AI and full-stack engineer</span> who also builds the hardware.
          </p>

          <p class="mt-6 font-mono text-[14px] text-[#9ece6a]">$ <span class="text-ink">cat about.txt</span></p>
          <p class="mt-2 max-w-xl text-[15px] leading-relaxed text-[#a9b1d6]">
            Computer Engineering student who ships across software and hardware: multi-agent AI, full-stack apps, drones and competition robots. {{ profile.availability }}
          </p>

          <p class="mt-6 font-mono text-[14px] text-[#9ece6a]">$ <span class="text-ink">./contact</span> <span class="cursor-block" aria-hidden="true"></span></p>
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <a :href="profile.resume" :download="profile.resumeFileName" class="btn-px">Download CV <span aria-hidden="true">↓</span></a>
            <a :href="mailto('Opportunity for John Cedrick Unida')" class="btn-px is-ghost">Email me</a>
            <span class="flex gap-4 pl-1 text-[14px]">
              <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="text-[#7dcfff] underline decoration-[#3b4261] underline-offset-4 hover:decoration-[#7dcfff]">github<span class="sr-only">, opens in a new tab</span></a>
              <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="text-[#7dcfff] underline decoration-[#3b4261] underline-offset-4 hover:decoration-[#7dcfff]">linkedin<span class="sr-only">, opens in a new tab</span></a>
            </span>
          </div>
        </div>
      </div>

      <!-- Photo. -->
      <figure class="tile-in window ring-glow flex flex-col lg:col-span-5" style="--d: 90ms">
        <div class="window-bar"><span>~/me.webp</span></div>
        <img :src="portrait" alt="Portrait of John Cedrick Unida" width="640" height="800" fetchpriority="high" class="aspect-square w-full object-cover object-[50%_22%] lg:aspect-auto lg:h-0 lg:min-h-[420px] lg:flex-1" />
      </figure>

      <!-- Pixel room with the builds. -->
      <div class="tile-in window lg:col-span-8" style="--d: 160ms">
        <div class="window-bar justify-between"><span>~/workbench.iso</span><span class="hidden text-[#565f89] sm:inline">hover or tap a build</span></div>
        <IsoScene />
        <nav class="flex flex-wrap gap-x-4 gap-y-1 border-t-2 border-[#3b4261] px-3 py-2.5 font-mono text-[13px]" aria-label="Builds in the room">
          <a v-for="b in builds" :key="b.href + b.label" :href="b.href" class="text-[#a9b1d6] hover:text-[#7dcfff]"><span class="text-[#bb9af7]" aria-hidden="true">▸</span> {{ b.label }}</a>
        </nav>
      </div>

      <!-- System info, the way a terminal prints it. -->
      <div class="tile-in window ring-glow lg:col-span-4" style="--d: 220ms">
        <div class="window-bar"><span>fastfetch</span></div>
        <div class="p-5 font-mono text-[13.5px] leading-relaxed">
          <p class="font-bold"><span class="text-[#7aa2f7]">ced</span><span class="text-ink">@</span><span class="text-[#7aa2f7]">cagayan</span></p>
          <p class="text-[#3b4261]" aria-hidden="true">-----------</p>
          <dl class="mt-1 space-y-1.5">
            <div v-for="r in fetchRows" :key="r.k" class="flex gap-2">
              <dt class="w-[72px] shrink-0 font-bold text-[#bb9af7]">{{ r.k }}</dt>
              <dd class="text-[#a9b1d6]">{{ r.v }}</dd>
            </div>
          </dl>
          <div class="mt-4 flex" aria-hidden="true">
            <span v-for="c in swatches" :key="c" class="h-4 w-6" :style="{ background: c }"></span>
          </div>
        </div>
      </div>
    </div>

    <!-- Real logos of tools from my projects. -->
    <div class="slide-wrap relative border-y-2 border-[#3b4261] bg-[#1a1b26] py-3" aria-label="Tools I build with">
      <div class="overflow-hidden">
        <ul class="slide-track flex w-max items-center gap-8">
          <li v-for="(t, i) in [...stack, ...stack]" :key="i" class="flex shrink-0 items-center gap-2 font-mono text-[13px] text-[#a9b1d6]" :aria-hidden="i >= stack.length ? 'true' : undefined">
            <span class="flex h-7 w-7 items-center justify-center bg-[#c0caf5] p-1"><img :src="t.src" alt="" class="max-h-full max-w-full object-contain" loading="lazy" /></span>
            {{ t.name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tile-in {
  animation: tile-in 0.45s steps(5) both;
  animation-delay: var(--d, 0ms);
}
@keyframes tile-in {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: none; }
}
.type {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: bottom;
  animation: type 0.9s steps(var(--n)) 0.3s both;
}
@keyframes type { from { width: 0; } to { width: calc(var(--n) * 1ch); } }
@media (prefers-reduced-motion: reduce) {
  .tile-in, .type { animation: none; }
}
</style>
