<script setup lang="ts">
import myCV from '../../assets/cv/Unida_John_Cedrick_Resume_AI.pdf?url'

interface ContactItem {
  label: string
  value: string
  href?: string
  external?: boolean
}

const contactItems: ContactItem[] = [
  { label: 'Email', value: 'unidacedrick80@gmail.com', href: 'mailto:unidacedrick80@gmail.com' },
  { label: 'Location', value: 'Alcala / Tuguegarao, Cagayan, Philippines' },
  { label: 'GitHub', value: 'github.com/Cedrick991', href: 'https://github.com/Cedrick991', external: true },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/john-cedrick-unida-72b6a6397',
    href: 'https://www.linkedin.com/in/john-cedrick-unida-72b6a6397/',
    external: true
  }
]
</script>

<template>
  <section class="animate-fade-in w-full flex flex-col">
    <div class="flex flex-col border-b border-gray-300 pb-8 mb-10">
      <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-3 block">Get in touch</span>
      <h2 class="text-4xl font-serif text-black">Contact</h2>
      <p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-gray-600">
        Open to junior AI / automation / full-stack roles, available immediately. Email is the fastest way to reach me.
      </p>
    </div>

    <dl class="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-200">
      <div
        v-for="item in contactItems"
        :key="item.label"
        class="flex flex-col gap-2 p-6 border-r border-b border-gray-200 bg-white"
      >
        <dt class="text-[10px] uppercase tracking-widest font-bold text-gray-500">{{ item.label }}</dt>
        <dd class="text-[15px] text-black break-words">
          <a
            v-if="item.href"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center min-h-[44px] underline underline-offset-4 decoration-gray-300 hover:decoration-black transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >{{ item.value }}</a>
          <span v-else>{{ item.value }}</span>
        </dd>
      </div>
    </dl>

    <div class="mt-8 flex flex-wrap gap-3">
      <a
        href="mailto:unidacedrick80@gmail.com"
        class="inline-flex items-center justify-center min-h-[44px] px-6 border border-black bg-black text-[11px] font-bold tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >Send an email</a>
      <a
        :href="myCV"
        download="Unida_John_Cedrick_Resume_AI.pdf"
        class="inline-flex items-center justify-center min-h-[44px] px-6 border border-black bg-white text-[11px] font-bold tracking-widest uppercase text-black hover:bg-black hover:text-white transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >Download CV</a>
      <a
        :href="myCV"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center justify-center min-h-[44px] px-6 border border-gray-300 bg-white text-[11px] font-bold tracking-widest uppercase text-black hover:border-black transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >View CV<span class="sr-only"> in a new tab</span></a>
    </div>
  </section>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.4s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .animate-fade-in { animation: none; }
}
</style>
