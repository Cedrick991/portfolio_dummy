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
const onScroll = () => (scrolled.value = window.scrollY > 8)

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
    :class="scrolled || menuOpen ? 'border-rule bg-paper/92 backdrop-blur supports-[backdrop-filter]:bg-paper/80' : 'border-transparent bg-paper'"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-10">
      <a href="#top" class="display shrink-0 text-xl text-ink" @click="closeMenu">Ced Unida</a>

      <nav class="hidden md:block" aria-label="Sections">
        <ul class="flex items-center gap-7">
          <li v-for="section in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              class="inline-flex min-h-[44px] items-center text-[15px] transition-colors"
              :class="active === section.id && scrolled ? 'text-copper' : 'text-ink-2 hover:text-ink'"
              :aria-current="active === section.id && scrolled ? 'true' : undefined"
            >{{ section.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-3">
        <a
          :href="profile.resume"
          :download="profile.resumeFileName"
          class="hidden min-h-[40px] items-center rounded-full border border-ink px-4 text-[14px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
        >Download CV</a>
        <button
          type="button"
          class="-mr-2 inline-flex h-11 items-center px-2 text-[15px] text-ink md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >{{ menuOpen ? 'Close' : 'Menu' }}</button>
      </div>
    </div>

    <nav
      v-show="menuOpen"
      id="mobile-menu"
      class="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-paper px-5 pb-10 pt-2 md:hidden"
      aria-label="Sections"
    >
      <ul class="flex flex-col">
        <li v-for="section in sections" :key="section.id" class="border-b border-rule">
          <a :href="`#${section.id}`" class="display flex min-h-[60px] items-center text-3xl text-ink" @click="closeMenu">{{ section.label }}</a>
        </li>
      </ul>
      <div class="mt-8 flex flex-col gap-3 text-[16px]">
        <a :href="profile.resume" :download="profile.resumeFileName" class="inline-flex min-h-[50px] items-center justify-center rounded-full bg-ink text-paper">Download CV</a>
        <a :href="mailto()" class="inline-flex min-h-[50px] items-center justify-center rounded-full border border-ink text-ink">{{ profile.email }}</a>
        <div class="flex justify-center gap-6 pt-2">
          <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-ink-2">GitHub</a>
          <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="link text-ink-2">LinkedIn</a>
        </div>
      </div>
    </nav>
  </header>
</template>
