<script setup lang="ts">
import lineFollowerCert from '../../assets/certificates/line_follower.png'
import machineLearningFile from '../../assets/certificates/Machine_Learning_Using_Python.pdf?url'
import genAiLiteracyFile from '../../assets/certificates/Generative_AI_Literacy.pdf?url'
import cyberSecurityFile from '../../assets/certificates/Cyber_Security_Webinar.pdf?url'

interface Certificate {
  title: string
  issuer?: string
  date?: string
  description?: string
  image?: string
  file?: string
}

const certificates: Certificate[] = [
  {
    title: 'Champion, Autonomous Line-Follower',
    issuer: 'IT Convention Robotics Competition',
    date: 'August 2026',
    description: 'Secured the championship title by designing, programming, and calibrating a custom autonomous robot utilizing advanced PID control loops and Kalman filtering for high-speed track navigation.',
    image: lineFollowerCert
  },
  {
    title: '1st Place, Line Follower',
    issuer: 'SPUP Regional Convention'
  },
  {
    title: '2nd Place, Logic and Circuit Design',
    issuer: 'Regional Convention'
  },
  {
    title: 'Silver Medal, Breadboarding',
    issuer: 'Regional Breadboarding Competition'
  },
  {
    title: 'Machine Learning Using Python',
    issuer: 'Simplilearn SkillUP',
    date: '20 October 2026',
    description: 'Certificate of completion for the online course.',
    file: machineLearningFile
  },
  {
    title: 'Generative AI Literacy',
    issuer: 'Simplilearn SkillUP',
    date: '19 October 2026',
    description: 'Certificate of accomplishment for passing the assessment.',
    file: genAiLiteracyFile
  },
  {
    title: 'Cyber Security Webinar',
    issuer: 'CSU Carig Campus, College of Information and Computing Sciences',
    date: 'April 2026',
    description: 'Certificate of participation. Theme: Stay Secure in a Digital World.',
    file: cyberSecurityFile
  }
]
</script>

<template>
  <section class="animate-fade-in w-full flex flex-col">
    
    <div class="flex flex-col border-b border-gray-300 pb-8 mb-12">
      <span class="text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-3 block">Milestones</span>
      <h2 class="text-4xl font-serif text-black">Certificates & Awards</h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div
        v-for="cert in certificates"
        :key="cert.title"
        class="group flex flex-col border border-gray-200 bg-white hover:border-black transition-colors duration-300"
      >
        <div v-if="cert.image" class="h-56 w-full bg-gray-50 border-b border-gray-200 overflow-hidden relative flex items-center justify-center p-4">
          <img
            :src="cert.image"
            :alt="cert.title"
            class="w-full h-full object-contain group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out shadow-sm"
          />
        </div>

        <div class="flex flex-col p-6 md:p-8 flex-grow">
          <span v-if="cert.date" class="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2 block">
            {{ cert.date }}
          </span>
          
          <h3 class="text-xl font-serif text-black leading-snug mb-1">
            {{ cert.title }}
          </h3>
          
          <span v-if="cert.issuer" class="text-[10px] font-bold tracking-widest uppercase text-black mb-4 block">
            {{ cert.issuer }}
          </span>
          
          <p v-if="cert.description" class="text-[13px] text-gray-500 leading-relaxed mt-auto">
            {{ cert.description }}
          </p>

          <a
            v-if="cert.file"
            :href="cert.file"
            target="_blank"
            rel="noopener"
            class="mt-6 inline-flex items-center justify-between min-h-[44px] px-4 border border-gray-200 text-[10px] font-bold uppercase tracking-widest text-gray-700 hover:bg-black hover:text-white hover:border-black transition-colors duration-300 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span>View certificate<span class="sr-only">: {{ cert.title }}, opens in a new tab</span></span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>
        </div>
      </div>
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