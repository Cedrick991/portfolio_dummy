<script setup lang="ts">
import { capabilities, projectsFor } from '../../data/capabilities'
import { showCapability } from '../../stores/projectFilter'
import SectionHeading from '../SectionHeading.vue'
import TechChip from '../TechChip.vue'
import ArrowIcon from '../ArrowIcon.vue'
import CapabilityMotif from './CapabilityMotif.vue'
</script>

<template>
  <div class="flex flex-col">
    <SectionHeading
      eyebrow="What I can do"
      title="Four kinds of work, one engineer"
      intro="I work across the whole stack, from the circuit to the agent that writes the code. Pick one to see the projects behind it."
    />

    <ul class="grid grid-cols-1 gap-px border border-gray-200 bg-gray-200 md:grid-cols-2">
      <li v-for="(cap, i) in capabilities" :key="cap.id" v-reveal="(i % 2) * 90" class="flex bg-white">
        <article class="group flex w-full flex-col gap-5 p-6 md:p-8 transition-colors duration-300 hover:bg-gray-50">
          <div class="flex items-start justify-between gap-6">
            <div class="flex flex-col gap-2">
              <span class="font-serif text-sm tabular-nums text-gray-400">{{ cap.index }}</span>
              <h3 class="font-serif text-2xl leading-tight text-black md:text-[1.7rem]">{{ cap.title }}</h3>
            </div>
            <div class="w-28 shrink-0 text-black md:w-32">
              <CapabilityMotif :kind="cap.id" />
            </div>
          </div>

          <p class="text-[15px] leading-relaxed text-gray-600">{{ cap.pitch }}</p>

          <ul class="flex flex-col gap-2.5 border-t border-gray-200 pt-5">
            <li v-for="line in cap.proof" :key="line" class="flex gap-3 text-[14px] leading-relaxed text-gray-700">
              <span class="mt-[0.6rem] h-px w-3 shrink-0 bg-black" aria-hidden="true"></span>
              {{ line }}
            </li>
          </ul>

          <ul class="flex flex-wrap gap-1.5" :aria-label="`${cap.title} tools`">
            <TechChip v-for="t in cap.stack" :key="t.name" :item="t" />
          </ul>

          <button
            type="button"
            class="mt-auto inline-flex min-h-[44px] items-center justify-between gap-3 border border-black px-4 text-[10px] font-bold uppercase tracking-widest text-black transition-colors duration-300 hover:bg-black hover:text-white"
            @click="showCapability(cap.id)"
          >
            See the {{ projectsFor(cap.id).length }} projects
            <ArrowIcon />
          </button>
        </article>
      </li>
    </ul>
  </div>
</template>
