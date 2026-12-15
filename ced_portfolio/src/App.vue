<script setup lang="ts">
import Sidebar from './components/Sidebar.vue'
import AboutMe from './components/sections/AboutMe.vue'
import Projects from './components/sections/Projects.vue'
import Experience from './components/sections/Experience.vue'
import TechStack from './components/sections/TechStack.vue'
import Certificates from './components/sections/Certificates.vue'
import Education from './components/sections/Education.vue'
import Contact from './components/sections/Contact.vue'
import { profile } from './data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <div class="min-h-screen bg-white text-black">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-black focus:px-4 focus:py-3 focus:text-[11px] focus:font-bold focus:uppercase focus:tracking-widest focus:text-white"
    >Skip to content</a>

    <Sidebar />

    <main id="main" class="pt-16 md:pt-0 md:ml-60">
      <div class="mx-auto max-w-6xl">
        <section id="about" class="px-6 md:px-12 lg:px-16 py-14 md:py-20 scroll-mt-16 md:scroll-mt-0">
          <AboutMe />
        </section>
        <section id="projects" class="px-6 md:px-12 lg:px-16 py-14 md:py-20 scroll-mt-16 md:scroll-mt-0">
          <Projects />
        </section>
        <section id="experience" class="px-6 md:px-12 lg:px-16 py-14 md:py-20 scroll-mt-16 md:scroll-mt-0">
          <Experience />
        </section>
        <section id="tech-stack" class="px-6 md:px-12 lg:px-16 py-14 md:py-20 scroll-mt-16 md:scroll-mt-0">
          <TechStack />
        </section>
        <section id="certificates" class="px-6 md:px-12 lg:px-16 py-14 md:py-20 scroll-mt-16 md:scroll-mt-0">
          <Certificates />
        </section>
        <section id="education" class="px-6 md:px-12 lg:px-16 py-14 md:py-20 scroll-mt-16 md:scroll-mt-0">
          <Education />
        </section>
        <section id="contact" class="px-6 md:px-12 lg:px-16 py-14 md:py-20 scroll-mt-16 md:scroll-mt-0">
          <Contact />
        </section>

        <footer class="mx-6 md:mx-12 lg:mx-16 flex flex-col gap-2 border-t border-gray-200 py-8 text-[11px] text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {{ year }} {{ profile.name }}</span>
          <span>Built with Vue 3, TypeScript and Tailwind CSS</span>
        </footer>
      </div>
    </main>
  </div>
</template>
