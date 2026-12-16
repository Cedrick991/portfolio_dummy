<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mailto, profile, sections } from '../data/profile'
import { useScrollSpy } from '../composables/useScrollSpy'

// A thin status bar like a tiling desktop's: numbered workspaces on the left
// (one per section), my local time in the middle, and the CV on the right.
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
  <header class="fixed inset-x-0 top-0 z-40 border-b-2 border-[#3b4261] bg-[#16161e]/95 font-mono backdrop-blur-sm">
    <div class="absolute inset-x-0 -bottom-[2px] h-[2px] origin-left bg-[#7aa2f7]" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>
    <div class="mx-auto flex h-11 max-w-6xl items-center justify-between gap-3 px-3 sm:px-5 md:px-8">
      <div class="flex min-w-0 items-center gap-2">
        <a href="#top" class="display flex h-7 shrink-0 items-center bg-[#7aa2f7] px-1.5 text-[13px] text-[#16161e]" aria-label="Ced Unida, back to top" @click="closeMenu">CU</a>
        <nav aria-label="Sections">
          <ul class="flex items-center gap-1">
            <li v-for="(section, i) in sections" :key="section.id">
              <a
                :href="`#${section.id}`"
                :title="section.label"
                class="flex h-7 min-w-7 items-center justify-center px-1.5 text-[12.5px] font-bold transition-colors"
                :class="active === section.id ? 'bg-[#7aa2f7] text-[#16161e]' : 'text-[#a9b1d6] hover:bg-[#292e42] hover:text-[#c0caf5]'"
                :aria-current="active === section.id ? 'true' : undefined"
              >
                <span>{{ i + 1 }}</span><span class="ml-1.5 hidden font-normal lg:inline">{{ section.label.toLowerCase() }}</span><span class="sr-only lg:hidden"> {{ section.label }}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <p class="hidden text-[12.5px] text-[#a9b1d6] md:block" aria-label="My local time in the Philippines">
        <span class="text-[#bb9af7]">PHT</span> {{ clock }}
      </p>

      <div class="flex shrink-0 items-center gap-3">
        <span class="hidden items-center gap-1.5 text-[12.5px] text-[#9ece6a] sm:flex"><span class="h-2 w-2 bg-[#9ece6a]" aria-hidden="true"></span>open to work</span>
        <a :href="profile.resume" :download="profile.resumeFileName" class="hidden h-7 items-center border-2 border-[#7aa2f7] px-2.5 text-[12.5px] font-bold text-[#7aa2f7] transition-colors hover:bg-[#7aa2f7] hover:text-[#16161e] sm:inline-flex">CV ↓</a>
        <button
          type="button"
          class="inline-flex h-9 items-center px-1 text-[13px] text-[#c0caf5] sm:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >{{ menuOpen ? '[x]' : '[≡]' }}<span class="sr-only">{{ menuOpen ? 'Close menu' : 'Open menu' }}</span></button>
      </div>
    </div>

    <nav
      v-show="menuOpen"
      id="mobile-menu"
      class="absolute inset-x-0 top-[46px] h-[calc(100dvh-46px)] overflow-y-auto border-t-2 border-[#3b4261] bg-[#16161e] px-4 pb-10 pt-2 sm:hidden"
      aria-label="Sections"
    >
      <ul class="flex flex-col">
        <li v-for="(section, i) in sections" :key="section.id" class="border-b-2 border-[#292e42]">
          <a :href="`#${section.id}`" class="flex min-h-[54px] items-center gap-3 text-[18px] text-[#c0caf5]" @click="closeMenu"><span class="text-[#7aa2f7]">{{ i + 1 }}</span>{{ section.label.toLowerCase() }}</a>
        </li>
      </ul>
      <div class="mt-8 flex flex-col gap-3 text-[15px]">
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn-px justify-center">Download CV ↓</a>
        <a :href="mailto()" class="btn-px is-ghost justify-center">{{ profile.email }}</a>
        <div class="flex justify-center gap-6 pt-2">
          <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="text-[#7dcfff] underline underline-offset-4">github</a>
          <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="text-[#7dcfff] underline underline-offset-4">linkedin</a>
        </div>
      </div>
    </nav>
  </header>
</template>
