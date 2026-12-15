<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

// Both demos load only when the visitor scrolls near them.
const PidLab = defineAsyncComponent(() => import('../lab/PidLab.vue'))
const AgencyFlow = defineAsyncComponent(() => import('../lab/AgencyFlow.vue'))
</script>

<template>
  <div class="flex flex-col gap-16">
    <header v-reveal class="flex flex-col gap-3 border-b border-neutral-800 pb-8">
      <span class="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Lab · live demos</span>
      <h2 class="font-serif text-4xl leading-tight text-white md:text-[2.75rem]">Don't take my word for it. Run it.</h2>
      <p class="max-w-2xl text-[15px] leading-relaxed text-neutral-400">
        Two of my systems, rebuilt to run in your browser. Change the settings and watch what happens.
      </p>
    </header>

    <div class="flex flex-col gap-6">
      <div v-reveal class="grid grid-cols-1 gap-4 md:grid-cols-[auto_1fr] md:gap-10">
        <span class="font-serif text-sm tabular-nums text-neutral-500">01</span>
        <div class="flex flex-col gap-2">
          <h3 class="font-serif text-2xl text-white md:text-3xl">Tune my line-follower</h3>
          <p class="max-w-2xl text-[15px] leading-relaxed text-neutral-400">
            The PID steering idea behind my championship robot, written in Rust and compiled to WebAssembly.
            It simulates 8 IR sensors, motor lag and the real track width. Pick <span class="text-white">P only</span>
            to see why the derivative term matters.
          </p>
        </div>
      </div>
      <PidLab />
    </div>

    <div class="flex flex-col gap-6">
      <div v-reveal class="grid grid-cols-1 gap-4 md:grid-cols-[auto_1fr] md:gap-10">
        <span class="font-serif text-sm tabular-nums text-neutral-500">02</span>
        <div class="flex flex-col gap-2">
          <h3 class="font-serif text-2xl text-white md:text-3xl">Watch Ced Agency run a job</h3>
          <p class="max-w-2xl text-[15px] leading-relaxed text-neutral-400">
            My multi-agent app plans a goal, routes each task to one of 12 roles, and won't ship code until it passes
            its gates. Here one file gets rejected by QA and fixed before the pull request opens.
          </p>
        </div>
      </div>
      <AgencyFlow />
    </div>
  </div>
</template>
