<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mailto, profile, sections } from '../data/profile'
import { useScrollProgress, useScrollSpy } from '../composables/useScrollSpy'

const { active } = useScrollSpy(sections.map((s) => s.id))
const { progress } = useScrollProgress()

const menuOpen = ref(false)
const closeMenu = () => (menuOpen.value = false)

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

// Stop the page behind the mobile menu from scrolling.
watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})

const icons = {
  download: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4',
  mail: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  github:
    'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z',
  linkedin:
    'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'
}

const links = [
  { label: 'Resume', href: profile.resume, download: true, icon: icons.download, filled: false },
  { label: 'Email', href: mailto(), icon: icons.mail, filled: false },
  { label: 'GitHub', href: profile.github, external: true, icon: icons.github, filled: true },
  { label: 'LinkedIn', href: profile.linkedin, external: true, icon: icons.linkedin, filled: true }
]
</script>

<template>
  <!-- Reading progress, desktop and mobile -->
  <div class="fixed inset-x-0 top-0 z-50 h-0.5 pointer-events-none" aria-hidden="true">
    <div class="h-full origin-left bg-black" :style="{ transform: `scaleX(${progress})` }"></div>
  </div>

  <!-- Mobile top bar -->
  <header class="md:hidden fixed inset-x-0 top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
    <div class="flex h-16 items-center justify-between px-6">
      <a href="#about" class="font-serif text-lg text-black" @click="closeMenu">{{ profile.name }}</a>
      <button
        type="button"
        class="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-[10px] font-bold uppercase tracking-widest text-black"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? 'Close' : 'Menu' }}
        <span class="relative block h-3 w-4" aria-hidden="true">
          <span class="absolute left-0 h-px w-4 bg-black transition-transform duration-300" :class="menuOpen ? 'top-1.5 rotate-45' : 'top-0.5'"></span>
          <span class="absolute left-0 h-px w-4 bg-black transition-transform duration-300" :class="menuOpen ? 'top-1.5 -rotate-45' : 'top-2.5'"></span>
        </span>
      </button>
    </div>

    <Transition name="menu">
      <nav
        v-show="menuOpen"
        id="mobile-menu"
        class="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-200 bg-white px-6 pb-10 pt-4"
        aria-label="Sections"
      >
        <ul class="flex flex-col">
          <li v-for="(section, i) in sections" :key="section.id" class="border-b border-gray-100">
            <a
              :href="`#${section.id}`"
              class="flex min-h-[56px] items-center justify-between font-serif text-2xl transition-colors"
              :class="active === section.id ? 'text-black' : 'text-gray-400'"
              :aria-current="active === section.id ? 'true' : undefined"
              @click="closeMenu"
            >
              {{ section.label }}
              <span class="font-sans text-[10px] font-bold tracking-widest text-gray-300">{{ String(i + 1).padStart(2, '0') }}</span>
            </a>
          </li>
        </ul>
        <div class="mt-8 grid grid-cols-2 gap-2">
          <a
            v-for="link in links"
            :key="link.label"
            :href="link.href"
            :download="link.download ? profile.resumeFileName : undefined"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="inline-flex min-h-[48px] items-center justify-center gap-2 border border-gray-200 text-[10px] font-bold uppercase tracking-widest text-black active:bg-black active:text-white"
          >
            <svg class="h-3.5 w-3.5" :fill="link.filled ? 'currentColor' : 'none'" stroke="currentColor" :stroke-width="link.filled ? 0 : 2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" :d="link.icon" /></svg>
            {{ link.label }}
          </a>
        </div>
      </nav>
    </Transition>
  </header>

  <!-- Desktop sidebar -->
  <aside class="hidden md:flex fixed left-0 top-0 z-30 h-screen w-60 flex-col border-r border-gray-200 bg-white px-8 py-10 overflow-y-auto">
    <a href="#about" class="group block">
      <span class="block font-serif text-2xl leading-tight text-black">{{ profile.name }}</span>
      <span class="mt-2 block text-xs text-gray-500">Computer Engineering student · AI & automation</span>
    </a>

    <nav class="mt-12" aria-label="Sections">
      <ul class="flex flex-col">
        <li v-for="section in sections" :key="section.id">
          <a
            :href="`#${section.id}`"
            class="group relative flex min-h-[40px] items-center gap-3 text-[11px] font-bold uppercase tracking-widest transition-colors duration-300"
            :class="active === section.id ? 'text-black' : 'text-gray-400 hover:text-black'"
            :aria-current="active === section.id ? 'true' : undefined"
          >
            <span
              class="h-px bg-black transition-all duration-300 ease-out"
              :class="active === section.id ? 'w-6' : 'w-2 bg-gray-300 group-hover:w-4 group-hover:bg-black'"
              aria-hidden="true"
            ></span>
            {{ section.label }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="mt-auto flex flex-col border-t border-gray-200 pt-6">
      <a
        v-for="link in links"
        :key="link.label"
        :href="link.href"
        :download="link.download ? profile.resumeFileName : undefined"
        :target="link.external ? '_blank' : undefined"
        :rel="link.external ? 'noopener noreferrer' : undefined"
        class="group flex min-h-[40px] items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-colors duration-300"
        :class="link.download ? 'text-black hover:text-gray-500' : 'text-gray-500 hover:text-black'"
      >
        <svg class="h-3.5 w-3.5" :fill="link.filled ? 'currentColor' : 'none'" stroke="currentColor" :stroke-width="link.filled ? 0 : 2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" :d="link.icon" /></svg>
        <span>{{ link.download ? 'Download resume' : link.label }}<span v-if="link.external" class="sr-only">, opens in a new tab</span></span>
      </a>
    </div>
  </aside>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.25s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
