<script setup lang="ts">
import { ref } from 'vue'
import { mailto, profile } from '../../data/profile'

interface Item {
  label: string
  value: string
  href?: string
  external?: boolean
  copy?: string
}

const items: Item[] = [
  { label: 'Email', value: profile.email, href: mailto('Opportunity for John Cedrick Unida'), copy: profile.email },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, copy: profile.phone },
  { label: 'GitHub', value: profile.githubLabel, href: profile.github, external: true },
  { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
  { label: 'Address', value: profile.location }
]

const copied = ref<string | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
const copy = async (label: string, text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = label
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = null), 1800)
  } catch {
    copied.value = null
  }
}
</script>

<template>
  <div class="grid gap-12 md:grid-cols-12">
    <div v-reveal class="md:col-span-6">
      <p class="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-ink"><span class="chip is-ink !px-1.5 !py-0.5">09</span><span>Contact</span><span class="h-[2px] w-10 bg-ink" aria-hidden="true"></span></p>
      <h2 class="display mt-4 text-[1.9rem] text-[#1f1a17] sm:text-[2.4rem] md:text-[3rem]">Let's build something <span class="grad-text-light">that works.</span></h2>
      <p class="mt-5 max-w-md text-[17px] leading-relaxed text-[#1f1a17]">{{ profile.availability }} I usually reply within a day.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a :href="mailto('Opportunity for John Cedrick Unida')" class="btn-px min-h-[48px]">Email me</a>
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn-px is-ghost min-h-[48px]">Download CV</a>
        <a :href="profile.resume" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[48px] items-center px-2 text-[16px] font-mono text-[#2c5d8f] underline decoration-[#1f1a17] underline-offset-4 hover:text-[#1f1a17]">View CV<span class="sr-only"> (opens in a new tab)</span></a>
      </div>
    </div>

    <dl v-reveal="80" class="glass rounded-2xl px-5 md:col-span-6 md:px-7">
      <div v-for="item in items" :key="item.label" class="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-[#1f1a17] py-4 last:border-b-0">
        <dt class="w-24 shrink-0 text-[15px] text-[#3f3832]">{{ item.label }}</dt>
        <dd class="min-w-0 flex-1 break-words text-[17px] text-[#1f1a17]">
          <a v-if="item.href" :href="item.href" v-bind="item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}" class="underline decoration-[#1f1a17] underline-offset-4 transition-colors hover:decoration-[#2c5d8f]">{{ item.value }}</a>
          <span v-else>{{ item.value }}</span>
        </dd>
        <button v-if="item.copy" type="button" class="min-h-[32px] text-[14px] text-[#3f3832] hover:text-[#1f1a17]" @click="copy(item.label, item.copy)">
          {{ copied === item.label ? 'Copied' : 'Copy' }}<span class="sr-only"> {{ item.label.toLowerCase() }}</span>
        </button>
      </div>
    </dl>
  </div>
</template>
