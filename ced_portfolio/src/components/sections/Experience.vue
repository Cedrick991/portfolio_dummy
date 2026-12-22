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
    points: [
      'A veterinary platform with a Stripe store.',
      'A website for a nail and makeup studio, with a booking calendar and a lookbook of the artist’s work.',
      'Custom interactive gift sites built to each client’s spec and hosted on Vercel.'
    ],
    stack: 'HTML, CSS, JavaScript, Stripe, Vercel'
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
      intro="A production LMS during training and paid client sites as a freelancer. My competition wins are under Awards."
    />
    <ol class="relative">
      <span class="absolute bottom-6 left-[7px] top-6 w-[2px] bg-gradient-to-b from-[#2c5d8f] via-[#2c5d8f] to-[#8d6041] md:left-[calc(25%+7px)]" aria-hidden="true"></span>
      <li v-for="role in roles" :key="role.title" v-reveal class="relative grid gap-3 py-6 pl-10 md:grid-cols-12 md:gap-8 md:pl-0">
        <span class="absolute left-0 top-9 flex h-4 w-4 items-center justify-center  bg-[#fbf9f4] ring-4 ring-[#cfe0f0] md:left-[25%]" aria-hidden="true"><span class="h-2 w-2  border-2 border-ink bg-accent"></span></span>
        <p class="pt-7 font-mono text-[13.5px] text-muted md:col-span-3 md:pr-10 md:text-right">{{ role.period }}</p>
        <div class="ring-glow rounded-2xl border-2 border-rule bg-card p-6 shadow-[4px_4px_0_0_#1f1a17] md:col-span-9 md:ml-10 md:p-7">
          <h3 class="display text-2xl tracking-[-0.02em] text-ink md:text-3xl">{{ role.title }}</h3>
          <p class="mt-1 text-[15px] font-medium text-accent">{{ role.org }}</p>
          <p class="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">{{ role.summary }}</p>
          <ul class="mt-5 flex max-w-2xl flex-col gap-2">
            <li v-for="p in role.points" :key="p" class="flex gap-3 text-[16px] leading-relaxed text-ink-2">
              <span class="mt-[0.6em] h-1.5 w-1.5 shrink-0  border-2 border-ink bg-accent" aria-hidden="true"></span>{{ p }}
            </li>
          </ul>
          <p class="mt-5 flex flex-wrap gap-2">
            <span v-for="t in role.stack.split(', ')" :key="t" class="border-[1.5px] border-ink bg-paper-2 px-2 py-0.5 font-mono text-[12px] text-ink-2">{{ t }}</span>
          </p>
          <a v-if="role.link" :href="role.link.href" target="_blank" rel="noopener noreferrer" class="link mt-4 inline-block text-[15px] font-semibold text-ink">
            {{ role.link.label }} ↗<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </li>
    </ol>
  </div>
</template>
