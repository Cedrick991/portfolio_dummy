<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mailto, profile, sections } from '../data/profile'
import { useScrollSpy } from '../composables/useScrollSpy'

const { active } = useScrollSpy(sections.map((s) => s.id))

const menuOpen = ref(false)
const closeMenu = () => (menuOpen.value = false)
const scrolled = ref(false)

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu()
}
const progress = ref(0)
const onScroll = () => {
  scrolled.value = window.scrollY > 8
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', onScroll)
})

watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300"
    :class="scrolled || menuOpen ? 'border-white/10 bg-night/85 backdrop-blur-md' : 'border-transparent bg-transparent'"
  >
    <div class="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#2563eb] via-[#22d3ee] to-[#8b5cf6]" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-10">
      <a href="#top" class="display flex shrink-0 items-center gap-2 text-xl text-white" @click="closeMenu"><span class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563eb] to-[#22d3ee] text-[14px] font-bold" aria-hidden="true">CU</span>Ced Unida</a>

      <nav class="hidden md:block" aria-label="Sections">
        <ul class="flex items-center gap-7">
          <li v-for="section in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              class="inline-flex min-h-[44px] items-center text-[15px] transition-colors"
              :class="active === section.id && scrolled ? 'text-[#67e8f9]' : 'text-[#cbd5e1] hover:text-white'"
              :aria-current="active === section.id && scrolled ? 'true' : undefined"
            >{{ section.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-3">
        <a
          :href="profile.resume"
          :download="profile.resumeFileName"
          class="hidden min-h-[40px] items-center rounded-lg bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] px-4 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5 sm:inline-flex"
        >Download CV</a>
        <button
          type="button"
          class="-mr-2 inline-flex h-11 items-center px-2 text-[15px] text-white md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >{{ menuOpen ? 'Close' : 'Menu' }}</button>
      </div>
    </div>

    <nav
      v-show="menuOpen"
      id="mobile-menu"
      class="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-night px-5 pb-10 pt-2 md:hidden"
      aria-label="Sections"
    >
      <ul class="flex flex-col">
        <li v-for="section in sections" :key="section.id" class="border-b border-white/10">
          <a :href="`#${section.id}`" class="display flex min-h-[56px] items-center text-2xl text-white" @click="closeMenu">{{ section.label }}</a>
        </li>
      </ul>
      <div class="mt-8 flex flex-col gap-3 text-[16px]">
        <a :href="profile.resume" :download="profile.resumeFileName" class="inline-flex min-h-[50px] items-center justify-center rounded-full bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] text-white">Download CV</a>
        <a :href="mailto()" class="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/20 text-white">{{ profile.email }}</a>
        <div class="flex justify-center gap-6 pt-2">
          <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-[#cbd5e1]">GitHub</a>
          <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="link text-[#cbd5e1]">LinkedIn</a>
        </div>
      </div>
    </nav>
  </header>
</template>
