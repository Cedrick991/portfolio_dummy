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
      <p class="flex items-center gap-2 font-mono text-[13px] font-bold"><span class="bg-[#7aa2f7] px-1.5 text-[#16161e]">10</span><span class="text-[#9ece6a]">~/contact</span><span class="text-[#565f89]">$</span></p>
      <h2 class="display mt-4 text-[1.9rem] text-[#c0caf5] sm:text-[2.4rem] md:text-[3rem]">Let's build something <span class="grad-text-light">that works.</span></h2>
      <p class="mt-5 max-w-md text-[17px] leading-relaxed text-[#c0caf5]">{{ profile.availability }} I usually reply within a day.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a :href="mailto('Opportunity for John Cedrick Unida')" class="btn-px min-h-[48px]">Email me</a>
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn-px is-ghost min-h-[48px]">Download CV</a>
        <a :href="profile.resume" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[48px] items-center px-2 text-[16px] font-mono text-[#7dcfff] underline decoration-[#3b4261] underline-offset-4 hover:text-[#c0caf5]">View CV<span class="sr-only"> (opens in a new tab)</span></a>
      </div>
    </div>

    <dl v-reveal="80" class="glass rounded-2xl px-5 md:col-span-6 md:px-7">
      <div v-for="item in items" :key="item.label" class="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-[#3b4261] py-4 last:border-b-0">
        <dt class="w-24 shrink-0 text-[15px] text-[#a9b1d6]">{{ item.label }}</dt>
        <dd class="min-w-0 flex-1 break-words text-[17px] text-[#c0caf5]">
          <a v-if="item.href" :href="item.href" v-bind="item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}" class="underline decoration-[#3b4261] underline-offset-4 transition-colors hover:decoration-[#7aa2f7]">{{ item.value }}</a>
          <span v-else>{{ item.value }}</span>
        </dd>
        <button v-if="item.copy" type="button" class="min-h-[32px] text-[14px] text-[#a9b1d6] hover:text-[#c0caf5]" @click="copy(item.label, item.copy)">
          {{ copied === item.label ? 'Copied' : 'Copy' }}<span class="sr-only"> {{ item.label.toLowerCase() }}</span>
        </button>
      </div>
    </dl>
  </div>
</template>
