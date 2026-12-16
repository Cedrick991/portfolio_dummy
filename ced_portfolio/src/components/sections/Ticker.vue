<script setup lang="ts">
// Two bands of the tools I use, sliding in opposite directions.
const top = ['Rust', 'Python', 'TypeScript', 'C++', 'ESP32', 'Teensy 4.0', 'Raspberry Pi', 'KiCad', 'FreeRTOS', 'WebAssembly']
const bottom = ['LangGraph', 'FastAPI', 'React', 'React Native', 'Vue', 'Tauri', 'OpenCV', 'MobileNetV2', 'Ollama', 'MongoDB', 'Docker']
</script>

<template>
  <div class="relative overflow-hidden border-y-[1.5px] border-ink bg-copper py-4 text-card" aria-label="Tools I use">
    <div class="marquee -rotate-1 py-1">
      <ul class="marquee-track" style="--speed: 46s">
        <li v-for="(t, n) in [...top, ...top]" :key="n" class="display flex shrink-0 items-center gap-6 pr-6 text-[1.7rem] italic md:text-[2.2rem]" :aria-hidden="n >= top.length">
          {{ t }}<span class="text-sun not-italic" aria-hidden="true">✦</span>
        </li>
      </ul>
    </div>
    <div class="marquee mt-1 rotate-[0.6deg] bg-ink py-2">
      <ul class="marquee-track reverse" style="--speed: 52s">
        <li v-for="(t, n) in [...bottom, ...bottom]" :key="n" class="flex shrink-0 items-center gap-6 pr-6 font-mono text-[15px] uppercase tracking-[0.14em] text-sun" :aria-hidden="n >= bottom.length">
          {{ t }}<span class="text-copper" aria-hidden="true">/</span>
        </li>
      </ul>
    </div>
  </div>
</template>
