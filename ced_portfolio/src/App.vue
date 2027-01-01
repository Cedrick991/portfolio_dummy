<script setup lang="ts">
// A plain page for recruiters: who I am, what I want, my main projects as
// cards with their photos and clips, live sites, experience, awards, GitHub
// activity and how to reach me. Each project is its own card, dealt in as it
// scrolls into view. The full portfolio is kept in AppFull.vue.
import portrait from './assets/portrait.webp'
import Lightbox from './components/media/Lightbox.vue'
import GithubActivity from './components/simple/GithubActivity.vue'
import Thumb from './components/simple/Thumb.vue'
import FanGallery from './components/simple/FanGallery.vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useLightbox } from './composables/useLightbox'
import { mailto, profile } from './data/profile'
import { projects, type Project } from './data/projects'
import { awardProof, awards, certificates, featured, jobs, liveSites, projectMedia, servicing, skills } from './data/simple'

const { open } = useLightbox()
const year = new Date().getFullYear()

const nav = [
  { id: 'projects', label: 'Projects' },
  { id: 'live', label: 'Live sites' },
  { id: 'experience', label: 'Experience' },
  { id: 'awards', label: 'Awards' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' }
]

const shownIds = new Set(['cedlms', 'ced-agency', 'sinagtala', 'drone-view', 'line-follower', 'esp32-fc'])
const others: Project[] = projects.filter((p) => !shownIds.has(p.id))
// Projects with a picture or clip get a card; the rest sit in the fold-out list.
const withMedia = others.filter((p) => p.id in projectMedia)
const textOnly = others.filter((p) => !(p.id in projectMedia))
const linksOf = (p: Project) => [p.demo, p.repo].filter((l): l is NonNullable<typeof l> => !!l)

const inner = 'mx-auto max-w-5xl px-5 py-14 sm:py-20'
const tilt = (i: number) => ({ '--deal-tilt': `${i % 2 ? 2 : -2}deg` })
const chips = (stack: string) => stack.split(', ')
const heading = 'display text-[1.6rem] text-ink sm:text-[1.85rem]'

// The project card crossing the middle of the screen is in focus; the others
// stay blurred until you scroll to them.
const menuOpen = ref(false)
const focused = ref(0)
const slots = ref<HTMLElement[]>([])
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) focused.value = Number((e.target as HTMLElement).dataset.i)
    },
    { rootMargin: '-45% 0px -45% 0px' }
  )
  slots.value.forEach((el) => io!.observe(el))
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <div class="min-h-screen bg-paper text-ink">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>

    <header class="sticky top-0 z-40 border-b border-rule bg-white">
      <div class="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5">
        <a href="#top" class="text-[15px] font-semibold text-ink" @click="menuOpen = false">Cedrick Unida</a>
        <nav aria-label="Sections" class="hidden md:block">
          <ul class="flex items-center gap-6 text-[14px] text-ink-2">
            <li v-for="n in nav" :key="n.id"><a :href="`#${n.id}`" class="hover:text-accent">{{ n.label }}</a></li>
          </ul>
        </nav>
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn !hidden !min-h-9 !px-3.5 !text-[14px] md:!inline-flex">Download CV</a>
        <button
          type="button"
          class="burger md:hidden"
          :class="{ 'is-open': menuOpen }"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        ><span></span><span></span><span></span></button>
      </div>
      <Transition name="menu">
        <nav v-if="menuOpen" id="mobile-menu" aria-label="Sections" class="border-t border-rule bg-white md:hidden">
          <ul class="mx-auto max-w-5xl px-5 py-3">
            <li v-for="n in nav" :key="n.id"><a :href="`#${n.id}`" class="block border-b border-rule py-3.5 text-[17px] font-medium text-ink last:border-0" @click="menuOpen = false">{{ n.label }}</a></li>
          </ul>
          <div class="mx-auto max-w-5xl px-5 pb-5"><a :href="profile.resume" :download="profile.resumeFileName" class="btn w-full" @click="menuOpen = false">Download CV</a></div>
        </nav>
      </Transition>
    </header>

    <main id="main">
      <!-- Who I am, in the first screen. -->
      <section id="top" class="mx-auto max-w-5xl px-5 pb-6 pt-10 sm:pt-14">
        <div class="flex flex-col gap-8 sm:flex-row sm:items-start">
          <img :src="portrait" alt="Portrait of John Cedrick Unida" width="640" height="800" fetchpriority="high" class="portrait-blend h-48 w-[9.6rem] shrink-0 object-cover object-top sm:h-60 sm:w-48" />
          <div>
            <h1 class="display text-[2.2rem] text-ink sm:text-[2.75rem]">John Cedrick Unida</h1>
            <p class="mt-1 text-[18px] font-medium text-accent">Junior AI and Full-Stack Engineer</p>
            <p class="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
              I build AI agents, full-stack web apps and the hardware they run on. My background is Computer Engineering at Cagayan State University, and I can devote my full time to the role.
            </p>
            <dl class="mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 text-[15px] sm:gap-x-8">
              <div><dt class="text-muted">Looking for</dt><dd class="font-medium text-ink">Junior AI, automation or full-stack role</dd></div>
              <div><dt class="text-muted">Education</dt><dd class="font-medium text-ink">B.S. Computer Engineering, Cagayan State University</dd></div>
              <div><dt class="text-muted">Available</dt><dd class="font-medium text-ink">Full time, starting now</dd></div>
              <div><dt class="text-muted">Based in</dt><dd class="font-medium text-ink">Cagayan, Philippines</dd></div>
            </dl>
            <div class="mt-7 flex flex-wrap gap-3">
              <a :href="profile.resume" :download="profile.resumeFileName" class="btn">Download CV</a>
              <a :href="mailto('Opportunity for John Cedrick Unida')" class="btn is-plain">Email me</a>
            </div>
            <p class="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-muted">
              <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link">GitHub<span class="sr-only">, opens in a new tab</span></a>
              <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="link">LinkedIn<span class="sr-only">, opens in a new tab</span></a>
              <a :href="mailto()" class="link">{{ profile.email }}</a>
            </p>
          </div>
        </div>

        <ul class="mt-10 grid gap-3 border-y border-rule py-5 text-[15px] text-ink-2 sm:grid-cols-3 sm:gap-6">
          <li><span class="font-semibold text-ink">Champion</span>, Robotics Line Follower, ITE Regional Summit 2026</li>
          <li><span class="font-semibold text-ink">Sole developer</span> of a live LMS during a 240-hour OJT</li>
          <li><span class="font-semibold text-ink">TESDA NC II</span> and Google Cloud generative AI courses</li>
        </ul>
      </section>

      <!-- Four projects, one picture and two lines each. -->
      <section id="projects" class="dark-band scroll-mt-14"><div :class="inner">
        <h2 v-reveal :class="heading">Selected projects</h2>
        <p v-reveal class="mt-2 text-[15px] text-ink-2">Swipe through each hand of pictures, and tap the front one to see it full size.</p>
        <div class="mt-10 space-y-14 sm:space-y-20">
          <div v-for="(p, i) in featured" :key="p.id" ref="slots" :data-i="i" class="focus-slot" :class="{ 'is-dim': focused !== i }">
            <article :id="p.id" v-reveal :style="tilt(i)" class="showcase scroll-mt-24">
              <span class="showcase-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <div class="relative px-5 pt-6 sm:px-8 sm:pt-8">
                <p class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12px] font-medium text-white/80">
                  <span class="h-1.5 w-1.5 rounded-full bg-[#7aa2ff]" aria-hidden="true"></span>{{ p.kind }}
                </p>
                <h3 class="mt-3 max-w-[18ch] text-[28px] font-semibold leading-[1.1] tracking-[-0.01em] text-white sm:text-[38px]">{{ p.title }}</h3>
                <p class="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-white/70">{{ p.what }}</p>
              </div>
              <div class="fan-edge relative mt-2 overflow-hidden px-1 sm:px-4">
                <FanGallery :items="[{ src: p.image.src, alt: p.image.alt }, ...p.proof]" />
              </div>
              <div class="relative grid gap-5 px-5 pb-6 pt-6 sm:px-8 sm:pb-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
                <div class="result-box">
                  <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7aa2ff]">Result</p>
                  <p class="mt-1.5 text-[16px] leading-relaxed text-white">{{ p.result }}</p>
                </div>
                <div>
                  <ul class="flex flex-wrap gap-2" aria-label="Built with">
                    <li v-for="t in chips(p.stack)" :key="t" class="rounded-md border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[12.5px] text-white/80">{{ t }}</li>
                  </ul>
                  <p class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px]">
                    <a v-if="p.live" :href="p.live" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-10 items-center rounded-full bg-white px-4 font-semibold text-[#0b0d12] transition hover:bg-[#dbe5ff]">Open live site ↗<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
                    <a v-for="l in p.links" :key="l.href" :href="l.href" target="_blank" rel="noopener noreferrer" class="font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{{ l.label }} ↗<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
                    <span v-if="p.note" class="text-white/50">{{ p.note }}</span>
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>

        <h3 v-reveal class="mt-20 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">More projects</h3>
        <ul class="mt-4 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(p, i) in withMedia" :key="p.id" v-reveal="(i % 3) * 90" :style="tilt(i)" class="deck-card flex flex-col p-3">
            <Thumb :item="projectMedia[p.id]!" fit="contain" ratio="aspect-[4/3] !bg-[#0f1115]" />
            <div class="px-1 pb-1"><p class="mt-3 font-medium text-ink">{{ p.title }}</p>
            <p class="text-[13px] text-muted">{{ p.kind }}</p>
            <p class="mt-1 text-[14.5px] leading-relaxed text-ink-2">{{ p.summary }}</p>
            <p class="mt-1 flex flex-wrap gap-x-4 text-[13.5px]">
              <a v-for="l in linksOf(p)" :key="l.href" :href="l.href" target="_blank" rel="noopener noreferrer" class="link text-accent">{{ l.label }}<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
            </p></div>
          </li>
        </ul>

        <details v-reveal class="deck-card group mt-10">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-medium text-ink [&::-webkit-details-marker]:hidden">
            See {{ textOnly.length }} more projects
            <span class="text-muted transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
          </summary>
          <ul class="border-t border-rule px-5">
            <li v-for="p in textOnly" :key="p.id" class="flex flex-col gap-1 border-b border-rule py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6">
              <div class="sm:w-56 sm:shrink-0">
                <p class="font-medium text-ink">{{ p.title }}</p>
                <p class="text-[13px] text-muted">{{ p.kind }}</p>
              </div>
              <div class="min-w-0 flex-1">
                <p class="text-[14.5px] leading-relaxed text-ink-2">{{ p.summary }}</p>
                <p class="mt-1 flex flex-wrap gap-x-4 text-[13.5px]">
                  <span class="text-muted">{{ p.tech.map((t) => t.name).join(', ') }}</span>
                  <a v-for="l in linksOf(p)" :key="l.href" :href="l.href" target="_blank" rel="noopener noreferrer" class="link text-accent">{{ l.label }}<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
                </p>
              </div>
            </li>
          </ul>
        </details>
      </div></section>

      <!-- Sites anyone can click into right now. -->
      <section id="live" class="scroll-mt-14 border-t border-rule bg-paper"><div :class="inner">
        <h2 v-reveal :class="heading">Live sites you can try</h2>
        <p class="mt-2 text-[15px] text-ink-2">Deployed and running. Each opens in a new tab.</p>
        <ul class="mt-8 grid gap-6 sm:grid-cols-2">
          <li v-for="(site, i) in liveSites" :key="site.href" v-reveal="(i % 2) * 90" :style="tilt(i)">
            <a :href="site.href" target="_blank" rel="noopener noreferrer" class="deck-card group block overflow-hidden transition-transform hover:-translate-y-1">
              <div class="flex items-center gap-2 border-b border-rule bg-paper-2 px-3 py-2 text-[12.5px] text-muted">
                <span class="flex gap-1" aria-hidden="true"><span class="h-2 w-2 rounded-full bg-[#d0d5dd]"></span><span class="h-2 w-2 rounded-full bg-[#d0d5dd]"></span><span class="h-2 w-2 rounded-full bg-[#d0d5dd]"></span></span>
                <span class="truncate">{{ site.host }}</span>
              </div>
              <img :src="site.image.src" :alt="site.image.alt" loading="lazy" decoding="async" class="aspect-[16/10] w-full object-cover object-top" />
              <div class="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <p class="font-medium text-ink">{{ site.title }}</p>
                  <p class="text-[13.5px] text-muted">{{ site.what }}</p>
                </div>
                <span class="shrink-0 text-[14px] font-medium text-accent group-hover:underline">Open ↗</span>
              </div>
              <span class="sr-only">, opens in a new tab</span>
            </a>
          </li>
        </ul>
      </div></section>

      <section id="experience" class="scroll-mt-14 border-t border-rule bg-paper-2"><div :class="inner">
        <h2 v-reveal :class="heading">Experience</h2>
        <ol class="mt-8 space-y-6">
          <li v-for="(j, i) in jobs" :key="j.role" v-reveal :style="tilt(i)" class="deck-card grid gap-2 p-5 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:p-7">
            <p class="text-[14px] text-muted">{{ j.when }}</p>
            <div>
              <h3 class="text-[18px] font-semibold text-ink">{{ j.role }}</h3>
              <p class="text-[15px] text-ink-2">{{ j.where }}</p>
              <ul class="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-2 marker:text-muted">
                <li v-for="pt in j.points" :key="pt">{{ pt }}</li>
              </ul>
              <a v-if="j.link" :href="j.link.href" target="_blank" rel="noopener noreferrer" class="link mt-3 inline-block text-[14px] font-medium text-accent">{{ j.link.label }}<span class="sr-only">, opens in a new tab</span></a>
            </div>
          </li>
        </ol>
      </div></section>

      <section id="awards" class="scroll-mt-14 border-t border-rule bg-paper"><div :class="inner">
        <h2 v-reveal :class="heading">Awards and certifications</h2>
        <div class="mt-8 grid gap-6 sm:grid-cols-2">
          <div v-reveal :style="tilt(0)" class="deck-card p-5 sm:p-6">
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Awards</h3>
            <ul class="mt-3 space-y-4">
              <li v-for="a in awards" :key="a.title">
                <p class="font-medium text-ink">{{ a.title }}</p>
                <p class="text-[14px] text-muted">{{ a.detail }}</p>
              </li>
            </ul>
            <div class="mt-5 grid grid-cols-3 gap-2">
              <Thumb v-for="m in awardProof" :key="m.src" :item="m" ratio="aspect-square" />
            </div>
          </div>
          <div v-reveal="90" :style="tilt(1)" class="deck-card p-5 sm:p-6">
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Certifications</h3>
            <ul class="mt-3 space-y-4">
              <li v-for="c in certificates" :key="c.title">
                <p class="font-medium text-ink">{{ c.title }}</p>
                <p class="text-[14px] text-muted">
                  {{ c.detail }}
                  <template v-if="c.file"> · <a :href="c.file" target="_blank" rel="noopener noreferrer" class="link">View PDF<span class="sr-only">: {{ c.title }} certificate, opens in a new tab</span></a></template>
                </p>
              </li>
            </ul>
          </div>
        </div>

        <h3 class="mt-12 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Hands-on servicing (TESDA NC II)</h3>
        <div v-reveal class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          <Thumb v-for="m in servicing" :key="m.src" :item="m" ratio="aspect-square" />
        </div>

        <h3 class="mt-12 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Skills</h3>
        <dl v-reveal class="deck-card mt-3 divide-y divide-rule px-5">
          <div v-for="s in skills" :key="s.title" class="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <dt class="font-medium text-ink">{{ s.title }}</dt>
            <dd class="text-[15px] text-ink-2">{{ s.items }}</dd>
          </div>
        </dl>
      </div></section>

      <section id="github" class="scroll-mt-14 border-t border-rule bg-paper-2"><div :class="inner">
        <h2 v-reveal :class="heading">GitHub activity</h2>
        <p class="mt-2 text-[15px] text-ink-2">What I've been pushing over the last year.</p>
        <div v-reveal class="mt-6"><GithubActivity /></div>
      </div></section>

      <section id="contact" class="scroll-mt-14 border-t border-rule bg-paper"><div :class="inner">
        <div v-reveal class="deck-card px-6 py-10 sm:px-10">
          <h2 v-reveal :class="heading">Let's talk</h2>
          <p class="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-2">I'm open to junior AI, automation and full-stack roles and can start right away. Email is the quickest way to reach me.</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a :href="mailto('Opportunity for John Cedrick Unida')" class="btn">Email me</a>
            <a :href="profile.resume" :download="profile.resumeFileName" class="btn is-plain">Download CV</a>
          </div>
          <dl class="mt-8 grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2">
            <div><dt class="text-muted">Email</dt><dd><a :href="mailto()" class="link text-ink">{{ profile.email }}</a></dd></div>
            <div><dt class="text-muted">Phone</dt><dd><a :href="profile.phoneHref" class="link text-ink">{{ profile.phone }}</a></dd></div>
            <div><dt class="text-muted">GitHub</dt><dd><a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-ink">{{ profile.githubLabel }}</a></dd></div>
            <div><dt class="text-muted">LinkedIn</dt><dd><a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="link break-all text-ink">{{ profile.linkedinLabel }}</a></dd></div>
          </dl>
        </div>
      </div></section>
    </main>

    <Lightbox />

    <footer class="border-t border-rule">
      <p class="mx-auto max-w-5xl px-5 py-6 text-[13px] text-muted">© {{ year }} {{ profile.name }}</p>
    </footer>
  </div>
</template>
