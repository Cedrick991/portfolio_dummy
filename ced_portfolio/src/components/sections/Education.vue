<script setup lang="ts">
interface EducationEntry {
  period: string
  title: string
  institution: string
  details: string[]
}

const entries: EducationEntry[] = [
  {
    period: 'Expected 2027',
    title: 'BS Computer Engineering',
    institution: 'Cagayan State University - Carig Campus',
    details: ['Currently a 4th-year student.']
  },
  {
    period: 'May - Jun 2026',
    title: 'On-the-Job Training, 240 hours',
    institution: 'CSU Computer Engineering Laboratory',
    details: ['Built CedLMS, a learning management system with AI exam grading, during the training.']
  }
]
</script>

<template>
  <section class="animate-fade-in w-full flex flex-col">
    <div class="flex flex-col border-b border-gray-300 pb-8 mb-10">
      <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-3 block">Background</span>
      <h2 class="text-4xl font-serif text-black">Education</h2>
    </div>

    <ol class="grid grid-cols-1 md:grid-cols-2 border-t border-l border-gray-200">
      <li
        v-for="entry in entries"
        :key="entry.title"
        class="flex flex-col gap-2 p-6 md:p-8 border-r border-b border-gray-200 bg-white"
      >
        <span class="text-[10px] font-bold uppercase tracking-widest text-gray-500">{{ entry.period }}</span>
        <h3 class="text-xl font-serif text-black">{{ entry.title }}</h3>
        <span class="text-[10px] font-bold tracking-widest uppercase text-black">{{ entry.institution }}</span>
        <p v-for="detail in entry.details" :key="detail" class="text-[13px] leading-relaxed text-gray-600">{{ detail }}</p>
      </li>
    </ol>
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
