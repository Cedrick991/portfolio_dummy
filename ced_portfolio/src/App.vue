<script setup lang="ts">
import TopNav from './components/TopNav.vue'
import Hero from './components/hero/Hero.vue'
import Capabilities from './components/sections/Capabilities.vue'
import Projects from './components/sections/Projects.vue'
import Lab from './components/sections/Lab.vue'
import Growth from './components/sections/Growth.vue'
import Experience from './components/sections/Experience.vue'
import Certificates from './components/sections/Certificates.vue'
import TechStack from './components/sections/TechStack.vue'
import Education from './components/sections/Education.vue'
import AboutMe from './components/sections/AboutMe.vue'
import Contact from './components/sections/Contact.vue'
import { profile } from './data/profile'

const year = new Date().getFullYear()
const pad = 'mx-auto max-w-6xl px-6 md:px-12 lg:px-16 py-16 md:py-24'
</script>

<template>
  <div class="min-h-screen bg-white text-black">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-3 focus:text-[11px] focus:font-bold focus:uppercase focus:tracking-widest focus:text-black"
    >Skip to content</a>

    <TopNav />

    <!-- Order follows what a recruiter asks: who is this, what can they do, show me, how do they grow, where have they worked. -->
    <main id="main">
      <Hero />
      <section id="work" class="scroll-mt-16"><div :class="pad"><Capabilities /></div></section>
      <section id="projects" class="scroll-mt-16 border-t border-gray-200"><div :class="pad"><Projects /></div></section>
      <section id="lab" class="scroll-mt-16 bg-neutral-950 text-white"><div :class="pad"><Lab /></div></section>
      <section id="growth" class="scroll-mt-16"><div :class="pad"><Growth /></div></section>
      <section id="experience" class="scroll-mt-16 border-t border-gray-200"><div :class="pad"><Experience /></div></section>
      <section id="certificates" class="scroll-mt-16 border-t border-gray-200"><div :class="pad"><Certificates /></div></section>
      <section id="tech-stack" class="scroll-mt-16 border-t border-gray-200"><div :class="pad"><TechStack /></div></section>
      <section id="education" class="scroll-mt-16 border-t border-gray-200"><div :class="pad"><Education /></div></section>
      <section id="about" class="scroll-mt-16 border-t border-gray-200"><div :class="pad"><AboutMe /></div></section>
      <section id="contact" class="scroll-mt-16 border-t border-gray-200"><div :class="pad"><Contact /></div></section>
    </main>

    <footer class="mx-auto flex max-w-6xl flex-col gap-2 border-t border-gray-200 px-6 py-8 text-[11px] text-gray-400 sm:flex-row sm:items-center sm:justify-between md:px-12 lg:px-16">
      <span>© {{ year }} {{ profile.name }}</span>
      <span>Built with Vue 3, TypeScript, Tailwind CSS, Three.js and Rust compiled to WebAssembly</span>
    </footer>
  </div>
</template>
