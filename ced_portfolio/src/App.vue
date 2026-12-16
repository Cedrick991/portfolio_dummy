<script setup lang="ts">
import TopNav from './components/TopNav.vue'
import Hero from './components/hero/Hero.vue'
import Work from './components/sections/Work.vue'
import Ticker from './components/sections/Ticker.vue'
import Workbench from './components/sections/Workbench.vue'
import Lab from './components/sections/Lab.vue'
import Projects from './components/sections/Projects.vue'
import Experience from './components/sections/Experience.vue'
import Learning from './components/sections/Learning.vue'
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
      <Ticker />
      <section id="work" class="scroll-mt-20"><div :class="pad"><Work /></div></section>
      <section id="workbench" class="grain blueprint scroll-mt-20 border-y-[1.5px] border-ink bg-paper-2"><div :class="pad"><Workbench /></div></section>
      <section id="lab" class="blueprint-dark scroll-mt-20 bg-night"><div :class="pad"><Lab /></div></section>
      <section id="projects" class="scroll-mt-20"><div :class="pad"><Projects /></div></section>
      <section id="experience" class="scroll-mt-20 border-t border-rule bg-paper-2"><div :class="pad"><Experience /></div></section>
      <section id="learning" class="scroll-mt-20 bg-paper-2"><div :class="pad" class="pt-0 md:pt-0"><Learning /></div></section>
      <section id="awards" class="scroll-mt-20 border-t border-rule"><div :class="pad"><Certificates /></div></section>
      <section id="skills" class="scroll-mt-20 border-t border-rule"><div :class="pad"><Skills /></div></section>
      <section id="about" class="scroll-mt-20 border-t border-rule"><div :class="pad"><AboutMe /></div></section>
      <section id="contact" class="scroll-mt-20 bg-night"><div :class="pad"><Contact /></div></section>
    </main>

    <footer class="bg-night">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 border-t border-[#3a342c] px-5 py-8 text-[14px] text-[#a39a8c] sm:flex-row sm:justify-between md:px-10">
        <span>© {{ year }} {{ profile.name }}</span>
        <span>Built with Vue, TypeScript, Tailwind CSS and Rust compiled to WebAssembly.</span>
      </div>
    </footer>
  </div>
</template>
