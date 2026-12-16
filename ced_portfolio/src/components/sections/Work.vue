<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import office from '../../assets/work/agency-office.webp'
import aiLab from '../../assets/work/agency-ailab.webp'
import pcbStudio from '../../assets/work/agency-pcb.webp'
import cedlms from '../../assets/work/cedlms.webp'
import dsp from '../../assets/work/dsp.webp'
import lineCert from '../../assets/work/line-follower-cert.webp'
import droneNight from '../../assets/work/drone-night.webp'
import thermal from '../../assets/work/droneview-thermal.webp'
import connect from '../../assets/work/droneview-connect.webp'
import cedai from '../../assets/work/cedlms-cedai.webp'
import nanoRouting from '../../assets/work/lf-nano-routing.webp'
import track from '../../assets/work/lf-track.webp'
import LoopVideo from '../media/LoopVideo.vue'

interface Shot {
  src: string
  alt: string
  caption: string
  w: number
  h: number
  frame?: 'phone' | 'print'
  video?: string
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
  extras?: Shot[]
  anchors?: string[]
  sticker?: string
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
    shot: { src: cedlms, alt: 'CedLMS sign-in page with a red welcome panel', caption: 'The sign-in page, and CedAI, the study assistant students chat with inside it.', w: 1389, h: 868 },
    extras: [{ src: cedai, alt: 'CedAI chat inside CedLMS on a phone', caption: 'CedAI on a phone', w: 700, h: 1532, frame: 'phone' }],
    sticker: 'Used by real students'
  },
  {
    id: 'sinagtala',
    anchors: ['drone-view'],
    title: 'Sinagtala rescue drone and Drone View',
    context: 'Commissioned build · Drone, flight firmware and Android app',
    summary:
      'A search-and-rescue drone I built on commission for disaster zones with no cell signal, and Drone View, the Android app its team flies it with.',
    points: [
      'An onboard Raspberry Pi serves the camera and thermal feeds over the drone’s own Wi-Fi hotspot, so responders need no internet.',
      'It flies on my ESP32 flight-controller firmware. FreeRTOS keeps the IMU and PID loops on one core and the web server on the other, so network lag never reaches the motors.',
      'Drone View streams both feeds over MJPEG, flags a person in thermal view, and shows an offline map with live telemetry.'
    ],
    stack: 'Raspberry Pi, ESP32, FreeRTOS, Flask, React Native, Expo, TypeScript',
    links: [{ label: 'Flight-controller code', href: 'https://github.com/Cedrick991/esp_32_flight_old', external: true }],
    shot: { src: droneNight, alt: 'Sinagtala rescue drone at night with blue and red lights', caption: 'The drone at night, a thermal alert in Drone View, and a motor test on the floor.', w: 1600, h: 720 },
    extras: [
      { src: thermal, alt: 'Drone View thermal view with a person detected badge', caption: 'Thermal view', w: 1400, h: 639, frame: 'print' },
      { src: '/media/drone-motor-test.mp4', video: '/media/drone-motor-test.mp4', alt: 'Clip of the drone motors and propellers spinning on the floor', caption: 'Motor test', w: 480, h: 854, frame: 'phone' },
      { src: connect, alt: 'Drone View screen for joining the drone’s own Wi-Fi network', caption: 'Joining the drone hotspot', w: 1400, h: 639, frame: 'print' }
    ],
    sticker: 'No cell signal needed'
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
    shot: { src: track, alt: 'A black-line practice track on a tiled floor', caption: 'A practice track, the champion certificate, and a board routed in KiCad.', w: 1000, h: 682 },
    extras: [
      { src: lineCert, alt: 'Certificate naming John Cedrick Unida champion of the autonomous line-follower competition', caption: 'Champion, August 2026', w: 675, h: 430, frame: 'print' },
      { src: nanoRouting, alt: 'KiCad routing of a line-follower board for an Arduino Nano', caption: 'Nano board routing', w: 864, h: 687, frame: 'print' }
    ],
    sticker: 'Champion 2026'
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
    shot: { src: dsp, alt: 'DSP Study Lab home screen with lesson list and quiz builder', caption: 'Build a quiz from any mix of the six lessons.', w: 1389, h: 868 },
    sticker: '175 questions'
  }
]
</script>


<template>
  <div>
    <SectionHeading
      kicker="Selected work"
      title="Five builds, shown as they really are."
      intro="Screenshots, photos and clips from the real things. More projects, and whatever I pushed to GitHub most recently, are further down."
    />

    <!-- Ced Agency gets the most room: it is the biggest thing I've built. -->
    <article id="ced-agency" class="scroll-mt-24">
      <figure v-reveal class="relative">
        <div class="print" style="--r: -0.8deg">
          <span class="tape" style="--t: -2deg"></span>
          <img :src="agency.main.src" :alt="agency.main.alt" :width="agency.main.w" :height="agency.main.h" loading="lazy" decoding="async" />
        </div>
        <span class="sticker is-ink absolute -left-2 -top-4 z-10 md:-left-5" style="--s: -5deg">The biggest thing I've built</span>
        <figcaption class="mt-4 text-[14px] text-muted">{{ agency.main.caption }}</figcaption>
      </figure>

      <div class="mt-14 grid gap-10 md:grid-cols-12">
        <div v-reveal class="md:col-span-5">
          <p class="text-[14px] font-semibold uppercase tracking-[0.08em] text-copper">{{ agency.context }}</p>
          <h3 class="display mt-3 text-[2.6rem] leading-none text-ink md:text-[3.4rem]">{{ agency.title }}</h3>
          <p class="mt-5 text-[17px] leading-relaxed text-ink-2">{{ agency.summary }}</p>
          <p class="mt-6 flex flex-wrap gap-2">
            <span v-for="t in agency.stack.split(', ')" :key="t" class="rounded-full border-[1.5px] border-ink bg-card px-3 py-1 text-[13px] font-medium text-ink">{{ t }}</span>
          </p>
        </div>
        <ol v-reveal="80" class="flex flex-col gap-3 md:col-span-7 md:pt-2">
          <li v-for="(point, n) in agency.points" :key="point" class="flex gap-4 rounded-xl border border-rule bg-card p-4 text-[16px] leading-relaxed text-ink-2">
            <span class="display shrink-0 text-[1.6rem] leading-none text-copper">{{ String(n + 1).padStart(2, '0') }}</span>
            <span>{{ point }}</span>
          </li>
        </ol>
      </div>

      <div class="mt-14 grid gap-10 sm:grid-cols-2">
        <figure v-for="(shot, i) in agency.side" :key="shot.src" v-reveal="i * 80">
          <div class="print" :style="{ '--r': i ? '1.4deg' : '-1.2deg' }">
            <img :src="shot.src" :alt="shot.alt" :width="shot.w" :height="shot.h" loading="lazy" decoding="async" />
          </div>
          <figcaption class="mt-4 text-[14px] text-muted">{{ shot.caption }}</figcaption>
        </figure>
      </div>
    </article>

    <article
      v-for="(study, i) in studies"
      :id="study.id"
      :key="study.id"
      class="relative mt-24 grid scroll-mt-24 items-start gap-10 border-t-[1.5px] border-dashed border-rule pt-16 md:mt-28 md:grid-cols-12 md:gap-12"
    >
      <span v-for="a in study.anchors ?? []" :id="a" :key="a" class="absolute -top-24" aria-hidden="true"></span>

      <figure v-reveal class="md:col-span-7" :class="i % 2 === 1 ? 'md:order-2' : ''">
        <div class="relative">
          <div class="print" :style="{ '--r': i % 2 ? '1.2deg' : '-1.2deg' }">
            <span class="tape" :style="{ '--t': i % 2 ? '3deg' : '-3deg' }"></span>
            <img :src="study.shot.src" :alt="study.shot.alt" :width="study.shot.w" :height="study.shot.h" loading="lazy" decoding="async" />
          </div>
          <span v-if="study.sticker" class="sticker absolute -right-2 -top-4 z-10" style="--s: 4deg">{{ study.sticker }}</span>
        </div>

        <!-- Smaller prints and phones tucked over the bottom edge. -->
        <div v-if="study.extras?.length" class="relative z-10 -mt-10 flex items-end justify-end gap-3 pr-2 sm:-mt-16 sm:gap-5">
          <div
            v-for="(ex, n) in study.extras"
            :key="ex.src"
            :class="[ex.frame === 'phone' ? 'phone w-[27%] max-w-[170px]' : 'print w-[38%] !p-1.5', ex.frame === 'phone' && ex.w > ex.h ? '!w-[42%]' : '']"
            :style="{ '--r': ['-4deg', '3deg', '-2deg'][n], transform: ex.frame === 'phone' ? `rotate(${['-4deg', '3deg', '-2deg'][n]})` : undefined }"
          >
            <LoopVideo v-if="ex.video" :src="ex.video" :poster="ex.video.replace('.mp4', '.webp')" :label="ex.alt" :width="ex.w" :height="ex.h" class="aspect-[9/16] object-cover" />
            <img v-else :src="ex.src" :alt="ex.alt" :width="ex.w" :height="ex.h" loading="lazy" decoding="async" />
          </div>
        </div>
        <figcaption class="mt-4 text-[14px] text-muted">{{ study.shot.caption }}</figcaption>
      </figure>

      <div v-reveal="80" class="md:col-span-5" :class="i % 2 === 1 ? 'md:order-1' : ''">
        <p class="text-[14px] font-semibold uppercase tracking-[0.08em] text-copper">{{ study.context }}</p>
        <h3 class="display mt-3 text-[2.2rem] leading-[1.02] text-ink md:text-[2.8rem]">{{ study.title }}</h3>
        <p class="mt-4 text-[17px] leading-relaxed text-ink-2">{{ study.summary }}</p>
        <ul class="mt-6 flex flex-col gap-3">
          <li v-for="point in study.points" :key="point" class="relative pl-6 text-[15.5px] leading-relaxed text-ink-2">
            <span class="absolute left-0 top-[0.45em] h-3 w-3 rotate-45 border-[1.5px] border-ink bg-sun" aria-hidden="true"></span>
            {{ point }}
          </li>
        </ul>
        <p class="mt-6 flex flex-wrap gap-2">
          <span v-for="t in study.stack.split(', ')" :key="t" class="rounded-full border border-rule bg-card px-3 py-1 text-[13px] text-ink-2">{{ t }}</span>
        </p>
        <p class="mt-6 flex flex-wrap gap-3 text-[15px]">
          <a
            v-for="link in study.links"
            :key="link.href"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="inline-flex min-h-[44px] items-center gap-1 rounded-full border-[1.5px] border-ink bg-card px-4 font-semibold text-ink shadow-[2px_2px_0_var(--color-ink)] transition-all hover:-translate-y-0.5 hover:bg-sun"
          >{{ link.label }}<span v-if="link.external" aria-hidden="true">&nbsp;↗</span><span v-if="link.external" class="sr-only">, opens in a new tab</span></a>
        </p>
      </div>
    </article>
  </div>
</template>
