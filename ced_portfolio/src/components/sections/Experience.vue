<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import TechChip from '../TechChip.vue'
import ArrowIcon from '../ArrowIcon.vue'
import { tech, type Tech } from '../../data/logos'

interface Role {
  period: string
  title: string
  org: string
  summary: string
  points: string[]
  tech: Tech[]
  link?: { label: string; href: string }
}

const roles: Role[] = [
  {
    period: 'May – Jun 2026',
    title: 'Solo Developer, On-the-Job Training',
    org: 'Computer Engineering Laboratory, Cagayan State University · 240 hours',
    summary:
      'Sole developer of CedLMS, the lab’s learning management system: I built it, deployed it and kept it running for real users on a zero hosting budget.',
    points: [
      'Deployed on Vercel and Render with GitHub Actions, and handled daily troubleshooting and user support.',
      'Ran security testing and built an admin dashboard with IP blocking.',
      'Automated account, API key and MongoDB database provisioning, so onboarding no longer needed manual setup.',
      'Cut AI token usage so the system could serve more users, and wrote the full OJT documentation package.'
    ],
    tech: [
      tech('React', 'react_logo'),
      tech('TypeScript', 'typescript'),
      tech('Express', 'expressjs'),
      tech('MongoDB', 'mongodb'),
      tech('Vercel', 'vercel'),
      tech('Render', 'render'),
      tech('GitHub Actions', 'github')
    ],
    link: { label: 'Open CedLMS', href: 'https://ced-lms.vercel.app' }
  },
  {
    period: 'Freelance',
    title: 'Freelance Web Developer',
    org: 'Self-employed',
    summary: 'Paid client projects delivered end to end, from the brief to a live deployment.',
    points: [
      'A veterinary platform with a Stripe store.',
      'Custom interactive gift sites built to each client’s spec and hosted on Vercel.'
    ],
    tech: [tech('HTML5', 'html-5'), tech('CSS3', 'css'), tech('JavaScript', 'javascript'), tech('Stripe'), tech('Vercel', 'vercel')]
  },
  {
    period: 'Competitions',
    title: 'Robotics Competitor',
    org: 'Regional and university robotics competitions',
    summary:
      'Designed, built and tuned autonomous line-follower robots, from breadboard prototypes to a custom PCB and 3D-printed chassis.',
    points: [
      'Champion, Autonomous Line-Follower, IT Convention Robotics Competition, August 2026.',
      '1st Place, Line Follower, Saint Paul University Philippines Regional Convention.'
    ],
    tech: [tech('C++', 'cpp_logo'), tech('Arduino', 'arduino_ide'), tech('PCB design'), tech('3D printing')]
  }
]
</script>

<template>
  <div class="flex flex-col">
    <SectionHeading
      eyebrow="Work history"
      title="Experience"
      intro="Where my code has run for real people: a production LMS during training, client sites as a freelancer, and robots on a competition track."
    />

    <ol class="relative flex flex-col">
      <li
        v-for="role in roles"
        :key="role.title"
        v-reveal
        class="grid grid-cols-1 md:grid-cols-[9rem_1fr] gap-3 md:gap-10 border-b border-gray-200 py-10 first:pt-0 last:border-0"
      >
        <div class="flex items-center gap-2 md:flex-col md:items-start md:gap-1 md:pt-2">
          <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-black md:hidden" aria-hidden="true"></span>
          <span class="text-[11px] font-bold uppercase tracking-widest text-gray-500">{{ role.period }}</span>
        </div>

        <div class="flex flex-col gap-4 min-w-0">
          <div>
            <h3 class="text-2xl md:text-3xl font-serif text-black leading-tight">{{ role.title }}</h3>
            <p class="mt-2 text-[11px] font-bold uppercase tracking-widest text-black">{{ role.org }}</p>
          </div>
          <p class="max-w-3xl text-[15px] leading-relaxed text-gray-600">{{ role.summary }}</p>
          <ul class="flex max-w-3xl flex-col gap-2">
            <li
              v-for="point in role.points"
              :key="point"
              class="relative pl-4 text-[14px] leading-relaxed text-gray-500 before:absolute before:left-0 before:top-[0.65em] before:h-px before:w-2 before:bg-gray-400"
            >
              {{ point }}
            </li>
          </ul>
          <ul class="flex flex-wrap gap-1.5" aria-label="Tools used">
            <TechChip v-for="item in role.tech" :key="item.name" :item="item" />
          </ul>
          <a
            v-if="role.link"
            :href="role.link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-2 self-start min-h-[44px] text-[10px] font-bold uppercase tracking-widest text-black border-b border-black hover:text-gray-500 hover:border-gray-400 transition-colors"
          >
            {{ role.link.label }}<span class="sr-only">, opens in a new tab</span>
            <ArrowIcon external />
          </a>
        </div>
      </li>
    </ol>
  </div>
</template>
