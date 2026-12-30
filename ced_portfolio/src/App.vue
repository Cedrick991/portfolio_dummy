<script setup lang="ts">
// A short, plain page for recruiters: who I am, what I want, four projects,
// experience, awards, GitHub activity and how to reach me. Every other project
// sits in a fold-out list. The full portfolio is kept in AppFull.vue.
import portrait from './assets/portrait.webp'
import Lightbox from './components/media/Lightbox.vue'
import GithubActivity from './components/simple/GithubActivity.vue'
import Thumb from './components/simple/Thumb.vue'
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

const section = 'mx-auto max-w-4xl scroll-mt-20 px-5 py-12 sm:py-14'
const heading = 'display text-[1.6rem] text-ink sm:text-[1.85rem]'
</script>

<template>
  <div class="min-h-screen bg-paper text-ink">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>

    <header class="sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur-sm">
      <div class="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-5">
        <a href="#top" class="text-[15px] font-semibold text-ink">Cedrick Unida</a>
        <nav aria-label="Sections" class="hidden md:block">
          <ul class="flex items-center gap-6 text-[14px] text-ink-2">
            <li v-for="n in nav" :key="n.id"><a :href="`#${n.id}`" class="hover:text-accent">{{ n.label }}</a></li>
          </ul>
        </nav>
        <a :href="profile.resume" :download="profile.resumeFileName" class="btn !min-h-9 !px-3.5 !text-[14px]">Download CV</a>
      </div>
    </header>

    <main id="main">
      <!-- Who I am, in the first screen. -->
      <section id="top" class="mx-auto max-w-4xl px-5 pb-6 pt-10 sm:pt-14">
        <div class="flex flex-col gap-8 sm:flex-row sm:items-start">
          <img :src="portrait" alt="Portrait of John Cedrick Unida" width="640" height="800" fetchpriority="high" class="h-28 w-28 shrink-0 rounded-full bg-paper-2 object-cover object-[50%_22%] ring-1 ring-rule sm:h-36 sm:w-36" />
          <div>
            <h1 class="display text-[2.2rem] text-ink sm:text-[2.75rem]">John Cedrick Unida</h1>
            <p class="mt-1 text-[18px] font-medium text-accent">Junior AI and Full-Stack Engineer</p>
            <p class="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
              I build AI agents, full-stack web apps and the hardware they run on. I'm finishing a B.S. in Computer Engineering at Cagayan State University and graduate in April 2027.
            </p>
            <dl class="mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 text-[15px] sm:gap-x-8">
              <div><dt class="text-muted">Looking for</dt><dd class="font-medium text-ink">Junior AI, automation or full-stack role</dd></div>
              <div><dt class="text-muted">Graduating</dt><dd class="font-medium text-ink">April 2027, B.S. Computer Engineering</dd></div>
              <div><dt class="text-muted">Available</dt><dd class="font-medium text-ink">Immediately</dd></div>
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
      <section id="projects" :class="section">
        <h2 :class="heading">Selected projects</h2>
        <div class="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
          <article v-for="p in featured" :id="p.id" :key="p.id" class="scroll-mt-20">
            <button type="button" class="zoom-btn overflow-hidden rounded-lg border border-rule bg-paper-2" :aria-label="`View larger: ${p.image.alt}`" @click="open({ src: p.image.src, alt: p.image.alt }, $event)">
              <img :src="p.image.src" :alt="p.image.alt" :width="p.image.w" :height="p.image.h" loading="lazy" decoding="async" class="aspect-[16/10] object-cover" />
            </button>
            <p class="mt-4 text-[13px] text-muted">{{ p.kind }}</p>
            <h3 class="mt-0.5 text-[19px] font-semibold text-ink">{{ p.title }}</h3>
            <p class="mt-2 text-[15px] leading-relaxed text-ink-2">{{ p.what }}</p>
            <p class="mt-2 text-[15px] leading-relaxed text-ink"><span class="font-semibold">Result:</span> {{ p.result }}</p>
            <p class="mt-2 text-[13.5px] text-muted">{{ p.stack }}</p>
            <div v-if="p.proof.length" class="mt-3 grid grid-cols-4 gap-2">
              <Thumb v-for="m in p.proof" :key="m.src" :item="m" ratio="aspect-square" />
            </div>
            <p class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px]">
              <a v-if="p.live" :href="p.live" target="_blank" rel="noopener noreferrer" class="btn !min-h-9 !px-3.5 !text-[14px]">Open live site ↗<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
              <a v-for="l in p.links" :key="l.href" :href="l.href" target="_blank" rel="noopener noreferrer" class="link font-medium text-accent">{{ l.label }}<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
              <span v-if="p.note" class="text-muted">{{ p.note }}</span>
            </p>
          </article>
        </div>

        <h3 class="mt-14 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">More projects</h3>
        <ul class="mt-4 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="p in withMedia" :key="p.id">
            <Thumb :item="projectMedia[p.id]!" />
            <p class="mt-3 font-medium text-ink">{{ p.title }}</p>
            <p class="text-[13px] text-muted">{{ p.kind }}</p>
            <p class="mt-1 text-[14.5px] leading-relaxed text-ink-2">{{ p.summary }}</p>
            <p class="mt-1 flex flex-wrap gap-x-4 text-[13.5px]">
              <a v-for="l in linksOf(p)" :key="l.href" :href="l.href" target="_blank" rel="noopener noreferrer" class="link text-accent">{{ l.label }}<span class="sr-only">: {{ p.title }}, opens in a new tab</span></a>
            </p>
          </li>
        </ul>

        <details class="group mt-10 rounded-xl border border-rule">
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
      </section>

      <!-- Sites anyone can click into right now. -->
      <section id="live" :class="section">
        <h2 :class="heading">Live sites you can try</h2>
        <p class="mt-2 text-[15px] text-ink-2">Deployed and running. Each opens in a new tab.</p>
        <ul class="mt-8 grid gap-6 sm:grid-cols-2">
          <li v-for="site in liveSites" :key="site.href">
            <a :href="site.href" target="_blank" rel="noopener noreferrer" class="group block overflow-hidden rounded-xl border border-rule transition-shadow hover:shadow-md">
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
      </section>

      <section id="experience" :class="section">
        <h2 :class="heading">Experience</h2>
        <ol class="mt-8 space-y-10">
          <li v-for="j in jobs" :key="j.role" class="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8">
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
      </section>

      <section id="awards" :class="section">
        <h2 :class="heading">Awards and certifications</h2>
        <div class="mt-8 grid gap-10 sm:grid-cols-2">
          <div>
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
          <div>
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
        <div class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          <Thumb v-for="m in servicing" :key="m.src" :item="m" ratio="aspect-square" />
        </div>

        <h3 class="mt-12 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Skills</h3>
        <dl class="mt-3 divide-y divide-rule border-y border-rule">
          <div v-for="s in skills" :key="s.title" class="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <dt class="font-medium text-ink">{{ s.title }}</dt>
            <dd class="text-[15px] text-ink-2">{{ s.items }}</dd>
          </div>
        </dl>
      </section>

      <section id="github" :class="section">
        <h2 :class="heading">GitHub activity</h2>
        <p class="mt-2 text-[15px] text-ink-2">What I've been pushing over the last year.</p>
        <div class="mt-6"><GithubActivity /></div>
      </section>

      <section id="contact" :class="section">
        <div class="rounded-2xl bg-paper-2 px-6 py-10 sm:px-10">
          <h2 :class="heading">Let's talk</h2>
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
      </section>
    </main>

    <Lightbox />

    <footer class="border-t border-rule">
      <p class="mx-auto max-w-4xl px-5 py-6 text-[13px] text-muted">© {{ year }} {{ profile.name }}</p>
    </footer>
  </div>
</template>
