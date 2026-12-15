<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// One job through Ced Agency, step by step. The stages are the app's real
// pipeline; the job itself is an example.
const nodes = [
  { id: 'ceo', label: 'CEO chat', sub: 'Brief in plain words' },
  { id: 'plan', label: 'Planner', sub: 'LangGraph task board' },
  { id: 'route', label: 'Router', sub: '12 roles, no model call' },
  { id: 'build', label: 'Role agents', sub: 'Docker sandbox' },
  { id: 'gate', label: 'Gates', sub: 'Syntax, QA, senior review' },
  { id: 'pr', label: 'Pull request', sub: 'Never pushes to main' }
] as const
type NodeId = (typeof nodes)[number]['id']

interface Beat {
  node: NodeId
  tone?: 'reject' | 'pass'
  log: string
}

const beats: Beat[] = [
  { node: 'ceo', log: 'ceo     › goal: "add a login page with rate limiting"' },
  { node: 'ceo', log: 'ceo     › no duplicate job found, starting' },
  { node: 'plan', log: 'planner › 4 tasks: route, form, limiter, tests' },
  { node: 'route', log: 'router  › backend → senior dev · form → frontend · tests → QA' },
  { node: 'build', log: 'agents  › writing 6 files in the sandbox (local model, $0)' },
  { node: 'gate', tone: 'reject', log: 'qa      › rejected: limiter has no test for the lockout' },
  { node: 'build', log: 'agents  › fix: adds lockout test, reruns suite' },
  { node: 'gate', tone: 'pass', log: 'review  › syntax ok · QA ok · senior dev approved' },
  { node: 'pr', log: 'github  › branch job/login-page → pull request opened' }
]

const step = ref(0)
const playing = ref(false)
const root = ref<HTMLElement | null>(null)
let timer = 0
let inView = false
let io: IntersectionObserver | null = null

const beat = computed(() => beats[step.value]!)
const visibleLog = computed(() => beats.slice(0, step.value + 1))
const nodeState = (id: NodeId) => {
  const b = beat.value
  if (b.node === id) return b.tone ?? 'active'
  const seen = beats.slice(0, step.value).some((x) => x.node === id)
  return seen ? 'done' : 'idle'
}

function tick() {
  timer = 0
  if (!playing.value || !inView) return
  step.value = step.value >= beats.length - 1 ? 0 : step.value + 1
  schedule()
}
function schedule() {
  if (timer || !playing.value || !inView) return
  const hold = step.value === beats.length - 1 ? 3200 : beat.value.tone ? 2200 : 1500
  timer = window.setTimeout(tick, hold)
}
function toggle() {
  playing.value = !playing.value
  if (playing.value) schedule()
  else {
    window.clearTimeout(timer)
    timer = 0
  }
}
function go(i: number) {
  step.value = i
  window.clearTimeout(timer)
  timer = 0
  schedule()
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) step.value = beats.length - 1
  playing.value = !reduce
  io = new IntersectionObserver(([e]) => {
    inView = !!e?.isIntersecting
    if (inView) schedule()
  })
  if (root.value) io.observe(root.value)
})
onBeforeUnmount(() => {
  window.clearTimeout(timer)
  io?.disconnect()
})
</script>

<template>
  <div ref="root" class="flex flex-col border border-neutral-800 bg-neutral-950">
    <div class="flex items-center justify-between gap-3 border-b border-neutral-800 px-4 py-3">
      <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">Ced Agency · one job, example run</span>
      <button
        type="button"
        class="min-h-[36px] px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300 hover:text-white"
        @click="toggle"
      >
        {{ playing ? 'Pause' : 'Play' }}
      </button>
    </div>

    <!-- Pipeline -->
    <ol class="grid grid-cols-2 gap-px bg-neutral-800 sm:grid-cols-3 lg:grid-cols-6">
      <li
        v-for="(n, i) in nodes"
        :key="n.id"
        class="relative flex min-h-[104px] flex-col justify-between gap-3 p-4 transition-colors duration-300"
        :class="{
          'bg-white text-black': nodeState(n.id) === 'active',
          'bg-red-500 text-white': nodeState(n.id) === 'reject',
          'bg-emerald-400 text-black': nodeState(n.id) === 'pass',
          'bg-neutral-900 text-white': nodeState(n.id) === 'done',
          'bg-neutral-950 text-neutral-500': nodeState(n.id) === 'idle'
        }"
      >
        <span class="font-mono text-[10px] tabular-nums opacity-60">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="flex flex-col gap-1">
          <span class="font-serif text-lg leading-tight">{{ n.label }}</span>
          <span class="text-[11px] leading-snug opacity-70">{{ n.sub }}</span>
        </span>
        <span
          v-if="n.id === 'build'"
          class="absolute right-3 top-3 grid grid-cols-4 gap-1"
          aria-hidden="true"
        >
          <span
            v-for="r in 12"
            :key="r"
            class="h-1.5 w-1.5 rounded-full"
            :class="nodeState('build') === 'active' && r % 4 !== 0 ? 'bg-black' : 'bg-current opacity-30'"
          ></span>
        </span>
      </li>
    </ol>

    <!-- Log -->
    <div class="grid grid-cols-1 border-t border-neutral-800 lg:grid-cols-[1fr_auto]">
      <ol class="flex min-h-[220px] flex-col justify-end gap-1 p-4 font-mono text-[11px] leading-relaxed md:text-[12px]" aria-live="polite">
        <li
          v-for="(b, i) in visibleLog"
          :key="i"
          class="log-line"
          :class="{
            'text-red-400': b.tone === 'reject',
            'text-emerald-400': b.tone === 'pass',
            'text-white': !b.tone && i === step,
            'text-neutral-500': !b.tone && i !== step
          }"
        >
          {{ b.log }}
        </li>
      </ol>
      <div class="flex items-center gap-1.5 border-t border-neutral-800 px-4 py-3 lg:border-l lg:border-t-0 lg:flex-col lg:justify-center">
        <button
          v-for="(b, i) in beats"
          :key="i"
          type="button"
          class="flex h-6 w-6 items-center justify-center"
          :aria-label="`Show step ${i + 1}`"
          :aria-current="i === step ? 'step' : undefined"
          @click="go(i)"
        >
          <span
            class="block h-1.5 w-1.5 rounded-full transition-colors"
            :class="i === step ? 'bg-white' : b.tone === 'reject' ? 'bg-red-500/60' : 'bg-neutral-600'"
          ></span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.log-line {
  animation: in 0.35s ease-out both;
}
@keyframes in {
  from { opacity: 0; transform: translateY(4px); }
}
</style>
