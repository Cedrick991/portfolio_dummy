<script setup lang="ts">
interface TechItem {
  name: string
  img: string
}

interface FeaturedProject {
  title: string
  outcome: string
  tech: TechItem[]
  linkLabel: string
  href: string
}

const logoFiles = import.meta.glob('../../assets/images/*.{webp,png}', {
  eager: true,
  import: 'default'
}) as Record<string, string>

const t = (name: string, file?: string): TechItem => {
  if (!file) return { name, img: '' }
  const foundImage = logoFiles[`../../assets/images/${file}.webp`] || logoFiles[`../../assets/images/${file}.png`]
  return { name, img: foundImage ? (foundImage as string) : '' }
}

const requestSource = (title: string): string =>
  `mailto:unidacedrick80@gmail.com?subject=${encodeURIComponent(`Source request: ${title}`)}`

const featured: FeaturedProject[] = [
  {
    title: 'Agency Harness',
    outcome: 'A multi-agent AI office app: a CEO agent, worker agents and shared memory, with heavy work in a Rust core.',
    tech: [t('Rust', 'rust'), t('Python', 'python')],
    linkLabel: 'Source on request',
    href: requestSource('Agency Harness')
  },
  {
    title: 'CedLMS',
    outcome: 'AI exam grading that reads handwritten scans with OpenCV and OCR, built solo during OJT.',
    tech: [t('OpenCV', 'opencv'), t('OCR', 'ocr'), t('React', 'react_logo')],
    linkLabel: 'Source on request',
    href: requestSource('CedLMS')
  },
  {
    title: 'Line-Follower Robot',
    outcome: 'Champion autonomous line-follower: PID control smoothed by a Kalman filter on a custom PCB.',
    tech: [t('C++', 'cpp_logo'), t('Arduino', 'arduino_ide')],
    linkLabel: 'Source on request',
    href: requestSource('Line-Follower Robot')
  }
]
</script>

<template>
  <div class="flex flex-col gap-4 mb-12">
    <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 block">Featured</span>
    <ul class="grid grid-cols-1 md:grid-cols-3 border-t border-l border-gray-200">
      <li
        v-for="project in featured"
        :key="project.title"
        class="flex flex-col gap-4 p-6 border-r border-b border-gray-200 bg-white"
      >
        <h3 class="text-xl font-serif text-black">{{ project.title }}</h3>
        <p class="text-[14px] leading-relaxed text-gray-600">{{ project.outcome }}</p>

        <ul class="flex flex-wrap gap-1.5 mt-auto">
          <li
            v-for="tech in project.tech"
            :key="tech.name"
            class="flex items-center gap-1.5 px-2 py-1 bg-white border border-gray-200 rounded-sm text-gray-600"
          >
            <img v-if="tech.img" :src="tech.img" alt="" class="w-3.5 h-3.5 object-contain" />
            <span class="text-[9px] font-bold tracking-wider uppercase">{{ tech.name }}</span>
          </li>
        </ul>

        <a
          :href="project.href"
          class="flex items-center justify-between min-h-[44px] px-4 border border-gray-200 text-[10px] font-bold uppercase tracking-widest text-gray-700 hover:bg-black hover:text-white hover:border-black transition-colors duration-300 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <span>{{ project.linkLabel }}</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </a>
      </li>
    </ul>
  </div>
</template>
