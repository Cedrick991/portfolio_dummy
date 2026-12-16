<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import SectionHeading from '../SectionHeading.vue'

// The simulator only loads when a visitor scrolls near it.
const PidLab = defineAsyncComponent(() => import('../lab/PidLab.vue'))
</script>

<template>
  <div>
    <SectionHeading
      dark
      kicker="Try it"
      title="The line-follower's brain, running in your browser."
      highlight="running in your browser."
      :index="7"
      intro="The same PID steering loop I tuned for the championship robot, rewritten in Rust and compiled to WebAssembly. Pick a tune or drag the gains and watch how the robot handles the track."
    />
    <div v-reveal>
      <PidLab />
    </div>
    <p v-reveal class="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#1f1a17]">
      Too little Kd and it wobbles off the curves. Too much Kp and it overshoots. The real robot runs the same loop at 500 times a second on an ESP32.
    </p>
  </div>
</template>
