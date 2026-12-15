<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import lineFollowerCert from '../../assets/work/line-follower-cert.webp'
import machineLearningFile from '../../assets/certificates/Machine_Learning_Using_Python.pdf?url'
import genAiLiteracyFile from '../../assets/certificates/Generative_AI_Literacy.pdf?url'
import cyberSecurityFile from '../../assets/certificates/Cyber_Security_Webinar.pdf?url'

interface Entry {
  title: string
  issuer: string
  date?: string
  note?: string
  file?: string
}

const awards: Entry[] = [
  { title: '1st Place, Line Follower', issuer: 'Saint Paul University Philippines Regional Convention' },
  { title: '2nd Place, Logic and Circuit Design', issuer: 'Regional Convention' },
  { title: 'Silver Medal, Breadboarding', issuer: 'Regional Breadboarding Competition' }
]

const certificates: Entry[] = [
  {
    title: 'National Certificate II, Computer Systems Servicing',
    issuer: 'TESDA',
    date: 'Issued Nov 2026, valid to Nov 2031',
    note: 'Install and configure computer systems, set up networks and servers, and maintain and repair them.'
  },
  { title: 'Machine Learning Using Python', issuer: 'Simplilearn SkillUP', date: '20 October 2026', file: machineLearningFile },
  { title: 'Generative AI Literacy', issuer: 'Simplilearn SkillUP', date: '19 October 2026', file: genAiLiteracyFile },
  { title: 'Cyber Security Webinar', issuer: 'CSU Carig, College of Information and Computing Sciences', date: '10 April 2026', file: cyberSecurityFile }
]
</script>

<template>
  <div>
    <SectionHeading kicker="Awards and certificates" title="Four podiums and four certificates." />

    <div class="grid gap-10 md:grid-cols-12">
      <figure v-reveal class="md:col-span-5">
        <img :src="lineFollowerCert" alt="Certificate for the champion autonomous line-follower, IT Convention Robotics Competition" width="675" height="430" loading="lazy" decoding="async" class="shot w-full" />
        <figcaption class="mt-4">
          <span class="display block text-2xl text-ink">Champion, Autonomous Line-Follower</span>
          <span class="mt-1 block text-[15px] text-muted">IT Convention Robotics Competition · August 2026</span>
        </figcaption>
      </figure>

      <div class="flex flex-col gap-12 md:col-span-7">
        <section v-reveal="60" aria-labelledby="awards-title">
          <h3 id="awards-title" class="border-b border-rule pb-3 text-[15px] text-copper">More awards</h3>
          <ul>
            <li v-for="a in awards" :key="a.title" class="border-b border-rule py-4">
              <p class="text-[17px] text-ink">{{ a.title }}</p>
              <p class="text-[15px] text-muted">{{ a.issuer }}</p>
            </li>
          </ul>
        </section>

        <section v-reveal="120" aria-labelledby="certs-title">
          <h3 id="certs-title" class="border-b border-rule pb-3 text-[15px] text-copper">Certificates</h3>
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
      </div>
    </div>
  </div>
</template>
