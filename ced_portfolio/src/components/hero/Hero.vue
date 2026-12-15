<script setup lang="ts">
import portrait from '../../assets/portrait.webp'
import { mailto, profile } from '../../data/profile'

// Three plain facts a recruiter scans for first. Each one is on my resume.
const facts = [
  { label: 'Studying', text: 'B.S. Computer Engineering, Cagayan State University. Graduating 2027.' },
  { label: 'Shipped', text: 'CedLMS, a learning platform I built and ran alone during my 240-hour OJT.' },
  { label: 'Won', text: 'Champion, autonomous line-follower, IT Convention Robotics, August 2026.' }
]
</script>

<template>
  <section id="top" class="mx-auto max-w-6xl px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
    <div class="grid items-end gap-12 md:grid-cols-12 md:gap-10">
      <div class="md:col-span-7 lg:col-span-8">
        <p class="hero-in text-[15px] text-copper" style="--d: 0ms">John Cedrick F. Unida · Tuguegarao City, Philippines</p>
        <h1 class="hero-in display mt-5 text-[2.6rem] leading-[1.02] text-ink sm:text-6xl lg:text-[5.2rem]" style="--d: 80ms">
          I build AI agents, web apps, and the robots that run them.
        </h1>
        <p class="hero-in mt-7 max-w-xl text-[18px] leading-relaxed text-ink-2" style="--d: 160ms">
          Computer Engineering student who works across software and hardware. {{ profile.availability }}
        </p>

        <div class="hero-in mt-9 flex flex-wrap items-center gap-3" style="--d: 240ms">
          <a
            :href="mailto('Opportunity for John Cedrick Unida')"
            class="inline-flex min-h-[50px] items-center rounded-full bg-copper px-6 text-[16px] font-medium text-card transition-colors hover:bg-copper-dark"
          >Email me</a>
          <a
            :href="profile.resume"
            :download="profile.resumeFileName"
            class="inline-flex min-h-[50px] items-center rounded-full border border-ink px-6 text-[16px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >Download CV</a>
          <span class="flex gap-5 pl-2 text-[16px]">
            <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-ink-2">GitHub<span class="sr-only">, opens in a new tab</span></a>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="link text-ink-2">LinkedIn<span class="sr-only">, opens in a new tab</span></a>
          </span>
        </div>
      </div>

      <figure class="hero-in md:col-span-5 lg:col-span-4" style="--d: 120ms">
        <div class="relative mx-auto max-w-[320px] md:max-w-none">
          <div class="absolute -right-3 -top-3 h-full w-full rounded-[14px] bg-paper-2" aria-hidden="true"></div>
          <img
            :src="portrait"
            alt="Portrait of John Cedrick Unida"
            width="640"
            height="800"
            fetchpriority="high"
            class="relative aspect-[4/5] w-full rounded-[14px] object-cover"
          />
        </div>
      </figure>
    </div>

    <dl class="mt-16 grid gap-6 border-t border-rule pt-8 sm:grid-cols-3 md:mt-20">
      <div v-for="fact in facts" :key="fact.label" class="flex flex-col gap-1.5">
        <dt class="text-[14px] text-muted">{{ fact.label }}</dt>
        <dd class="text-[16px] leading-snug text-ink">{{ fact.text }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
/* The page's one entrance: the hero settles in once, then nothing moves on its own. */
.hero-in {
  animation: hero-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: var(--d, 0ms);
}
@keyframes hero-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
</style>
