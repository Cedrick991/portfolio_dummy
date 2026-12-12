<script setup lang="ts">
import pfp from '../../assets/pfp.jpg'
import coverFace from '../../assets/cover_face.jpg'
import myCV from '../../assets/cv/Unida_John_Cedrick_Resume_AI.pdf?url'

const pfpImage = pfp
const coverImage = coverFace 

interface HeroLink {
  label: string
  href: string
  external: boolean
  download?: boolean
  filled: boolean
  iconPath: string
}

const heroLinks: HeroLink[] = [
  {
    label: 'Email',
    href: 'mailto:unidacedrick80@gmail.com',
    external: false,
    filled: false,
    iconPath: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
  },
  {
    label: 'Resume',
    href: myCV,
    external: false,
    download: true,
    filled: false,
    iconPath: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4'
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Cedrick991',
    external: true,
    filled: true,
    iconPath: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z'
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/john-cedrick-unida-72b6a6397/',
    external: true,
    filled: true,
    iconPath: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'
  }
]

interface Milestone {
  period: string
  title: string
  description: string
}

interface Principle {
  title: string
  description: string
}

const principles: Principle[] = [
  {
    title: 'Plan before I build',
    description: 'I work through the approach step by step and check that it is compatible and right before committing to it, instead of building on assumptions.'
  },
  {
    title: 'Performance first, design close behind',
    description: 'I care about both, but if I have to choose, I lean toward performance: a fast, reliable system before a polished one.'
  },
  {
    title: "Verify, don't guess",
    description: 'When something breaks, I confirm the actual cause instead of assuming it. Debugging across both hardware and software comes fast because of that habit.'
  },
  {
    title: "AI as a development tool",
    description: "I use AI to accelerate development without outsourcing the thinking. Architecture, tradeoffs, and implementation stay in my hands."
  },
  {
    title: "Aesthetic versatility through iteration",
    description: "Whether mapping out a stark minimalist interface, a chaotic maximalist scene, or nostalgic retro pixel art, I build interactive demos to prove the concept. Using tools like Three.js and spatial animation, I ensure the visual language actively serves the experience."
  }
]

const milestones: Milestone[] = [
  {
    period: 'Childhood',
    title: 'Self-taught, before any formal class',
    description: 'Picked up Python, JavaScript, and C++ on my own, and took apart electronics just to understand how they worked, then put them back together.'
  },
  {
    period: 'Year 1',
    title: 'First language: C',
    description: 'Learned programming fundamentals through C: control flow, functions, and how code actually runs underneath.'
  },
  {
    period: 'Year 1 – 2',
    title: 'Data structures and algorithms in C++',
    description: 'Moved into C++ for data structures, algorithms, and how to structure code that scales past a single file.'
  },
  {
    period: 'Year 2',
    title: 'Object-oriented programming in Java',
    description: 'Learned OOP properly through Java: classes, inheritance, and designing around objects instead of just procedures.'
  },
  {
    period: 'Electives',
    title: 'Python for data analysis, Vue and Django for full-stack work',
    description: 'Elective coursework added Python for data analysis, then Vue on the frontend paired with Django on the backend.'
  },
  {
    period: 'Software Design',
    title: 'Vet Clinic, solo full-stack and DevOps',
    description: 'Built a veterinary appointment and records platform alone, end to end: frontend, backend, database, and deployment.'
  },
  {
    period: 'On-the-Job Training',
    title: 'CedLMS, first production system',
    description: 'Built a learning management system during OJT with no hosting budget: first time with React, TypeScript, Express, and MongoDB, and first time handling real infrastructure, security testing, and AI integration end to end.'
  },
  {
    period: 'Creative Tech',
    title: 'Games, 3D, and Spatial Animation',
    description: 'Expanded beyond traditional UIs into game development and interactive 3D. Building demos that explore diverse aesthetics—from retro pixel art to maximalism—using tools like Three.js, Godot, and custom spatial animations.'
  },
  {
    period: 'Now',
    title: 'Software, hardware, and AI',
    description: 'Working across full-stack web, embedded hardware, and mobile, and using AI to move faster without skipping the fundamentals.'
  }
]
</script>

<template>
  <div class="animate-fade-in flex flex-col gap-10">

    <div class="flex flex-col gap-5 border-b border-gray-100 pb-10">
      <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 block">
        Open to junior AI / automation / full-stack roles, available immediately
      </span>
      <h2 class="text-4xl md:text-5xl font-serif text-black">John Cedrick F. Unida</h2>
      <p class="max-w-2xl text-[17px] leading-relaxed text-gray-700">
        Computer Engineering student building AI agents, full-stack apps and robots.
      </p>
      <ul class="flex flex-wrap gap-3">
        <li v-for="link in heroLinks" :key="link.label">
          <a
            :href="link.href"
            :download="link.download ? 'Unida_John_Cedrick_Resume_AI.pdf' : undefined"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 border border-black text-[11px] font-bold tracking-widest uppercase text-black bg-white hover:bg-black hover:text-white transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <svg class="w-3.5 h-3.5" :fill="link.filled ? 'currentColor' : 'none'" stroke="currentColor" :stroke-width="link.filled ? 0 : 2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" :d="link.iconPath" /></svg>
            <span>{{ link.label }}</span>
          </a>
        </li>
      </ul>
    </div>

    <div class="flex flex-col md:flex-row-reverse md:items-start justify-between gap-8 border-b border-gray-100 pb-10">
      
      <div class="relative group self-center md:self-start shrink-0 h-44 w-44 md:h-48 md:w-48 select-none">
        <div class="absolute -inset-2 rounded-2xl border-2 border-dashed border-gray-200 group-hover:border-black group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none"></div>
        <div class="absolute -inset-3 border-t-2 border-l-2 border-gray-300 w-4 h-4 rounded-tl-lg group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 ease-out"></div>
        <div class="absolute -inset-3 border-b-2 border-r-2 border-gray-300 w-4 h-4 bottom-0 right-0 rounded-br-lg group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500 ease-out"></div>

        <div class="w-full h-full rounded-xl overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center relative shadow-sm transition-transform duration-500 group-hover:scale-[1.02] group-hover:shadow-md">
          
          <div class="absolute inset-0 bg-grid-pattern opacity-10 group-hover:opacity-15 transition-opacity duration-500"></div>

          <div v-if="!pfpImage" class="absolute inset-0 flex flex-col items-center justify-center text-gray-500 group-hover:text-black transition-colors duration-500">
            <span class="absolute top-2 left-3 text-[7px] font-mono tracking-widest text-gray-300 group-hover:text-gray-500 select-none">CED_01 // PFP</span>
            <span class="absolute bottom-2 right-3 text-[7px] font-mono tracking-widest text-gray-300 group-hover:text-gray-500 select-none">[45° 110]</span>

            <svg class="w-20 h-20 md:w-24 md:h-24 opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.25">
              <circle cx="50" cy="40" r="18" stroke-dasharray="2 3" class="opacity-40" />
              <circle cx="50" cy="50" r="44" stroke-dasharray="3 4" class="opacity-20 animate-[spin_60s_linear_infinite]" />
              <path d="M50 25 C43 25 38 30 38 37 C38 41 40 45 44 47 C43 51 40 54 36 56 C30 59 26 67 26 75 L74 75 C74 67 70 59 64 56 C60 54 57 51 56 47 C60 45 62 41 62 37 C62 30 57 25 50 25 Z" stroke-linejoin="round" />
              <path d="M30 65 L40 59 L44 59" class="opacity-50 group-hover:opacity-100 transition-opacity" />
              <circle cx="30" cy="65" r="1.5" fill="currentColor" class="opacity-50 group-hover:opacity-100" />
              <path d="M70 65 L60 59 L56 59" class="opacity-50 group-hover:opacity-100 transition-opacity" />
              <circle cx="70" cy="65" r="1.5" fill="currentColor" class="opacity-50 group-hover:opacity-100" />
              <circle cx="50" cy="37" r="1" fill="currentColor" class="opacity-60" />
              <circle cx="53" cy="37" r="1" fill="currentColor" class="opacity-60" />
              <path d="M50 31 L50 21" stroke-dasharray="1 1.5" class="opacity-40" />
            </svg>
            <span class="text-[9px] font-bold tracking-widest uppercase mt-1 opacity-40 group-hover:opacity-100">PLACEHOLDER</span>
          </div>

            <div v-else class="w-full h-full relative">
              <img 
                :src="pfpImage" 
                alt="Cedrick profile photo" 
                class="absolute inset-0 w-full h-full object-cover grayscale opacity-90 group-hover:opacity-100 transition-all duration-700 ease-out" 
              />
              <img 
                v-if="coverImage"
                :src="coverImage" 
                alt="Covered face overlay" 
                class="absolute inset-0 w-full h-full object-cover grayscale opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" 
              />
            </div>

        </div>
      </div>

      <div class="flex flex-col gap-4 flex-grow max-w-2xl">
        <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 block">Background</span>
        <h3 class="text-4xl font-serif text-black">About Me</h3>
        <p class="text-[15px] leading-relaxed text-gray-500">
          I've been building things since I was a kid, teaching myself Python, JavaScript, and C++ before I ever took a class, and taking apart electronics just to see how they worked. That grew into a formal path through C, C++, Java, and full-stack web development in Computer Engineering, then into real production work on CedLMS: hosting, security testing, and AI integration under real constraints. I also build games and interactive 3D demos, in styles from stark minimalism to retro pixel art. I move quickly across software and hardware, and I pick up new tools fast.
        </p>
      </div>

    </div>

    <ol class="relative flex flex-col gap-8 border-l border-gray-200 pl-6">
      <li v-for="milestone in milestones" :key="milestone.title" class="relative">
        <span class="absolute -left-[1.65rem] top-1.5 h-2.5 w-2.5 rounded-full bg-black" aria-hidden="true"></span>
        <span class="text-[10px] font-bold uppercase tracking-widest text-gray-500">{{ milestone.period }}</span>
        <h3 class="mt-1 font-serif text-lg text-black">{{ milestone.title }}</h3>
        <p class="mt-1 max-w-2xl text-[14px] leading-relaxed text-gray-500">{{ milestone.description }}</p>
      </li>
    </ol>

    <div class="flex flex-col gap-4">
      <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 block">How I Build</span>
      <div class="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-200">
        <div
          v-for="principle in principles"
          :key="principle.title"
          class="flex flex-col gap-2 p-6 border-r border-b border-gray-200 bg-white hover:bg-gray-50 transition-colors duration-300"
        >
          <h3 class="font-serif text-lg text-black">{{ principle.title }}</h3>
          <p class="text-[14px] leading-relaxed text-gray-500">{{ principle.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .animate-fade-in { animation: none; }
}

.bg-grid-pattern {
  background-image: 
    radial-gradient(circle, #e5e7eb 1.5px, transparent 1.5px),
    linear-gradient(to right, #f3f4f6 1px, transparent 1px),
    linear-gradient(to bottom, #f3f4f6 1px, transparent 1px);
  background-size: 14px 14px;
}
</style>