<script setup lang="ts">
import pfp from '../../assets/pfp.jpg'
import coverFace from '../../assets/cover_face.jpg'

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
</script>

<template>
  <div class="flex flex-col gap-12">

    <!-- About -->
    <div class="flex flex-col md:flex-row-reverse md:items-start justify-between gap-10 border-b border-gray-200 pb-12">

      <div v-reveal class="relative group self-center md:self-start shrink-0 h-48 w-48 md:h-56 md:w-56 select-none">
        <div class="absolute -inset-2 rounded-2xl border-2 border-dashed border-gray-200 group-hover:border-black group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none"></div>
        <div class="absolute -inset-3 border-t-2 border-l-2 border-gray-300 w-4 h-4 rounded-tl-lg group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 ease-out"></div>
        <div class="absolute -inset-3 border-b-2 border-r-2 border-gray-300 w-4 h-4 bottom-0 right-0 rounded-br-lg group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500 ease-out"></div>

        <div class="w-full h-full rounded-xl overflow-hidden border border-gray-200 bg-gray-50 relative shadow-sm transition-transform duration-500 group-hover:scale-[1.02] group-hover:shadow-md">
          <img
            :src="pfp"
            alt="Portrait of John Cedrick Unida"
            width="448"
            height="448"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover grayscale opacity-95 group-hover:opacity-100 transition-opacity duration-700 ease-out"
          />
          <img
            :src="coverFace"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover grayscale opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
          />
        </div>
      </div>

      <div v-reveal class="flex flex-col gap-4 flex-grow max-w-2xl">
        <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 block">Background</span>
        <h2 class="text-4xl md:text-[2.75rem] font-serif text-black leading-tight">About me</h2>
        <p class="text-[15px] leading-relaxed text-gray-600">
          I've been building things since I was a kid, teaching myself Python, JavaScript, and C++ before I ever took a class, and taking apart electronics just to see how they worked. That grew into a formal path through C, C++, Java, and full-stack web development in Computer Engineering, then into real production work on CedLMS: hosting, security testing, and AI integration under real constraints. I also build games and interactive 3D demos, in styles from stark minimalism to retro pixel art. I move quickly across software and hardware, and I pick up new tools fast.
        </p>
        <p class="text-[15px] leading-relaxed text-gray-600">
          Lately my focus is AI automation: agents that delegate work to other agents, fine-tuned local models, and vision pipelines that run on cheap hardware. I use AI tools every day to research, code and test, and I keep the systems they produce reliable with validation, retries and logging.
        </p>
      </div>

    </div>

    <!-- Principles -->
    <div class="flex flex-col gap-4">
      <span v-reveal class="text-[10px] uppercase tracking-widest font-bold text-gray-500 block">How I Build</span>
      <div class="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-200">
        <div
          v-for="(principle, i) in principles"
          :key="principle.title"
          v-reveal="(i % 2) * 80"
          class="flex flex-col gap-2 p-6 border-r border-b border-gray-200 bg-white hover:bg-gray-50 transition-colors duration-300"
        >
          <span class="font-serif text-sm text-gray-400 tabular-nums">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="font-serif text-lg text-black">{{ principle.title }}</h3>
          <p class="text-[14px] leading-relaxed text-gray-500">{{ principle.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
