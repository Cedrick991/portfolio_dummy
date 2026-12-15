<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'

const coursework = [
  'Digital Signal Processing',
  'Computer Organization and Architecture',
  'Database Systems',
  'Computer Networks',
  'Object-Oriented Programming',
  'Logic Design',
  'Emerging Technologies in CpE'
]
</script>

<template>
  <div class="flex flex-col">
    <SectionHeading eyebrow="Background" title="Education" />

    <article v-reveal class="grid grid-cols-1 md:grid-cols-[9rem_1fr] gap-3 md:gap-10">
      <span class="text-[11px] font-bold uppercase tracking-widest text-gray-500 md:pt-2">Expected 2027</span>
      <div class="flex flex-col gap-4">
        <div>
          <h3 class="text-2xl md:text-3xl font-serif text-black leading-tight">B.S. Computer Engineering</h3>
          <p class="mt-2 text-[11px] font-bold uppercase tracking-widest text-black">
            Cagayan State University, Carig Campus · Tuguegarao City
          </p>
        </div>
        <p class="max-w-2xl text-[15px] leading-relaxed text-gray-600">
          4th-year student. Completed 240 hours of on-the-job training in the university’s Computer Engineering Laboratory in 2026.
        </p>
        <div class="flex flex-col gap-3">
          <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500">Relevant coursework</span>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="course in coursework"
              :key="course"
              class="border border-gray-200 px-3 py-1.5 text-[12px] text-gray-600"
            >
              {{ course }}
            </li>
          </ul>
        </div>
      </div>
    </article>
  </div>
</template>
