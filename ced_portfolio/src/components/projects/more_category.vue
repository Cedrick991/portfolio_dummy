<script setup lang="ts">
interface Repo {
  title: string
  url: string
}

const repos: Repo[] = [
  { title: 'ipem-simulator', url: 'https://github.com/Cedrick991/ipem-simulator' },
  { title: 'test_ai_vision', url: 'https://github.com/Cedrick991/test_ai_vision' },
  { title: 'voice_changer', url: 'https://github.com/Cedrick991/voice_changer' },
  { title: 'bhns_web', url: 'https://github.com/Cedrick991/bhns_web' },
  { title: 'WebScan', url: 'https://github.com/Cedrick991/WebScan' },
  { title: 'dsp', url: 'https://github.com/Cedrick991/dsp' },
  { title: 'task-manager', url: 'https://github.com/Cedrick991/task-manager' },
  { title: 'phoeni', url: 'https://github.com/Cedrick991/phoeni' },
  { title: 'AlphaCentauri', url: 'https://github.com/Cedrick991/AlphaCentauri' },
  { title: 'designs', url: 'https://github.com/Cedrick991/designs' }
]
</script>

<template>
  <section class="animate-fade-in w-full">
    <ul class="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-200">
      <li
        v-for="repo in repos"
        :key="repo.title"
        class="flex flex-col gap-6 p-6 md:p-8 border-r border-b border-gray-200 bg-white hover:bg-gray-50 transition-colors duration-300"
      >
        <h3 class="text-xl font-serif text-black break-words">{{ repo.title }}</h3>
        <a
          :href="repo.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group mt-auto flex items-center justify-between min-h-[44px] px-4 py-3 bg-white border border-gray-200 text-[10px] font-bold uppercase tracking-widest text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all duration-300 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <span>View Repository<span class="sr-only">: {{ repo.title }}</span></span>
          <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .animate-fade-in { animation: none; }
}
</style>
