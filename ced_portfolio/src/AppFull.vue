<script setup lang="ts">
// The full portfolio (story chart, photo wall, tuning lab and every section),
// kept as it was. To bring it back, import this in main.ts in place of App.vue.
import './assets/legacy.css'
import TopNav from './components/TopNav.vue'
import Hero from './components/hero/Hero.vue'
import Work from './components/sections/Work.vue'
import Lab from './components/sections/Lab.vue'
import Projects from './components/sections/Projects.vue'
import Experience from './components/sections/Experience.vue'
import Story from './components/sections/Story.vue'
import Certificates from './components/sections/Certificates.vue'
import Skills from './components/sections/Skills.vue'
import AboutMe from './components/sections/AboutMe.vue'
import Contact from './components/sections/Contact.vue'
import Lightbox from './components/media/Lightbox.vue'
import { profile } from './data/profile'

const year = new Date().getFullYear()
const pad = 'mx-auto max-w-6xl px-4 py-20 sm:px-5 md:px-8 md:py-24'
</script>

<template>
  <div class="min-h-screen bg-paper text-ink">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border-2 focus:border-ink focus:bg-card focus:px-5 focus:py-3 focus:font-mono focus:text-ink">Skip to content</a>

    <TopNav />

    <main id="main">
      <Hero />
      <section id="story" class="scroll-mt-16 border-b-2 border-ink bg-paper-2"><div :class="pad"><Story /></div></section>
      <section id="work" class="scroll-mt-16 border-b-2 border-ink"><div :class="pad"><Work /></div></section>
      <section id="experience" class="scroll-mt-16 border-b-2 border-ink bg-paper-2"><div :class="pad"><Experience /></div></section>
      <section id="skills" class="scroll-mt-16 border-b-2 border-ink"><div :class="pad"><Skills /></div></section>
      <section id="projects" class="scroll-mt-16 border-b-2 border-ink bg-paper-2"><div :class="pad"><Projects /></div></section>
      <section id="awards" class="scroll-mt-16 border-b-2 border-ink"><div :class="pad"><Certificates /></div></section>
      <section id="lab" class="scroll-mt-16 border-b-2 border-ink bg-paper-2 bg-grid"><div :class="pad"><Lab /></div></section>
      <section id="about" class="scroll-mt-16 border-b-2 border-ink"><div :class="pad"><AboutMe /></div></section>
      <section id="contact" class="scroll-mt-16 bg-paper-2 bg-grid"><div :class="pad"><Contact /></div></section>
    </main>

    <Lightbox />

    <footer class="border-t-2 border-ink bg-ink font-mono">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-[12.5px] uppercase tracking-[0.05em] text-[#d9cfbd] sm:flex-row sm:justify-between sm:px-5 md:px-8">
        <span><span class="text-[#9ece6a]">■</span> © {{ year }} {{ profile.name }}</span>
        <span>Vue, TypeScript, Tailwind CSS and Rust compiled to WebAssembly</span>
      </div>
    </footer>
  </div>
</template>
