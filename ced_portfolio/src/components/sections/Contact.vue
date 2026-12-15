<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '../SectionHeading.vue'
import ArrowIcon from '../ArrowIcon.vue'
import { mailto, profile } from '../../data/profile'

interface ContactItem {
  label: string
  value: string
  href?: string
  external?: boolean
  copy?: string
}

const items: ContactItem[] = [
  { label: 'Email', value: profile.email, href: mailto(), copy: profile.email },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, copy: profile.phone },
  { label: 'GitHub', value: profile.githubLabel, href: profile.github, external: true },
  { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
  { label: 'Location', value: profile.location }
]

// "Copy" gives quick feedback, then resets.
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
  <div class="flex flex-col">
    <SectionHeading
      eyebrow="Get in touch"
      title="Contact"
      :intro="`${profile.availability} Email is the fastest way to reach me.`"
    />

    <dl class="grid grid-cols-1 md:grid-cols-2 gap-px border border-gray-200 bg-gray-200">
      <div
        v-for="(item, i) in items"
        :key="item.label"
        v-reveal="(i % 2) * 70"
        class="flex flex-col gap-1 bg-white p-6"
        :class="i === items.length - 1 && items.length % 2 === 1 ? 'md:col-span-2' : ''"
      >
        <dt class="text-[10px] uppercase tracking-widest font-bold text-gray-500">{{ item.label }}</dt>
        <dd class="flex flex-wrap items-center gap-x-4 text-[15px] text-black break-words">
          <a
            v-if="item.href"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center min-h-[44px] underline underline-offset-4 decoration-gray-300 hover:decoration-black transition-colors duration-300"
          >{{ item.value }}<span v-if="item.external" class="sr-only">, opens in a new tab</span></a>
          <span v-else class="inline-flex items-center min-h-[44px]">{{ item.value }}</span>
          <button
            v-if="item.copy"
            type="button"
            class="min-h-[36px] text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
            @click="copy(item.label, item.copy)"
          >
            {{ copied === item.label ? 'Copied' : 'Copy' }}<span class="sr-only"> {{ item.label }}</span>
          </button>
        </dd>
      </div>
    </dl>
    <p class="sr-only" aria-live="polite">{{ copied ? `${copied} copied` : '' }}</p>

    <div v-reveal class="mt-8 flex flex-wrap gap-3">
      <a
        :href="mailto()"
        class="group inline-flex items-center justify-center gap-3 min-h-[44px] px-6 border border-black bg-black text-[11px] font-bold tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors duration-300"
      >
        Send an email
        <ArrowIcon />
      </a>
      <a
        :href="profile.resume"
        :download="profile.resumeFileName"
        class="inline-flex items-center justify-center min-h-[44px] px-6 border border-black bg-white text-[11px] font-bold tracking-widest uppercase text-black hover:bg-black hover:text-white transition-colors duration-300"
      >Download CV</a>
      <a
        :href="profile.resume"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center justify-center min-h-[44px] px-6 border border-gray-300 bg-white text-[11px] font-bold tracking-widest uppercase text-black hover:border-black transition-colors duration-300"
      >View CV<span class="sr-only"> in a new tab</span></a>
    </div>
  </div>
</template>
