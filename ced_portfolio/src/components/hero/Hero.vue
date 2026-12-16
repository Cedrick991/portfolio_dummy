<script setup lang="ts">
import portrait from '../../assets/portrait.webp'
import droneNight from '../../assets/work/drone-night.webp'
import office from '../../assets/work/agency-office.webp'
import { mailto, profile } from '../../data/profile'

// Three plain facts a recruiter scans for first. Each one is on my resume.
const facts = [
  { label: 'Studying', text: 'B.S. Computer Engineering, Cagayan State University. Graduating 2027.' },
  { label: 'Shipped', text: 'CedLMS, a learning platform I built and ran alone during my 240-hour OJT.' },
  { label: 'Won', text: 'Champion, autonomous line-follower, IT Convention Robotics, August 2026.' }
]
</script>

<template>
  <section id="top" class="relative">
    <div class="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-28 md:px-10 md:pb-20 md:pt-36 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-7">
        <p class="hero-in inline-flex items-center gap-2 rounded-full border border-rule bg-card px-3 py-1.5 text-[14px] text-ink-2" style="--d: 0ms">
          <span class="h-2 w-2 rounded-full bg-[#16a34a]"></span>
          Open to work · Tuguegarao City, PH
        </p>

        <h1 class="hero-in display mt-6 text-[2.5rem] leading-[1.05] text-ink sm:text-[3.4rem] lg:text-[3.9rem]" style="--d: 80ms">
          John Cedrick Unida
        </h1>
        <p class="hero-in mt-3 text-[20px] font-medium text-accent sm:text-[22px]" style="--d: 120ms">
          Junior AI and full-stack engineer who also builds the hardware
        </p>
        <p class="hero-in mt-6 max-w-xl text-[17px] leading-relaxed text-ink-2" style="--d: 160ms">
          Computer Engineering student who ships across software and hardware: multi-agent AI, full-stack apps, drones and competition robots. {{ profile.availability }}
        </p>

        <div class="hero-in mt-8 flex flex-wrap items-center gap-3" style="--d: 220ms">
          <a
            :href="profile.resume"
            :download="profile.resumeFileName"
            class="inline-flex min-h-[48px] items-center rounded-lg bg-accent px-5 text-[16px] font-semibold text-white transition-colors hover:bg-accent-dark"
          >Download CV</a>
          <a
            :href="mailto('Opportunity for John Cedrick Unida')"
            class="inline-flex min-h-[48px] items-center rounded-lg border border-rule bg-card px-5 text-[16px] font-semibold text-ink transition-colors hover:border-ink-2"
          >Email me</a>
          <span class="flex gap-5 pl-2 text-[16px]">
            <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-ink-2">GitHub<span class="sr-only">, opens in a new tab</span></a>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="link text-ink-2">LinkedIn<span class="sr-only">, opens in a new tab</span></a>
          </span>
        </div>
      </div>

      <!-- Portrait beside two real builds, in a plain grid. -->
      <div class="hero-in grid grid-cols-2 gap-3 lg:col-span-5" style="--d: 120ms">
        <img :src="portrait" alt="Portrait of John Cedrick Unida" width="640" height="800" fetchpriority="high" class="row-span-2 h-full w-full rounded-xl border border-rule object-cover" />
        <a href="#sinagtala" class="group block overflow-hidden rounded-xl border border-rule bg-card">
          <img :src="droneNight" alt="Sinagtala rescue drone lit up at night" width="1600" height="720" class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          <span class="block px-3 py-2 text-[13px] text-ink-2">Rescue drone</span>
        </a>
        <a href="#ced-agency" class="group block overflow-hidden rounded-xl border border-rule bg-card">
          <img :src="office" alt="Ced Agency's office where AI agents work" width="1440" height="862" class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          <span class="block px-3 py-2 text-[13px] text-ink-2">Multi-agent AI app</span>
        </a>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-5 pb-16 md:px-10 md:pb-20">
      <dl class="grid gap-4 sm:grid-cols-3">
        <div v-for="(fact, n) in facts" :key="fact.label" v-reveal="n * 80" class="rounded-xl border border-rule bg-card p-5">
          <dt class="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent">{{ fact.label }}</dt>
          <dd class="mt-2 text-[16px] leading-snug text-ink">{{ fact.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero-in {
  animation: hero-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0ms);
}
@keyframes hero-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
</style>
