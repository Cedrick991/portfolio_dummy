<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { stages } from '../../data/journey'
import SectionHeading from '../SectionHeading.vue'
import TechChip from '../TechChip.vue'

// Every tool and skill I picked up, stacked stage by stage. Grey is what I
// already had; black is what that stage added.
const totals = stages.reduce<number[]>((acc, s, i) => (acc.push((acc[i - 1] ?? 0) + s.learned.length), acc), [])
const total = totals[totals.length - 1]!
const ojt = Math.max(0, stages.findIndex((s) => s.short === 'OJT'))

const selected = ref(ojt)
const stage = computed(() => stages[selected.value]!)

// Grow the bars once, when the chart first comes into view.
const chart = ref<HTMLElement | null>(null)
const shown = ref(false)
let io: IntersectionObserver | null = null
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    shown.value = true
    return
  }
  io = new IntersectionObserver(
    ([e]) => {
      if (e?.isIntersecting) {
        shown.value = true
        io?.disconnect()
      }
    },
    { threshold: 0.25 }
  )
  if (chart.value) io.observe(chart.value)
})
onBeforeUnmount(() => io?.disconnect())

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') selected.value = Math.min(stages.length - 1, selected.value + 1)
  else if (e.key === 'ArrowLeft') selected.value = Math.max(0, selected.value - 1)
  else return
  e.preventDefault()
  const btn = chart.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[selected.value]
  btn?.focus()
}
</script>

<template>
  <div class="flex flex-col">
    <SectionHeading
      eyebrow="How fast I learn"
      title="From one language to a full toolkit"
      intro="Every tool and skill I picked up, stage by stage. Tap a column to see what that stage was and what it added."
    />

    <div class="grid grid-cols-1 gap-px border border-gray-200 bg-gray-200 lg:grid-cols-[1.35fr_1fr]">
      <!-- Chart -->
      <div class="flex flex-col gap-6 bg-white p-5 md:p-8">
        <div class="flex flex-wrap items-end gap-x-10 gap-y-4">
          <div>
            <div class="font-serif text-5xl leading-none text-black tabular-nums md:text-6xl">{{ total }}</div>
            <div class="mt-2 text-[12px] text-gray-500">tools and skills, starting from C in year 1</div>
          </div>
          <div>
            <div class="font-serif text-5xl leading-none text-black tabular-nums md:text-6xl">{{ stages[ojt]!.learned.length }}</div>
            <div class="mt-2 text-[12px] text-gray-500">new in my 240-hour OJT, all shipped to real users</div>
          </div>
        </div>

        <div
          ref="chart"
          class="grid h-64 items-end gap-1.5 md:h-72 md:gap-2"
          :style="{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }"
          role="tablist"
          aria-label="Learning stages"
          @keydown="onKey"
        >
          <button
            v-for="(s, i) in stages"
            :id="`stage-tab-${i}`"
            :key="s.short"
            type="button"
            role="tab"
            :aria-selected="selected === i"
            aria-controls="stage-panel"
            :tabindex="selected === i ? 0 : -1"
            class="group relative flex h-full flex-col justify-end"
            @click="selected = i"
            @mouseenter="selected = i"
          >
            <span
              class="mb-1.5 text-center font-mono text-[10px] tabular-nums transition-colors"
              :class="selected === i ? 'text-black' : 'text-gray-400'"
            >{{ totals[i] }}</span>
            <span
              class="bar flex w-full flex-col-reverse gap-[2px]"
              :class="shown ? 'is-shown' : ''"
              :style="{ height: `${(totals[i]! / total) * 100}%`, transitionDelay: `${i * 90}ms` }"
            >
              <span
                v-for="k in totals[i]"
                :key="k"
                class="block min-h-0 flex-1 transition-colors duration-200"
                :class="k > totals[i]! - s.learned.length
                  ? selected === i ? 'bg-emerald-500' : 'bg-black'
                  : selected === i ? 'bg-gray-300' : 'bg-gray-200'"
              ></span>
            </span>
            <span
              class="mt-2 block h-8 text-center text-[9px] font-bold uppercase leading-tight tracking-wider transition-colors md:text-[10px]"
              :class="selected === i ? 'text-black' : 'text-gray-400 group-hover:text-black'"
            >{{ s.short }}</span>
            <span
              class="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 transition-colors"
              :class="selected === i ? 'bg-black' : 'bg-transparent'"
              aria-hidden="true"
            ></span>
          </button>
        </div>
      </div>

      <!-- Detail -->
      <div
        id="stage-panel"
        role="tabpanel"
        :aria-labelledby="`stage-tab-${selected}`"
        class="flex flex-col gap-4 bg-white p-6 md:p-8"
      >
        <Transition name="swap" mode="out-in">
          <div :key="selected" class="flex flex-col gap-4">
            <span class="text-[10px] font-bold uppercase tracking-widest text-gray-500">
              {{ String(selected + 1).padStart(2, '0') }} · {{ stage.period }}
            </span>
            <h3 class="font-serif text-2xl leading-tight text-black md:text-[1.7rem]">{{ stage.title }}</h3>
            <p class="text-[14px] leading-relaxed text-gray-600">{{ stage.description }}</p>
            <div class="flex flex-col gap-2 border-t border-gray-200 pt-4">
              <span class="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                Added {{ stage.learned.length }} · {{ totals[selected] }} in total
              </span>
              <ul class="flex flex-wrap gap-1.5">
                <TechChip v-for="t in stage.learned" :key="t.name" :item="t" size="md" />
              </ul>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bar {
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.bar.is-shown {
  transform: scaleY(1);
}
.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.swap-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.swap-leave-to {
  opacity: 0;
}
</style>
