<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mailto, profile, sections } from '../data/profile'
import { useScrollProgress, useScrollSpy } from '../composables/useScrollSpy'

const { active } = useScrollSpy(sections.map((s) => s.id))
const { progress } = useScrollProgress()

// The bar sits on the dark hero at first, then turns white once the hero scrolls away.
const overHero = ref(true)
let io: IntersectionObserver | null = null

const menuOpen = ref(false)
const closeMenu = () => (menuOpen.value = false)
const dark = computed(() => overHero.value && !menuOpen.value)

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu()
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  const hero = document.getElementById('top')
  if (hero && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(([e]) => (overHero.value = !!e?.isIntersecting), { rootMargin: '-64px 0px 0px 0px' })
    io.observe(hero)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  io?.disconnect()
})

watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})

const icons = {
  github:
    'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z',
  linkedin:
    'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'
}
</script>

<template>
  <div class="fixed inset-x-0 top-0 z-50 h-0.5 pointer-events-none" aria-hidden="true">
    <div class="h-full origin-left" :class="dark ? 'bg-white' : 'bg-black'" :style="{ transform: `scaleX(${progress})` }"></div>
  </div>

  <header
    class="fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300"
    :class="dark ? 'border-transparent bg-neutral-950/40 text-white backdrop-blur-sm' : 'border-gray-200 bg-white/90 text-black backdrop-blur supports-[backdrop-filter]:bg-white/80'"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:px-12 lg:px-16">
      <a href="#top" class="shrink-0 font-serif text-lg" @click="closeMenu">{{ profile.shortName }}</a>

      <nav class="hidden lg:block" aria-label="Sections">
        <ul class="flex items-center gap-6">
          <li v-for="section in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              class="relative inline-flex min-h-[44px] items-center text-[10px] font-bold uppercase tracking-widest transition-colors duration-300"
              :class="active === section.id && !overHero
                ? 'text-black'
                : dark ? 'text-neutral-400 hover:text-white' : 'text-gray-400 hover:text-black'"
              :aria-current="active === section.id && !overHero ? 'true' : undefined"
            >
              {{ section.label }}
              <span
                class="absolute inset-x-0 bottom-2.5 h-px origin-left bg-black transition-transform duration-300"
                :class="active === section.id && !overHero ? 'scale-x-100' : 'scale-x-0'"
                aria-hidden="true"
              ></span>
            </a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden h-11 w-11 items-center justify-center transition-opacity hover:opacity-60 sm:inline-flex"
        >
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons.github" /></svg>
          <span class="sr-only">GitHub, opens in a new tab</span>
        </a>
        <a
          :href="profile.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden h-11 w-11 items-center justify-center transition-opacity hover:opacity-60 sm:inline-flex"
        >
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons.linkedin" /></svg>
          <span class="sr-only">LinkedIn, opens in a new tab</span>
        </a>
        <a
          :href="profile.resume"
          :download="profile.resumeFileName"
          class="hidden min-h-[40px] items-center px-4 text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 sm:inline-flex"
          :class="dark ? 'bg-white text-black hover:bg-neutral-300' : 'bg-black text-white hover:bg-neutral-700'"
        >
          Download CV
        </a>
        <button
          type="button"
          class="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-[10px] font-bold uppercase tracking-widest lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? 'Close' : 'Menu' }}
          <span class="relative block h-3 w-4" aria-hidden="true">
            <span class="absolute left-0 h-px w-4 bg-current transition-transform duration-300" :class="menuOpen ? 'top-1.5 rotate-45' : 'top-0.5'"></span>
            <span class="absolute left-0 h-px w-4 bg-current transition-transform duration-300" :class="menuOpen ? 'top-1.5 -rotate-45' : 'top-2.5'"></span>
          </span>
        </button>
      </div>
    </div>

    <Transition name="menu">
      <nav
        v-show="menuOpen"
        id="mobile-menu"
        class="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-200 bg-white px-6 pb-10 pt-4 text-black lg:hidden"
        aria-label="Sections"
      >
        <ul class="flex flex-col">
          <li v-for="(section, i) in sections" :key="section.id" class="border-b border-gray-100">
            <a
              :href="`#${section.id}`"
              class="flex min-h-[56px] items-center justify-between font-serif text-2xl transition-colors"
              :class="active === section.id && !overHero ? 'text-black' : 'text-gray-400'"
              @click="closeMenu"
            >
              {{ section.label }}
              <span class="font-sans text-[10px] font-bold tracking-widest text-gray-300">{{ String(i + 1).padStart(2, '0') }}</span>
            </a>
          </li>
        </ul>
        <div class="mt-8 grid grid-cols-2 gap-2">
          <a :href="profile.resume" :download="profile.resumeFileName" class="col-span-2 inline-flex min-h-[48px] items-center justify-center bg-black text-[10px] font-bold uppercase tracking-widest text-white">Download CV</a>
          <a :href="mailto()" class="inline-flex min-h-[48px] items-center justify-center border border-gray-200 text-[10px] font-bold uppercase tracking-widest">Email</a>
          <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[48px] items-center justify-center border border-gray-200 text-[10px] font-bold uppercase tracking-widest">GitHub</a>
          <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="col-span-2 inline-flex min-h-[48px] items-center justify-center border border-gray-200 text-[10px] font-bold uppercase tracking-widest">LinkedIn</a>
        </div>
      </nav>
    </Transition>
  </header>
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
