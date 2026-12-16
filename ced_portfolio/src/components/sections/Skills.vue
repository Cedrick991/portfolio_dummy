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
        class="ring-glow rounded-2xl border border-rule bg-card p-5 shadow-[0_1px_0_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_24px_48px_-28px_rgba(122,162,247,0.35)] md:p-6"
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
            class="group inline-flex items-center gap-2 rounded-lg border border-rule bg-paper-2 py-1.5 pl-1.5 pr-3 text-[14.5px] text-ink transition-all hover:-translate-y-0.5 hover:border-[#7aa2f7] hover:bg-[#292e42]"
          >
            <span class="flex h-7 w-7 items-center justify-center rounded-md bg-[#16161e] p-1 shadow-sm">
              <img v-if="logoFor(item)" :src="logoFor(item)" alt="" class="max-h-full max-w-full object-contain" loading="lazy" />
              <span v-else class="text-[11px] font-bold text-accent" aria-hidden="true">{{ item.slice(0, 2) }}</span>
            </span>
            {{ item }}
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
