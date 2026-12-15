<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import office from '../../assets/work/agency-office.webp'
import aiLab from '../../assets/work/agency-ailab.webp'
import pcbStudio from '../../assets/work/agency-pcb.webp'
import cedlms from '../../assets/work/cedlms.webp'
import dsp from '../../assets/work/dsp.webp'
import lineCert from '../../assets/work/line-follower-cert.webp'

interface Shot {
  src: string
  alt: string
  caption: string
  w: number
  h: number
}

interface CaseStudy {
  id: string
  title: string
  context: string
  summary: string
  points: string[]
  stack: string
  links: { label: string; href: string; external?: boolean }[]
  shot: Shot
}

// Real screenshots and photos only. Every claim here is in my resume or the project's own code.
const agency = {
  title: 'Ced Agency',
  context: 'Personal project · Windows desktop app',
  summary:
    'A desktop app that runs a team of AI agents like a small software company. I brief a CEO agent, it plans the goal into tasks, and role agents write, test and review the code while a pixel-art office shows who is working.',
  points: [
    'A LangGraph planner turns my goal into a task board and routes each task to one of 12 roles, from CTO to QA, without spending a model call on routing.',
    'Local mode runs the whole company on free models through Ollama or vLLM. Cloud models are optional and sit behind a monthly spend cap.',
    'AI-assisted mode: I write the structure first in Markdown files the agents read as their basis, so I can still read and own the code the AI writes.',
    'Nothing ships unchecked. Every file passes a syntax gate, then QA and senior review, and anything that needs my approval waits in a Concerns inbox.',
    'Studios inside the app for training small models and for laying out real PCBs in KiCad.'
  ],
  stack: 'Python, FastAPI, LangGraph, Docker, Ollama',
  main: { src: office, alt: 'Ced Agency office view: an isometric pixel-art office with desks, servers and a jobs panel', caption: 'The office. Rooms light up and agents take their desks as a job runs.', w: 1440, h: 862 },
  side: [
    { src: aiLab, alt: 'Ced Agency AI Lab screen with model cards, training settings and a loss curve', caption: 'AI Lab: fine-tune a model and check it fits a 6 GB GPU.', w: 1280, h: 762 },
    { src: pcbStudio, alt: 'Ced Agency PCB studio showing an ESP32 sensor board layout and design-rule checks', caption: 'PCB studio: an ESP32 sensor board, laid out and checked in KiCad.', w: 1440, h: 862 }
  ] as Shot[]
}

const studies: CaseStudy[] = [
  {
    id: 'cedlms',
    title: 'CedLMS',
    context: 'On-the-job training · May to June 2026',
    summary:
      'The learning management system for my university’s Computer Engineering Laboratory. I was the only developer: I built it, deployed it, and kept it running for real students on a zero hosting budget.',
    points: [
      'Grades handwritten exams by reading the scans with OpenCV and OCR, then scoring the answers with Groq vision models.',
      'Creates accounts, API keys and MongoDB databases automatically, which ended manual onboarding.',
      'Ran security testing and built an admin dashboard with IP blocking.',
      'Cut AI token use so more users fit on the free tier, and documented it in a 77-page engineering reference.'
    ],
    stack: 'React, TypeScript, Express, MongoDB, Socket.IO, Django, OpenCV, Vercel, Render, GitHub Actions',
    links: [{ label: 'Open the live site', href: 'https://ced-lms.vercel.app', external: true }],
    shot: { src: cedlms, alt: 'CedLMS sign-in page with a red welcome panel', caption: 'The sign-in page. Everything past it is for enrolled students.', w: 1389, h: 868 }
  },
  {
    id: 'line-follower',
    title: 'Line-follower robots',
    context: 'Competition robotics · Champion, IT Convention 2026',
    summary:
      'Autonomous line-followers I designed, built and tuned on Arduino Nano and Teensy 4.0. They took first place at the IT Convention Robotics Competition and at the Saint Paul University Philippines regional convention.',
    points: [
      'Went from a breadboard prototype to a custom PCB and a 3D-printed chassis.',
      'PID steering smoothed by a Kalman filter, so the robot holds tight corners at full speed.',
      'You can tune the same steering idea yourself in the lab below.'
    ],
    stack: 'C++, Arduino, PCB design, 3D printing',
    links: [
      { label: 'Try the tuning lab', href: '#lab' },
      { label: 'Read the code', href: 'https://github.com/Cedrick991/line_follower_code', external: true }
    ],
    shot: { src: lineCert, alt: 'Certificate naming John Cedrick Unida champion of the autonomous line-follower competition', caption: 'Champion certificate, autonomous line-follower, August 2026.', w: 675, h: 430 }
  },
  {
    id: 'dsp',
    title: 'DSP Study Lab',
    context: 'Course tool · Digital Signal Processing',
    summary:
      'A reviewer for my Digital Signal Processing class where every one of its 175 questions links back to the exact lecture slide it came from.',
    points: [
      'Study mode with instant feedback, an exam mode that reveals answers at the end, and retries for weak areas.',
      'Tracks which slides you have and have not been tested on.'
    ],
    stack: 'HTML, CSS, JavaScript, Vercel',
    links: [
      { label: 'Open the live site', href: 'https://dsp-study-lab.vercel.app', external: true },
      { label: 'Read the code', href: 'https://github.com/Cedrick991/dsp', external: true }
    ],
    shot: { src: dsp, alt: 'DSP Study Lab home screen with lesson list and quiz builder', caption: 'Build a quiz from any mix of the six lessons.', w: 1389, h: 868 }
  }
]
</script>

<template>
  <div>
    <SectionHeading
      kicker="Selected work"
      title="Four projects, shown as they really are."
      intro="Screenshots from the apps themselves. More projects, and whatever I pushed to GitHub most recently, are further down."
    />

    <!-- Ced Agency gets the most room: it is the biggest thing I've built. -->
    <article id="ced-agency" class="scroll-mt-24">
      <figure v-reveal>
        <img :src="agency.main.src" :alt="agency.main.alt" :width="agency.main.w" :height="agency.main.h" loading="lazy" decoding="async" class="shot w-full" />
        <figcaption class="mt-3 text-[14px] text-muted">{{ agency.main.caption }}</figcaption>
      </figure>

      <div class="mt-12 grid gap-10 md:grid-cols-12">
        <div v-reveal class="md:col-span-5">
          <p class="text-[14px] text-muted">{{ agency.context }}</p>
          <h3 class="display mt-2 text-4xl text-ink md:text-[2.75rem]">{{ agency.title }}</h3>
          <p class="mt-5 text-[17px] leading-relaxed text-ink-2">{{ agency.summary }}</p>
          <p class="mt-6 text-[14px] leading-relaxed text-muted"><span class="text-ink">Built with</span> {{ agency.stack }}</p>
        </div>
        <ul v-reveal="80" class="flex flex-col gap-4 md:col-span-7 md:pt-8">
          <li v-for="point in agency.points" :key="point" class="border-t border-rule pt-4 text-[16px] leading-relaxed text-ink-2">{{ point }}</li>
        </ul>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2">
        <figure v-for="(shot, i) in agency.side" :key="shot.src" v-reveal="i * 80">
          <img :src="shot.src" :alt="shot.alt" :width="shot.w" :height="shot.h" loading="lazy" decoding="async" class="shot w-full" />
          <figcaption class="mt-3 text-[14px] text-muted">{{ shot.caption }}</figcaption>
        </figure>
      </div>
    </article>

    <article
      v-for="(study, i) in studies"
      :id="study.id"
      :key="study.id"
      class="mt-24 grid scroll-mt-24 items-start gap-8 border-t border-rule pt-16 md:mt-28 md:grid-cols-12 md:gap-12"
    >
      <figure v-reveal class="md:col-span-7" :class="i % 2 === 1 ? 'md:order-2' : ''">
        <img
          :src="study.shot.src"
          :alt="study.shot.alt"
          :width="study.shot.w"
          :height="study.shot.h"
          loading="lazy"
          decoding="async"
          class="shot w-full"
          :class="study.id === 'line-follower' ? 'bg-card p-3 sm:p-6' : ''"
        />
        <figcaption class="mt-3 text-[14px] text-muted">{{ study.shot.caption }}</figcaption>
      </figure>

      <div v-reveal="80" class="md:col-span-5" :class="i % 2 === 1 ? 'md:order-1' : ''">
        <p class="text-[14px] text-muted">{{ study.context }}</p>
        <h3 class="display mt-2 text-3xl text-ink md:text-4xl">{{ study.title }}</h3>
        <p class="mt-4 text-[17px] leading-relaxed text-ink-2">{{ study.summary }}</p>
        <ul class="mt-6 flex flex-col gap-3">
          <li v-for="point in study.points" :key="point" class="relative pl-5 text-[15px] leading-relaxed text-ink-2">
            <span class="absolute left-0 top-[0.7em] h-[5px] w-[5px] rounded-full bg-copper" aria-hidden="true"></span>
            {{ point }}
          </li>
        </ul>
        <p class="mt-6 text-[14px] leading-relaxed text-muted"><span class="text-ink">Built with</span> {{ study.stack }}</p>
        <p class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[16px]">
          <a
            v-for="link in study.links"
            :key="link.href"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="link inline-flex min-h-[44px] items-center text-ink"
          >{{ link.label }}<span v-if="link.external" aria-hidden="true">&nbsp;↗</span><span v-if="link.external" class="sr-only">, opens in a new tab</span></a>
        </p>
      </div>
    </article>
  </div>
</template>
