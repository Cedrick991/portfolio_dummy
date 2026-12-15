<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import { tech, type Tech } from '../../data/logos'

interface SkillGroup {
  title: string
  description: string
  skills: Tech[]
}

const groups: SkillGroup[] = [
  {
    title: 'AI & Machine Learning',
    description: 'Agents, fine-tuning, vision and retrieval, used in shipped systems.',
    skills: [
      tech('Claude', 'claude'),
      tech('ChatGPT', 'chatgpt'),
      tech('Gemini', 'gemini'),
      tech('Qwen', 'qwen'),
      tech('Ollama', 'ollama'),
      tech('OpenRouter', 'open_router'),
      tech('Groq'),
      tech('LangGraph'),
      tech('LoRA'),
      tech('RAG'),
      tech('OpenCV', 'opencv'),
      tech('OCR', 'ocr')
    ]
  },
  {
    title: 'Languages',
    description: 'For firmware, systems code, web apps and mobile apps.',
    skills: [
      tech('Python', 'python'),
      tech('TypeScript', 'typescript'),
      tech('JavaScript', 'javascript'),
      tech('Rust', 'rust'),
      tech('C++', 'cpp_logo'),
      tech('C', 'c'),
      tech('Java', 'java'),
      tech('Kotlin', 'kotlin'),
      tech('PHP', 'php'),
      tech('SQL')
    ]
  },
  {
    title: 'Web & APIs',
    description: 'Front ends, REST APIs and real-time features.',
    skills: [
      tech('HTML5', 'html-5'),
      tech('CSS3', 'css'),
      tech('React', 'react_logo'),
      tech('Vue', 'vue'),
      tech('Tailwind CSS', 'tailwindcss'),
      tech('Node.js', 'node_js'),
      tech('Express', 'expressjs'),
      tech('FastAPI', 'fastapi'),
      tech('Django', 'django'),
      tech('Flask', 'flask'),
      tech('Laravel', 'laravel'),
      tech('Spring Boot', 'spring_boot'),
      tech('Socket.IO', 'socketio'),
      tech('WebSockets', 'websockets')
    ]
  },
  {
    title: 'Mobile & Desktop',
    description: 'Android apps and native desktop tools.',
    skills: [
      tech('React Native', 'react_native'),
      tech('Expo', 'expo'),
      tech('Tauri', 'tauri'),
      tech('JavaFX', 'javaFX'),
      tech('Android Studio', 'android_studio')
    ]
  },
  {
    title: 'Data',
    description: 'Storing, querying and caching application data.',
    skills: [
      tech('MongoDB', 'mongodb'),
      tech('PostgreSQL', 'postgres'),
      tech('MySQL', 'Mysql'),
      tech('Redis', 'redis'),
      tech('Prisma', 'prisma'),
      tech('Firebase', 'firebase')
    ]
  },
  {
    title: 'Embedded & Hardware',
    description: 'Microcontrollers and boards for sensing, control and robotics.',
    skills: [
      tech('ESP32', 'esp32'),
      tech('Arduino', 'arduino_ide'),
      tech('Raspberry Pi', 'raspberry_pi'),
      tech('Teensy'),
      tech('PIC', 'PIC'),
      tech('FreeRTOS', 'freertos'),
      tech('PlatformIO', 'platform_io')
    ]
  },
  {
    title: 'Deploy & Tools',
    description: 'Shipping, hosting and day-to-day tooling.',
    skills: [
      tech('Docker', 'docker'),
      tech('Kubernetes', 'kubernetes'),
      tech('Linux', 'linux'),
      tech('Git', 'git'),
      tech('GitHub', 'github'),
      tech('Vercel', 'vercel'),
      tech('Render', 'render'),
      tech('VS Code', 'vs_code'),
      tech('MATLAB', 'matlab'),
      tech('Blender', 'blender'),
      tech('Godot', 'godot')
    ]
  }
]

const initials = (name: string) => name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2)
</script>

<template>
  <div class="flex flex-col">
    <SectionHeading
      eyebrow="Skills"
      title="Tech Stack"
      intro="The tools I reach for, grouped by the kind of work."
    />

    <div class="flex flex-col">
      <section
        v-for="(group, index) in groups"
        :key="group.title"
        v-reveal
        class="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 md:gap-10 border-b border-gray-200 py-10 first:pt-0 last:border-0"
        :aria-labelledby="`skills-${index}`"
      >
        <div class="flex flex-col gap-2">
          <h3 :id="`skills-${index}`" class="text-[10px] font-bold tracking-widest uppercase text-black">
            {{ String(index + 1).padStart(2, '0') }} / {{ group.title }}
          </h3>
          <p class="text-xs text-gray-500 leading-relaxed md:max-w-[220px]">{{ group.description }}</p>
        </div>

        <ul class="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7">
          <li v-for="skill in group.skills" :key="skill.name" class="group flex flex-col items-center gap-3 text-center">
            <div class="flex h-10 w-10 items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1">
              <img
                v-if="skill.logo"
                :src="skill.logo"
                alt=""
                loading="lazy"
                decoding="async"
                class="max-h-full max-w-full object-contain grayscale-[35%] group-hover:grayscale-0 transition-[filter] duration-300"
              />
              <span
                v-else
                class="flex h-9 w-9 items-center justify-center border border-gray-300 font-serif text-sm text-gray-500 group-hover:border-black group-hover:text-black transition-colors"
                aria-hidden="true"
              >{{ initials(skill.name) }}</span>
            </div>
            <span class="text-[10px] font-bold tracking-widest uppercase text-gray-500 group-hover:text-black transition-colors duration-300">
              {{ skill.name }}
            </span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
