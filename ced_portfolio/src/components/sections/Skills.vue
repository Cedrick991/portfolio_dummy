<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'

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
    <SectionHeading kicker="Skills" title="What I work with." intro="Everything here shows up in at least one project on this page." />
    <dl class="grid gap-x-12 md:grid-cols-2">
      <div v-for="(g, i) in groups" :key="g.title" v-reveal="(i % 2) * 60" class="border-t border-rule py-5">
        <dt class="text-[15px] text-copper">{{ g.title }}</dt>
        <dd class="mt-2 text-[17px] leading-relaxed text-ink">{{ g.items.join(', ') }}</dd>
      </div>
    </dl>
  </div>
</template>
