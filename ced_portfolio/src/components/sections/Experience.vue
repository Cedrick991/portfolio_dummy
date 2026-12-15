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
      intro="A production LMS during training, client sites as a freelancer, and robots on a competition track."
    />
    <ol>
      <li v-for="role in roles" :key="role.title" v-reveal class="grid gap-4 border-t border-rule py-10 md:grid-cols-12 md:gap-8">
        <p class="text-[15px] text-muted md:col-span-3">{{ role.period }}</p>
        <div class="md:col-span-9">
          <h3 class="display text-2xl text-ink md:text-3xl">{{ role.title }}</h3>
          <p class="mt-1 text-[15px] text-muted">{{ role.org }}</p>
          <p class="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">{{ role.summary }}</p>
          <ul class="mt-5 flex max-w-2xl flex-col gap-2">
            <li v-for="p in role.points" :key="p" class="flex gap-3 text-[16px] leading-relaxed text-ink-2">
              <span class="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true"></span>{{ p }}
            </li>
          </ul>
          <p class="mt-5 text-[14px] text-muted"><span class="text-ink">Built with</span> {{ role.stack }}</p>
          <a v-if="role.link" :href="role.link.href" target="_blank" rel="noopener noreferrer" class="link mt-4 inline-block text-[15px] text-ink">
            {{ role.link.label }}<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </li>
    </ol>
  </div>
</template>
