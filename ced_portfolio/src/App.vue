<script setup lang="ts">
import TopNav from './components/TopNav.vue'
import Hero from './components/hero/Hero.vue'
import Work from './components/sections/Work.vue'
import Workbench from './components/sections/Workbench.vue'
import Lab from './components/sections/Lab.vue'
import Projects from './components/sections/Projects.vue'
import Experience from './components/sections/Experience.vue'
import Story from './components/sections/Story.vue'
import Certificates from './components/sections/Certificates.vue'
import Skills from './components/sections/Skills.vue'
import AboutMe from './components/sections/AboutMe.vue'
import Contact from './components/sections/Contact.vue'
import { profile } from './data/profile'

const year = new Date().getFullYear()
const pad = 'mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28'
</script>

<template>
  <div class="min-h-screen bg-paper text-ink">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">Skip to content</a>

    <TopNav />

    <main id="main">
      <Hero />
      <section id="story" class="scroll-mt-20 border-t border-rule bg-paper-2 bg-grid"><div :class="pad"><Story /></div></section>
      <section id="work" class="scroll-mt-20 border-t border-rule"><div :class="pad"><Work /></div></section>
      <section id="experience" class="scroll-mt-20 border-t border-rule bg-paper-2 bg-grid"><div :class="pad"><Experience /></div></section>
      <section id="skills" class="scroll-mt-20 border-t border-rule"><div :class="pad"><Skills /></div></section>
      <section id="projects" class="scroll-mt-20 border-t border-rule bg-paper-2 bg-grid"><div :class="pad"><Projects /></div></section>
      <section id="awards" class="scroll-mt-20 border-t border-rule"><div :class="pad"><Certificates /></div></section>
      <section id="workbench" class="scroll-mt-20 border-t border-rule bg-paper-2 bg-grid"><div :class="pad"><Workbench /></div></section>
      <section id="lab" class="relative scroll-mt-20 overflow-hidden bg-night"><div class="bg-grid-dark absolute inset-0" aria-hidden="true"></div><div class="glow -left-32 top-10 h-96 w-96 bg-[#2563eb]/30" aria-hidden="true"></div><div class="relative" :class="pad"><Lab /></div></section>
      <section id="about" class="scroll-mt-20"><div :class="pad"><AboutMe /></div></section>
      <section id="contact" class="relative scroll-mt-20 overflow-hidden bg-night"><div class="bg-grid-dark absolute inset-0" aria-hidden="true"></div><div class="glow -right-24 -top-24 h-[420px] w-[420px] bg-[#22d3ee]/20" aria-hidden="true"></div><div class="glow -bottom-32 -left-24 h-[420px] w-[420px] bg-[#2563eb]/35" aria-hidden="true"></div><div class="relative" :class="pad"><Contact /></div></section>
    </main>

    <footer class="bg-night">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 py-8 text-[14px] text-[#94a3b8] sm:flex-row sm:justify-between md:px-10">
        <span>© {{ year }} {{ profile.name }}</span>
        <span>Built with Vue, TypeScript, Tailwind CSS and Rust compiled to WebAssembly.</span>
      </div>
    </footer>
  </div>
</template>
