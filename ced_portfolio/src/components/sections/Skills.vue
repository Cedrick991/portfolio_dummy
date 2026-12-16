<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import { logoFor } from '../../data/logoFiles'

const groups: { title: string; items: string[] }[] = [
  { title: 'AI and machine learning', items: ['Claude', 'ChatGPT', 'Gemini', 'Qwen', 'Ollama', 'OpenRouter', 'Groq', 'LangGraph', 'LoRA', 'RAG', 'OpenCV', 'OCR'] },
  { title: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Rust', 'C++', 'C', 'Java', 'Kotlin', 'PHP', 'SQL'] },
  { title: 'Web and APIs', items: ['HTML', 'CSS', 'React', 'Vue', 'Tailwind CSS', 'Node.js', 'Express', 'FastAPI', 'Django', 'Flask', 'Laravel', 'Spring Boot', 'Socket.IO', 'WebSockets'] },
  { title: 'Mobile and desktop', items: ['React Native', 'Expo', 'Tauri', 'JavaFX', 'Android Studio'] },
  { title: 'Data', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Prisma', 'Firebase'] },
  { title: 'Embedded', items: ['ESP32', 'Arduino', 'Raspberry Pi', 'Teensy', 'PIC', 'FreeRTOS', 'PlatformIO'] },
  { title: 'Deploy and tools', items: ['Docker', 'Kubernetes', 'Linux', 'Git', 'GitHub', 'Vercel', 'Render', 'VS Code', 'MATLAB', 'Blender', 'Godot'] }
]
</script>

<template>
  <div>
    <SectionHeading kicker="Skills" title="What I work with." highlight="work with." :index="4" intro="Everything here shows up in at least one project on this page." />
    <div class="grid gap-5 md:grid-cols-2">
      <section
        v-for="(g, i) in groups"
        :key="g.title"
        v-reveal="(i % 2) * 60"
        class="ring-glow rounded-2xl border-2 border-rule bg-card p-5  transition-shadow hover:shadow-[4px_4px_0_0_#1f1a17] md:p-6"
        :class="i === groups.length - 1 ? 'md:col-span-2' : ''"
      >
        <h3 class="flex items-center justify-between font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-accent">
          {{ g.title }}
          <span class="tabular-nums text-muted">{{ g.items.length }}</span>
        </h3>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li
            v-for="item in g.items"
            :key="item"
            class="inline-flex min-h-[36px] items-center gap-1.5 border-[1.5px] border-ink bg-card px-2.5 py-1 font-mono text-[13px] text-ink transition-colors hover:bg-accent-soft"
          >
            <span v-if="logoFor(item)" class="flex h-6 w-6 items-center justify-center p-0.5">
              <img :src="logoFor(item)" alt="" class="max-h-full max-w-full object-contain" loading="lazy" />
            </span>
            {{ item }}
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
