<script setup lang="ts">
import { computed } from 'vue'
import SectionHeading from '../SectionHeading.vue'
import ArrowIcon from '../ArrowIcon.vue'
import lineFollowerCert from '../../assets/certificates/line_follower.png'
import machineLearningFile from '../../assets/certificates/Machine_Learning_Using_Python.pdf?url'
import genAiLiteracyFile from '../../assets/certificates/Generative_AI_Literacy.pdf?url'
import cyberSecurityFile from '../../assets/certificates/Cyber_Security_Webinar.pdf?url'

interface Entry {
  kind: 'award' | 'certificate'
  title: string
  issuer: string
  date?: string
  description?: string
  image?: string
  file?: string
}

const entries: Entry[] = [
  {
    kind: 'award',
    title: 'Champion, Autonomous Line-Follower',
    issuer: 'IT Convention Robotics Competition',
    date: 'August 2026',
    description: 'Designed, programmed and tuned the robot: PID steering smoothed by a Kalman filter on a custom PCB.',
    image: lineFollowerCert
  },
  {
    kind: 'award',
    title: '1st Place, Line Follower',
    issuer: 'Saint Paul University Philippines Regional Convention'
  },
  {
    kind: 'award',
    title: '2nd Place, Logic and Circuit Design',
    issuer: 'Regional Convention'
  },
  {
    kind: 'award',
    title: 'Silver Medal, Breadboarding',
    issuer: 'Regional Breadboarding Competition'
  },
  {
    kind: 'certificate',
    title: 'National Certificate II, Computer Systems Servicing',
    issuer: 'TESDA',
    date: 'Issued Nov 2026 · valid to Nov 2031',
    description: 'Install and configure computer systems, set up networks and servers, and maintain and repair computers and networks.'
  },
  {
    kind: 'certificate',
    title: 'Machine Learning Using Python',
    issuer: 'Simplilearn SkillUP',
    date: '20 October 2026',
    description: 'Certificate of completion for the online course.',
    file: machineLearningFile
  },
  {
    kind: 'certificate',
    title: 'Generative AI Literacy',
    issuer: 'Simplilearn SkillUP',
    date: '19 October 2026',
    description: 'Certificate of accomplishment for passing the SkillQuest assessment.',
    file: genAiLiteracyFile
  },
  {
    kind: 'certificate',
    title: 'Cyber Security Webinar',
    issuer: 'CSU Carig, College of Information and Computing Sciences',
    date: '10 April 2026',
    description: 'Certificate of participation. Theme: Stay Secure in a Digital World.',
    file: cyberSecurityFile
  }
]

const highlight = entries.find((e) => e.image)
const awards = computed(() => entries.filter((e) => e.kind === 'award' && e !== highlight))
const certificates = computed(() => entries.filter((e) => e.kind === 'certificate'))
</script>

<template>
  <div class="flex flex-col">
    <SectionHeading eyebrow="Recognition" title="Awards & Certificates" />

    <!-- Highlighted award with its certificate image -->
    <article
      v-if="highlight"
      v-reveal
      class="group grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] border border-gray-200 mb-12 hover:border-black transition-colors duration-500"
    >
      <div class="flex items-center justify-center bg-gray-50 border-b md:border-b-0 md:border-r border-gray-200 p-6 overflow-hidden">
        <img
          :src="highlight.image"
          :alt="`${highlight.title} certificate`"
          loading="lazy"
          decoding="async"
          class="max-h-72 w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div class="flex flex-col justify-center gap-3 p-6 md:p-10">
        <span class="text-[10px] font-bold uppercase tracking-widest text-gray-500">{{ highlight.date }}</span>
        <h3 class="text-2xl md:text-3xl font-serif text-black leading-tight">{{ highlight.title }}</h3>
        <span class="text-[10px] font-bold uppercase tracking-widest text-black">{{ highlight.issuer }}</span>
        <p class="text-[14px] leading-relaxed text-gray-600">{{ highlight.description }}</p>
      </div>
    </article>

    <div class="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-10">
      <div class="flex flex-col gap-4">
        <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500">More awards</span>
        <ul class="flex flex-col border-t border-gray-200">
          <li v-for="(award, i) in awards" :key="award.title" v-reveal="i * 60" class="border-b border-gray-200 py-4">
            <h3 class="font-serif text-lg text-black leading-snug">{{ award.title }}</h3>
            <p class="mt-1 text-[11px] font-bold uppercase tracking-widest text-gray-500">{{ award.issuer }}</p>
          </li>
        </ul>
      </div>

      <div class="flex flex-col gap-4">
        <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500">Certificates</span>
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-px border border-gray-200 bg-gray-200">
          <li
            v-for="(cert, i) in certificates"
            :key="cert.title"
            v-reveal="(i % 2) * 80"
            class="flex flex-col gap-2 bg-white p-6"
          >
            <span v-if="cert.date" class="text-[10px] font-bold uppercase tracking-widest text-gray-500">{{ cert.date }}</span>
            <h3 class="font-serif text-xl text-black leading-snug">{{ cert.title }}</h3>
            <span class="text-[10px] font-bold uppercase tracking-widest text-black">{{ cert.issuer }}</span>
            <p v-if="cert.description" class="text-[13px] leading-relaxed text-gray-500">{{ cert.description }}</p>
            <a
              v-if="cert.file"
              :href="cert.file"
              target="_blank"
              rel="noopener"
              class="group mt-auto pt-3 inline-flex items-center gap-2 self-start min-h-[44px] text-[10px] font-bold uppercase tracking-widest text-black hover:text-gray-500 transition-colors"
            >
              View certificate<span class="sr-only">: {{ cert.title }}, opens in a new tab</span>
              <ArrowIcon external />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
