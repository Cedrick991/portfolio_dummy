<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { profile } from '../../data/profile'
import LatestRepos from '../sections/LatestRepos.vue'

// My GitHub contribution calendar, one square per day for the last year.
// The data comes from /api/github-contributions (a small Vercel function),
// because the browser can't read GitHub's calendar page directly.

interface Day {
  date: string
  level: number
}

const days = ref<Day[]>([])
const total = ref<number | null>(null)
const state = ref<'loading' | 'ready' | 'error'>('loading')
const scroller = ref<HTMLElement | null>(null)

// Columns of 7 days, Sunday at the top, like GitHub draws it.
const weeks = computed(() => {
  const cols: (Day | null)[][] = []
  if (!days.value.length) return cols
  const first = new Date(days.value[0]!.date + 'T00:00:00Z').getUTCDay()
  let col: (Day | null)[] = Array.from({ length: first }, () => null)
  for (const d of days.value) {
    col.push(d)
    if (col.length === 7) {
      cols.push(col)
      col = []
    }
  }
  if (col.length) cols.push(col)
  return cols
})

const levelClass = ['bg-[#eef1f5]', 'bg-[#c7d7fe]', 'bg-[#8fb0f8]', 'bg-[#4f7ce8]', 'bg-[#1d4ed8]']
const label = (d: Day) => new Date(d.date + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

onMounted(async () => {
  try {
    const res = await fetch('/api/github-contributions')
    if (!res.ok) throw new Error(String(res.status))
    const data = (await res.json()) as { total: number | null; days: Day[] }
    days.value = data.days
    total.value = data.total
    state.value = 'ready'
    // On a phone the newest weeks are what matter, so start scrolled to the end.
    await nextTick()
    if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth
  } catch {
    state.value = 'error'
  }
})
</script>

<template>
  <div>
    <div class="rounded-xl border border-rule p-4 sm:p-6">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <p class="text-[15px] font-semibold text-ink">
          <template v-if="state === 'ready' && total !== null">{{ total.toLocaleString('en-US') }} contributions in the last year</template>
          <template v-else>Contributions in the last year</template>
        </p>
        <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-[14px] text-muted">@Cedrick991 on GitHub<span class="sr-only">, opens in a new tab</span></a>
      </div>

      <div v-if="state === 'ready'" ref="scroller" class="mt-4 overflow-x-auto pb-1">
        <div class="flex w-max gap-[3px]" role="img" :aria-label="total !== null ? `${total} GitHub contributions in the last year` : 'GitHub contributions in the last year'">
          <div v-for="(w, i) in weeks" :key="i" class="flex flex-col gap-[3px]">
            <span
              v-for="(d, j) in w"
              :key="j"
              class="block h-[11px] w-[11px] rounded-[2px]"
              :class="d ? levelClass[d.level] ?? levelClass[0] : 'bg-transparent'"
              :title="d ? label(d) : undefined"
            ></span>
          </div>
        </div>
      </div>
      <p v-else-if="state === 'loading'" class="mt-4 text-[14px] text-muted">Loading activity from GitHub…</p>
      <p v-else class="mt-4 text-[14px] text-ink-2">
        GitHub didn't answer just now.
        <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link">See my activity on GitHub</a>.
      </p>

      <div v-if="state === 'ready'" class="mt-3 flex items-center justify-end gap-1.5 text-[12px] text-muted" aria-hidden="true">
        Less
        <span v-for="c in levelClass" :key="c" class="h-[10px] w-[10px] rounded-[2px]" :class="c"></span>
        More
      </div>
    </div>

    <div class="mt-10">
      <LatestRepos compact />
    </div>
  </div>
</template>
