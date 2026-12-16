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
      <p class="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">Contact</p>
      <h2 class="display mt-3 text-[2.2rem] leading-[1.1] text-paper md:text-[3rem]">Let's build something that works.</h2>
      <p class="mt-5 max-w-md text-[17px] leading-relaxed text-[#cbd5e1]">{{ profile.availability }} I usually reply within a day.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a :href="mailto('Opportunity for John Cedrick Unida')" class="inline-flex min-h-[48px] items-center rounded-full bg-copper px-6 text-[16px] text-paper transition-colors hover:bg-copper-dark">Email me</a>
        <a :href="profile.resume" :download="profile.resumeFileName" class="inline-flex min-h-[48px] items-center rounded-full border border-[#334155] px-6 text-[16px] text-paper transition-colors hover:border-[#93c5fd]">Download CV</a>
        <a :href="profile.resume" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[48px] items-center px-2 text-[16px] text-[#cbd5e1] underline decoration-[#334155] underline-offset-4 hover:text-paper">View CV<span class="sr-only"> (opens in a new tab)</span></a>
      </div>
    </div>

    <dl v-reveal="80" class="md:col-span-6">
      <div v-for="item in items" :key="item.label" class="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-[#1e293b] py-4 first:border-t">
        <dt class="w-24 shrink-0 text-[15px] text-[#94a3b8]">{{ item.label }}</dt>
        <dd class="min-w-0 flex-1 break-words text-[17px] text-paper">
          <a v-if="item.href" :href="item.href" v-bind="item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}" class="underline decoration-[#334155] underline-offset-4 transition-colors hover:decoration-[#93c5fd]">{{ item.value }}</a>
          <span v-else>{{ item.value }}</span>
        </dd>
        <button v-if="item.copy" type="button" class="min-h-[32px] text-[14px] text-[#94a3b8] hover:text-paper" @click="copy(item.label, item.copy)">
          {{ copied === item.label ? 'Copied' : 'Copy' }}<span class="sr-only"> {{ item.label.toLowerCase() }}</span>
        </button>
      </div>
    </dl>
  </div>
</template>
