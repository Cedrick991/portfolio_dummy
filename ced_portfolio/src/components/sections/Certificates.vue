<script setup lang="ts">
import ZoomBadge from '../media/ZoomBadge.vue'
import { useLightbox } from '../../composables/useLightbox'
import SectionHeading from '../SectionHeading.vue'
import championPost from '../../assets/work/lf-champion-post.webp'
import printer from '../../assets/work/repair/printer.webp'
import desktop from '../../assets/work/repair/desktop.webp'
import psu from '../../assets/work/repair/psu.webp'
import avr from '../../assets/work/repair/avr.webp'
import headset from '../../assets/work/repair/headset.webp'
import headsetBoard from '../../assets/work/repair/headset-board.webp'
import buck from '../../assets/work/repair/buck.webp'
import mouse from '../../assets/work/repair/mouse.webp'
import labCabling from '../../assets/work/repair/lab-cabling.webp'
import regconMedal from '../../assets/work/regcon-medal.webp'
import machineLearningFile from '../../assets/certificates/Machine_Learning_Using_Python.pdf?url'
import genAiLiteracyFile from '../../assets/certificates/Generative_AI_Literacy.pdf?url'
import cyberSecurityFile from '../../assets/certificates/Cyber_Security_Webinar.pdf?url'

interface Entry {
  title: string
  medal?: 'gold' | 'silver'
  rank?: string
  issuer: string
  date?: string
  note?: string
  file?: string
}

const awards: Entry[] = [
  { title: '1st Place, Line Follower', issuer: 'ICpEP.SE Regional Convention 2025, Saint Paul University Philippines', medal: 'gold', rank: '1st' },
  { title: '2nd Place, Logic and Circuit Design', issuer: 'Regional Convention', medal: 'silver', rank: '2nd' },
  { title: 'Silver Medal, Breadboarding', issuer: 'Regional Breadboarding Competition', medal: 'silver', rank: 'Silver' }
]

const repairs = [
  { src: printer, alt: 'An Epson EcoTank L3210 printer taken apart on a workbench', caption: 'Epson L3210 printer', w: 900, h: 676 },
  { src: desktop, alt: 'An Acer desktop with its side panel off, showing the power supply and drive bays', caption: 'Acer desktop', w: 700, h: 700 },
  { src: psu, alt: 'Checking the wiring around a 24 V power supply inside a cabinet, with a multimeter on the floor', caption: 'Power supply wiring', w: 700, h: 700 },
  { src: avr, alt: 'A voltage regulator opened up, showing its transformer and control board', caption: 'Voltage regulator', w: 700, h: 700 },
  { src: headset, alt: 'A gaming headset opened up with its LED and audio boards rewired', caption: 'Headset rewiring', w: 700, h: 700 },
  { src: headsetBoard, alt: 'Close-up of fine wires soldered onto a headset’s audio board', caption: 'Headset board solder work', w: 700, h: 700 },
  { src: mouse, alt: 'A wireless mouse’s circuit board taken out of its shell, with its battery still connected', caption: 'Wireless mouse board', w: 700, h: 700 },
  { src: buck, alt: 'A buck converter wired to a pack of three 18650 cells, with multimeter probes on the bench', caption: 'Buck converter test', w: 780, h: 648 },
  { src: labCabling, alt: 'Tidied and bundled cables behind two lab workstations', caption: 'Lab workstation cabling', w: 700, h: 700 }
]

const certificates: Entry[] = [
  {
    title: 'National Certificate II, Computer Systems Servicing',
    issuer: 'TESDA',
    date: 'Issued Nov 2026, valid to Nov 2031',
    note: 'Install and configure computer systems, set up networks and servers, and maintain and repair them.'
  },
  {
    title: 'Introduction to Large Language Models',
    issuer: 'Google Cloud, Google Skills',
    date: '22 December 2026',
    note: 'Course completion: what LLMs are, pre-training and fine-tuning, prompt design, instruction and dialog tuning, and parameter-efficient tuning.'
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud, Google Skills',
    date: '22 December 2026',
    note: 'Course completion: how generative AI differs from traditional machine learning, transformers, hallucinations, prompts and foundation models. Passed all four quizzes.'
  },
  { title: 'Machine Learning Using Python', issuer: 'Simplilearn SkillUP', date: '20 October 2026', file: machineLearningFile },
  { title: 'Generative AI Literacy', issuer: 'Simplilearn SkillUP', date: '19 October 2026', file: genAiLiteracyFile },
  { title: 'Cyber Security Webinar', issuer: 'CSU Carig, College of Information and Computing Sciences', date: '10 April 2026', file: cyberSecurityFile }
]

const { open } = useLightbox()
</script>

<template>
  <div>
    <SectionHeading kicker="Awards and certificates" title="Four podiums and six certificates." highlight="Four podiums" :index="6" />

    <div class="grid gap-10 md:grid-cols-12">
      <figure v-reveal class="md:col-span-5">
        <img :src="championPost" alt="Cagayan State University ICpEP.SE chapter post congratulating Joseph Aspa, Jerome Pagaran and John Cedrick Unida, champions of Robotics Line Follower at the Regional ITE Convention 2026" width="900" height="900" loading="lazy" decoding="async" class="shot w-full" />
        <figcaption class="mt-4">
          <span class="inline-flex items-center gap-2  bg-[#f3dfb5] px-3 py-1 text-[12.5px] font-semibold text-[#b7791f]"><span aria-hidden="true">🏆</span> Champion</span>
          <span class="display mt-2 block text-2xl text-ink">Robotics, Line Follower</span>
          <span class="mt-1 block text-[15px] text-muted">ITE Regional Summit 2026 · Saint Paul University Philippines · 22 July 2026</span>
          <span class="mt-1 block text-[15px] text-muted">With Joseph Aspa and Jerome Pagaran</span>
        </figcaption>
      </figure>

      <div class="flex flex-col gap-12 md:col-span-7">
        <section v-reveal="60" aria-labelledby="awards-title">
          <h3 id="awards-title" class="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">More podiums</h3>
          <figure class="mt-4 flex items-center gap-4">
            <img :src="regconMedal" alt="My ICpEP medal from the 2025 Regional Convention, held in my hand" width="800" height="800" loading="lazy" decoding="async" class="h-24 w-24 shrink-0 border-2 border-ink object-cover shadow-[3px_3px_0_#1f1a17]" />
            <figcaption class="text-[15px] leading-relaxed text-ink-2">My medal from the ICpEP.SE Regional Convention 2025 at Saint Paul University Philippines, a year before the summit championship.</figcaption>
          </figure>
          <ul class="mt-4 grid gap-3 sm:grid-cols-3">
            <li v-for="a in awards" :key="a.title" class="ring-glow flex flex-col rounded-2xl border-2 border-rule bg-card p-4 transition-transform hover:-translate-y-1">
              <span
                class="grid h-12 w-12 place-items-center  text-[13px] font-bold shadow-inner ring-4"
                :class="a.medal === 'gold' ? 'bg-[#b7791f] text-[#fbf9f4] ring-[#f3dfb5]' : 'bg-[#3f3832] text-[#fbf9f4] ring-[#efe7d6]'"
                aria-hidden="true"
              >{{ a.rank }}</span>
              <p class="mt-3 text-[15.5px] font-semibold leading-snug text-ink">{{ a.title }}</p>
              <p class="mt-1 text-[14px] leading-snug text-muted">{{ a.issuer }}</p>
            </li>
          </ul>
        </section>

        <section v-reveal="120" aria-labelledby="certs-title">
          <h3 id="certs-title" class="border-b border-rule pb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Certificates</h3>
          <ul>
            <li v-for="c in certificates" :key="c.title" class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-4">
              <div class="min-w-0 flex-1">
                <p class="text-[17px] text-ink">{{ c.title }}</p>
                <p class="text-[15px] text-muted">{{ c.issuer }}<template v-if="c.date"> · {{ c.date }}</template></p>
                <p v-if="c.note" class="mt-1 text-[15px] leading-relaxed text-ink-2">{{ c.note }}</p>
              </div>
              <a v-if="c.file" :href="c.file" target="_blank" rel="noopener noreferrer" class="link shrink-0 text-[15px] text-ink">
                View PDF<span class="sr-only">: {{ c.title }} certificate (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </section>

        <section v-reveal="160" aria-labelledby="repairs-title">
          <h3 id="repairs-title" class="border-b border-rule pb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Hands-on servicing</h3>
          <p class="mt-3 text-[15px] leading-relaxed text-ink-2">The NC II in practice: printers, desktops, power supplies, lab cabling and small electronics I have opened up and worked on.</p>
          <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <li v-for="r in repairs" :key="r.caption">
              <figure>
                <button type="button" class="zoom-btn aspect-square overflow-hidden border-2 border-ink bg-paper-2 shadow-[3px_3px_0_#1f1a17]" :aria-label="`View larger: ${r.alt}`" @click="open({ src: r.src, alt: r.alt, caption: r.caption }, $event)">
                  <img :src="r.src" :alt="r.alt" :width="r.w" :height="r.h" loading="lazy" decoding="async" class="h-full w-full object-cover" />
                  <ZoomBadge compact />
                </button>
                <figcaption class="mt-2 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">{{ r.caption }}</figcaption>
              </figure>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>
