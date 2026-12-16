<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'

const principles = [
  { title: 'Plan before I build', text: 'I work through the approach step by step and check it before committing, instead of building on assumptions.' },
  { title: 'Performance first, design close behind', text: 'I care about both, but if I have to choose, a fast, reliable system comes before a polished one.' },
  { title: "Verify, don't guess", text: 'When something breaks, I confirm the actual cause. That habit makes debugging across hardware and software fast.' },
  { title: 'AI as a development tool', text: 'AI speeds up my work without doing my thinking. Architecture, tradeoffs and implementation stay in my hands.' }
]

const coursework = ['Digital Signal Processing', 'Computer Organization and Architecture', 'Database Systems', 'Computer Networks', 'Object-Oriented Programming', 'Logic Design', 'Emerging Technologies in CpE']
</script>

<template>
  <div>
    <SectionHeading kicker="About" title="Software, hardware, and the AI in between." highlight="the AI in between." :index="9" />
    <div class="grid gap-12 md:grid-cols-12">
      <div v-reveal class="flex flex-col gap-5 text-[17px] leading-relaxed text-ink-2 md:col-span-7">
        <p>
          I've been building things since I was a kid, teaching myself Python, JavaScript and C++ before I ever took a class, and taking apart electronics just to see how they worked. That grew into a formal path through C, C++, Java and full-stack web development in Computer Engineering, then into real production work on CedLMS: hosting, security testing and AI integration under real constraints.
        </p>
        <p>
          Lately my focus is AI automation: agents that hand work to other agents, fine-tuned local models, and vision pipelines that run on cheap hardware. I use AI tools every day to research, code and test, and I keep what they produce reliable with validation, retries and logging.
        </p>

        <div class="mt-4 border-t border-rule pt-6">
          <p class="text-[15px] text-copper">Education</p>
          <p class="display mt-2 text-2xl text-ink">B.S. Computer Engineering</p>
          <p class="text-[15px] text-muted">Cagayan State University, Carig Campus, Tuguegarao City · 4th year, graduating 2027</p>
          <p class="mt-3 text-[15px] leading-relaxed text-ink-2"><span class="text-ink">Coursework:</span> {{ coursework.join(', ') }}</p>
        </div>
      </div>

      <div v-reveal="80" class="md:col-span-5">
        <p class="text-[15px] text-copper">How I build</p>
        <ul class="mt-2">
          <li v-for="p in principles" :key="p.title" class="border-b border-rule py-4">
            <p class="text-[17px] text-ink">{{ p.title }}</p>
            <p class="mt-1 text-[15px] leading-relaxed text-ink-2">{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
