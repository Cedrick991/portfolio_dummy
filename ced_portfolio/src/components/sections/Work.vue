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
import championStage from '../../assets/work/lf-champion-stage.webp'
import LoopVideo from '../media/LoopVideo.vue'
import ZoomBadge from '../media/ZoomBadge.vue'
import { useLightbox } from '../../composables/useLightbox'

interface Shot {
  src: string
  alt: string
  caption: string
  w: number
  h: number
  frame?: 'phone' | 'print'
  video?: string
  // Shown in an app window frame, with this name in the title bar.
  app?: string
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
const { open } = useLightbox()

// Tall phone clips sit on the left and the wide screenshots stack beside
// them, so no picture shrinks to a sliver on a phone screen.
const isPhone = (ex: Shot) => ex.frame === 'phone' && ex.h > ex.w
const phoneExtras = (st: { extras?: Shot[] }) => (st.extras ?? []).filter(isPhone)
const extraGroups = (st: { extras?: Shot[] }) => {
  const all = st.extras ?? []
  const phones = all.filter(isPhone)
  const rest = all.filter((ex) => !isPhone(ex))
  if (!phones.length) return [{ key: 'all', cls: 'contents', items: rest }]
  const groups = [{ key: 'phones', cls: 'flex w-[42%] max-w-[230px] shrink-0 flex-col gap-4', items: phones }]
  if (rest.length) groups.push({ key: 'rest', cls: 'flex min-w-0 flex-1 flex-col gap-4', items: rest })
  return groups
}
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
    shot: { src: cedlms, alt: 'CedLMS sign-in page with a red welcome panel', caption: 'The sign-in page, and CedAI, the study assistant students chat with inside it.', w: 1389, h: 868, app: 'ced-lms.vercel.app' },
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
      { src: '/media/drone-motor-test.mp4', video: '/media/drone-motor-test.mp4', alt: 'Clip of the drone motors and propellers spinning on the floor', caption: 'Motor test', w: 576, h: 1024, frame: 'phone' },
      { src: connect, alt: 'Drone View screen for joining the drone’s own Wi-Fi network', caption: 'Joining the drone hotspot', w: 1400, h: 639, frame: 'print' }
    ],
    sticker: 'No cell signal needed'
  },
  {
    id: 'line-follower',
    title: 'Line-follower robots',
    context: 'Competition robotics · Champion, ITE Regional Summit 2026',
    summary:
      'Autonomous line-followers I designed, built and tuned on Arduino Nano and Teensy 4.0. With Joseph Aspa and Jerome Pagaran, I won the Robotics Line Follower championship at the 2026 Information Technology and Engineering Regional Summit, held at Saint Paul University Philippines.',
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
    shot: { src: championStage, alt: 'Our team on stage at the ITE Regional Summit 2026 with the champion trophy, certificates and the ICpEP.SE Cagayan State University banner', caption: 'On stage as champions, with the certificate, a board routed in KiCad, and a practice track.', w: 1200, h: 930 },
    extras: [
      { src: lineCert, alt: 'Certificate naming John Cedrick Unida champion of the autonomous line-follower competition', caption: 'Champion, 22 July 2026', w: 675, h: 430, frame: 'print' },
      { src: nanoRouting, alt: 'KiCad routing of a line-follower board for an Arduino Nano', caption: 'Nano board routing', w: 864, h: 687, frame: 'print' },
      { src: track, alt: 'A black-line practice track on a tiled floor', caption: 'Practice track', w: 1000, h: 682 }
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
    shot: { src: dsp, alt: 'DSP Study Lab home screen with lesson list and quiz builder', caption: 'Build a quiz from any mix of the six lessons.', w: 1389, h: 868, app: 'DSP Study Lab' },
    sticker: '175 questions'
  }
]
</script>


<template>
  <div>
    <SectionHeading
      kicker="Selected work"
      title="Five builds, shown as they really are."
      highlight="shown as they really are."
      :index="2"
      intro="Screenshots, photos and clips from the real things. More projects, and whatever I pushed to GitHub most recently, are further down."
    />

    <!-- Ced Agency gets the most room: it is the biggest thing I've built. -->
    <article id="ced-agency" class="scroll-mt-24">
      <figure v-reveal class="relative">
                        <div class="window relative">
          <div class="window-bar"><i></i><i></i><i></i><span class="ml-3">Ced Agency · Office</span></div>
          <button type="button" class="zoom-btn" :aria-label="`View larger: ${agency.main.alt}`" @click="open({ src: agency.main.src, alt: agency.main.alt, caption: agency.main.caption }, $event)">
            <img :src="agency.main.src" :alt="agency.main.alt" :width="agency.main.w" :height="agency.main.h" loading="lazy" decoding="async" />
            <ZoomBadge />
          </button>
        </div>
        <figcaption class="mt-3 text-[14px] text-muted">{{ agency.main.caption }}</figcaption>
      </figure>

      <div class="mt-12 grid gap-10 md:grid-cols-12">
        <div v-reveal class="md:col-span-5">
          <p class="flex flex-wrap items-center gap-3">
            <span class="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">{{ agency.context }}</span>
            <span class="sticker">Biggest build</span>
          </p>
          <h3 class="display mt-3 text-[2.2rem] leading-[1.05] tracking-[-0.03em] text-ink md:text-[3rem]">{{ agency.title }}</h3>
          <p class="mt-4 text-[17px] leading-relaxed text-ink-2">{{ agency.summary }}</p>
          <p class="mt-6 flex flex-wrap gap-2">
            <span v-for="t in agency.stack.split(', ')" :key="t" class="border-[1.5px] border-ink bg-paper-2 px-2 py-0.5 font-mono text-[12px] text-ink-2">{{ t }}</span>
          </p>
        </div>
        <ol v-reveal="80" class="flex flex-col gap-3 md:col-span-7 md:pt-1">
          <li v-for="(point, n) in agency.points" :key="point" class="ring-glow flex gap-4 rounded-xl border-2 border-rule bg-card p-4 text-[16px] leading-relaxed text-ink-2 transition-transform hover:translate-x-1">
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-accent text-[12.5px] font-semibold tabular-nums text-[#fbf9f4]">{{ String(n + 1).padStart(2, '0') }}</span>
            <span>{{ point }}</span>
          </li>
        </ol>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2">
        <figure v-for="(shot, i) in agency.side" :key="shot.src" v-reveal="i * 80">
          <div class="window transition-transform duration-500 hover:-translate-y-1">
            <div class="window-bar"><i></i><i></i><i></i><span class="ml-3">Ced Agency · {{ i === 0 ? 'AI Lab' : 'PCB studio' }}</span></div>
            <button type="button" class="zoom-btn" :aria-label="`View larger: ${shot.alt}`" @click="open({ src: shot.src, alt: shot.alt, caption: shot.caption }, $event)">
              <img :src="shot.src" :alt="shot.alt" :width="shot.w" :height="shot.h" loading="lazy" decoding="async" />
              <ZoomBadge />
            </button>
          </div>
          <figcaption class="mt-3 text-[14px] text-muted">{{ shot.caption }}</figcaption>
        </figure>
      </div>
    </article>

    <article
      v-for="(study, i) in studies"
      :id="study.id"
      :key="study.id"
      class="relative mt-20 grid scroll-mt-24 items-start gap-10 border-t border-rule pt-16 md:mt-24 md:grid-cols-12 md:gap-12"
    >
      <span v-for="a in study.anchors ?? []" :id="a" :key="a" class="absolute -top-24" aria-hidden="true"></span>

      <figure v-reveal class="relative md:col-span-7" :class="i % 2 === 1 ? 'md:order-2' : ''">
                <div :class="study.shot.app ? 'window relative' : 'print relative shadow-[4px_4px_0_0_#1f1a17]'">
          <div v-if="study.shot.app" class="window-bar"><i></i><i></i><i></i><span class="ml-3">{{ study.shot.app }}</span></div>
          <button type="button" class="zoom-btn" :aria-label="`View larger: ${study.shot.alt}`" @click="open({ src: study.shot.src, alt: study.shot.alt, caption: study.shot.caption }, $event)">
            <img :src="study.shot.src" :alt="study.shot.alt" :width="study.shot.w" :height="study.shot.h" loading="lazy" decoding="async" />
            <ZoomBadge />
          </button>
        </div>
        <figcaption class="mt-3 text-[14px] text-muted">{{ study.shot.caption }}</figcaption>

        <div v-if="study.extras?.length" class="mt-5" :class="phoneExtras(study).length ? 'flex items-start gap-4' : 'grid grid-cols-2 gap-4 sm:grid-cols-3'">
          <template v-for="group in extraGroups(study)" :key="group.key">
            <div :class="group.cls">
              <figure v-for="ex in group.items" :key="ex.src">
                <div :class="ex.frame === 'phone' ? 'phone' : 'print'">
                  <button type="button" class="zoom-btn" :aria-label="`View larger: ${ex.alt}`" @click="open({ src: ex.video ? ex.video.replace('.mp4', '.webp') : ex.src, video: ex.video, alt: ex.alt, caption: ex.caption }, $event)">
                    <LoopVideo v-if="ex.video" :src="ex.video" :poster="ex.video.replace('.mp4', '.webp')" :label="ex.alt" :width="ex.w" :height="ex.h" class="aspect-[9/16] object-cover" />
                    <img v-else :src="ex.src" :alt="ex.alt" :width="ex.w" :height="ex.h" loading="lazy" decoding="async" />
                    <ZoomBadge compact />
                  </button>
                </div>
                <figcaption v-if="ex.caption" class="mt-2 text-[13px] leading-snug text-muted">{{ ex.caption }}</figcaption>
              </figure>
            </div>
          </template>
        </div>
      </figure>

      <div v-reveal="80" class="md:col-span-5" :class="i % 2 === 1 ? 'md:order-1' : ''">
        <p class="flex flex-wrap items-center gap-3">
          <span class="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">{{ study.context }}</span>
          <span v-if="study.sticker" class="sticker">{{ study.sticker }}</span>
        </p>
        <h3 class="display mt-3 text-[1.95rem] leading-[1.08] tracking-[-0.03em] text-ink md:text-[2.5rem]">{{ study.title }}</h3>
        <p class="mt-4 text-[17px] leading-relaxed text-ink-2">{{ study.summary }}</p>
        <ul class="mt-6 flex flex-col gap-3">
          <li v-for="point in study.points" :key="point" class="relative pl-5 text-[15.5px] leading-relaxed text-ink-2">
            <span class="absolute left-0 top-[0.62em] h-1.5 w-1.5  bg-accent" aria-hidden="true"></span>
            {{ point }}
          </li>
        </ul>
        <p class="mt-6 flex flex-wrap gap-2">
          <span v-for="t in study.stack.split(', ')" :key="t" class="border-[1.5px] border-ink bg-paper-2 px-2 py-0.5 font-mono text-[12px] text-ink-2">{{ t }}</span>
        </p>
        <p class="mt-6 flex flex-wrap gap-3 text-[15px]">
          <a
            v-for="(link, k) in study.links"
            :key="link.href"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="btn-px"
            :class="k === 0 ? '' : 'is-ghost'"
          >{{ link.label }}<span v-if="link.external" aria-hidden="true">&nbsp;↗</span><span v-if="link.external" class="sr-only">, opens in a new tab</span></a>
        </p>
      </div>
    </article>
  </div>
</template>
