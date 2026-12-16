<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'

interface Role {
  period: string
  title: string
  org: string
  summary: string
  points: string[]
  stack: string
  link?: { label: string; href: string }
}

const roles: Role[] = [
  {
    period: 'May to June 2026',
    title: 'Solo Developer, On-the-Job Training',
    org: 'Computer Engineering Laboratory, Cagayan State University · 240 hours',
    summary:
      'Sole developer of CedLMS, the lab’s learning management system. I built it, deployed it and kept it running for real users on a zero hosting budget.',
    points: [
      'Deployed on Vercel and Render with GitHub Actions, and handled daily troubleshooting and user support.',
      'Ran security testing and built an admin dashboard with IP blocking.',
      'Automated account, API key and MongoDB database setup, so onboarding no longer needed manual work.',
      'Cut AI token usage so the system could serve more users, and wrote the full OJT documentation package.'
    ],
    stack: 'React, TypeScript, Express, MongoDB, Vercel, Render, GitHub Actions',
    link: { label: 'Open CedLMS', href: 'https://ced-lms.vercel.app' }
  },
  {
    period: 'Freelance',
    title: 'Freelance Web Developer',
    org: 'Self-employed',
    summary: 'Paid client projects delivered end to end, from the brief to a live deployment.',
    points: ['A veterinary platform with a Stripe store.', 'Custom interactive gift sites built to each client’s spec and hosted on Vercel.'],
    stack: 'HTML, CSS, JavaScript, Stripe, Vercel'
  },
  {
    period: 'Competitions',
    title: 'Robotics Competitor',
    org: 'Regional and university robotics competitions',
    summary: 'Designed, built and tuned autonomous line-follower robots, from breadboard prototypes to a custom PCB and 3D-printed chassis.',
    points: [
      'Champion, Autonomous Line-Follower, IT Convention Robotics Competition, August 2026.',
      '1st Place, Line Follower, Saint Paul University Philippines Regional Convention.'
    ],
    stack: 'C++, Arduino, PCB design, 3D printing'
  }
]
</script>

<template>
  <div>
    <SectionHeading
      kicker="Experience"
      title="Where my code has run for real people."
      highlight="for real people."
      :index="3"
      intro="A production LMS during training, client sites as a freelancer, and robots on a competition track."
    />
    <ol class="relative">
      <span class="absolute bottom-6 left-[7px] top-6 w-[2px] bg-gradient-to-b from-[#7aa2f7] via-[#7dcfff] to-[#bb9af7] md:left-[calc(25%+7px)]" aria-hidden="true"></span>
      <li v-for="role in roles" :key="role.title" v-reveal class="relative grid gap-3 py-6 pl-10 md:grid-cols-12 md:gap-8 md:pl-0">
        <span class="absolute left-0 top-9 flex h-4 w-4 items-center justify-center rounded-full bg-[#16161e] ring-4 ring-[#283457] md:left-[25%]" aria-hidden="true"><span class="h-2 w-2 rounded-full bg-gradient-to-br from-[#7aa2f7] to-[#7dcfff]"></span></span>
        <p class="pt-7 font-mono text-[13.5px] text-muted md:col-span-3 md:pr-10 md:text-right">{{ role.period }}</p>
        <div class="ring-glow rounded-2xl border border-rule bg-card p-6 shadow-[0_24px_48px_-36px_rgba(0,0,0,0.4)] md:col-span-9 md:ml-10 md:p-7">
          <h3 class="display text-2xl tracking-[-0.02em] text-ink md:text-3xl">{{ role.title }}</h3>
          <p class="mt-1 text-[15px] font-medium text-accent">{{ role.org }}</p>
          <p class="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">{{ role.summary }}</p>
          <ul class="mt-5 flex max-w-2xl flex-col gap-2">
            <li v-for="p in role.points" :key="p" class="flex gap-3 text-[16px] leading-relaxed text-ink-2">
              <span class="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#7aa2f7] to-[#7dcfff]" aria-hidden="true"></span>{{ p }}
            </li>
          </ul>
          <p class="mt-5 flex flex-wrap gap-2">
            <span v-for="t in role.stack.split(', ')" :key="t" class="rounded-md border border-rule bg-paper-2 px-2.5 py-1 text-[13px] text-ink-2">{{ t }}</span>
          </p>
          <a v-if="role.link" :href="role.link.href" target="_blank" rel="noopener noreferrer" class="link mt-4 inline-block text-[15px] font-semibold text-ink">
            {{ role.link.label }} ↗<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </li>
    </ol>
  </div>
</template>
