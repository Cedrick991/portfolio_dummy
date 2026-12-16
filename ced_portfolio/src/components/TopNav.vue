<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mailto, profile, sections } from '../data/profile'
import { useScrollSpy } from '../composables/useScrollSpy'

// A Paper toolbar like Ced Agency's: square ink-bordered buttons, one per
// section, my local time, and the CV on the right.
const { active } = useScrollSpy(sections.map((s) => s.id))

const menuOpen = ref(false)
const closeMenu = () => (menuOpen.value = false)

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu()
}
const progress = ref(0)
const onScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
}

// My time in the Philippines, so a recruiter abroad knows when I'm awake.
const clock = ref('')
const tick = () => {
  clock.value = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
}
let timer = 0

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  tick()
  timer = window.setInterval(tick, 20000)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', onScroll)
  clearInterval(timer)
})

watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 border-b-2 border-ink bg-paper/95 font-mono backdrop-blur-sm">
    <div class="absolute inset-x-0 -bottom-[2px] h-[2px] origin-left bg-accent" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>
    <div class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-3 sm:px-5 md:px-8">
      <div class="flex min-w-0 items-center gap-3">
        <a href="#top" class="pixel flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink bg-accent text-[13px] text-card shadow-[2px_2px_0_0_#1f1a17]" aria-label="Ced Unida, back to top" @click="closeMenu">CU</a>
        <nav aria-label="Sections" class="hidden lg:block">
          <ul class="flex items-center gap-1.5">
            <li v-for="section in sections" :key="section.id">
              <a
                :href="`#${section.id}`"
                class="flex h-8 items-center border-2 px-2.5 text-[12px] font-bold uppercase tracking-[0.05em] transition-colors"
                :class="active === section.id ? 'border-ink bg-ink text-card' : 'border-ink bg-card text-ink hover:bg-paper-2'"
                :aria-current="active === section.id ? 'true' : undefined"
              >{{ section.label }}</a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="flex shrink-0 items-center gap-2">
        <p class="chip is-ink hidden !text-[11px] xl:inline-flex" aria-label="My local time in the Philippines">PHT {{ clock }}</p>
        <span class="chip is-green hidden !text-[11px] lg:inline-flex"><span class="h-2 w-2 bg-green" aria-hidden="true"></span>Open to work</span>
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn-px !min-h-8 !px-3 !text-[12px]">CV ↓</a>
        <button
          type="button"
          class="inline-flex h-8 items-center border-2 border-ink bg-card px-2.5 text-[12px] font-bold uppercase text-ink lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >{{ menuOpen ? 'Close' : 'Menu' }}</button>
      </div>
    </div>

    <nav
      v-show="menuOpen"
      id="mobile-menu"
      class="absolute inset-x-0 top-[58px] h-[calc(100dvh-58px)] overflow-y-auto border-t-2 border-ink bg-paper px-4 pb-10 pt-3 lg:hidden"
      aria-label="Sections"
    >
      <ul class="flex flex-col gap-2">
        <li v-for="(section, i) in sections" :key="section.id">
          <a :href="`#${section.id}`" class="flex min-h-[52px] items-center gap-3 border-2 border-ink bg-card px-4 text-[15px] font-bold uppercase tracking-[0.05em] text-ink" @click="closeMenu"><span class="text-accent">{{ String(i + 1).padStart(2, '0') }}</span>{{ section.label }}</a>
        </li>
      </ul>
      <div class="mt-6 flex flex-col gap-3">
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn-px">Download CV ↓</a>
        <a :href="mailto()" class="btn-px is-ghost !normal-case !tracking-normal">{{ profile.email }}</a>
        <div class="flex justify-center gap-3 pt-1">
          <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="btn-px is-ghost">GitHub</a>
          <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="btn-px is-ghost">LinkedIn</a>
        </div>
      </div>
    </nav>
  </header>
</template>
