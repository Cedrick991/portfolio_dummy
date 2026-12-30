<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { practiceRepos, projects } from '../../data/projects'
import { profile } from '../../data/profile'

// Pulls my newest public GitHub repos in the visitor's browser, so a new
// project shows up here without anyone editing the site. If a repo has a
// Website set on GitHub, or Vercel has deployed it to production, it gets a
// live link too. Results are cached for an hour to stay inside GitHub's
// limit of 60 unauthenticated requests per hour per visitor.

// compact: a smaller heading, for when this sits under another section title.
defineProps<{ compact?: boolean }>()

const USER = 'Cedrick991'
const MAX = 6
const CACHE_KEY = 'latest-repos-v1'
const CACHE_MS = 60 * 60 * 1000

interface Repo {
  name: string
  url: string
  description: string | null
  language: string | null
  pushedAt: string
  live: string | null
}

interface ApiRepo {
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  pushed_at: string
  homepage: string | null
  fork: boolean
  archived: boolean
  size: number
}

// Repos the site already describes by hand, plus the site itself.
const known = new Set(
  [
    'portfolio_dummy',
    ...practiceRepos.map((r) => r.repo),
    ...projects.flatMap((p) => [p.repo?.href, p.demo?.href]).filter((h): h is string => !!h && h.includes('github.com/')).map((h) => h.split('/').pop() ?? '')
  ].map((n) => n.toLowerCase())
)

const repos = ref<Repo[]>([])
const state = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const root = ref<HTMLElement | null>(null)
let io: IntersectionObserver | null = null

const safeUrl = (u: string | null | undefined): string | null => {
  if (!u) return null
  try {
    const url = new URL(u.startsWith('http') ? u : `https://${u}`)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}

const gh = async <T,>(path: string): Promise<T> => {
  const res = await fetch(`https://api.github.com/${path}`, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(String(res.status))
  return res.json() as Promise<T>
}

// Vercel reports each production deploy to GitHub; its status holds the live URL.
const productionUrl = async (fullName: string): Promise<string | null> => {
  try {
    const deps = await gh<{ id: number }[]>(`repos/${fullName}/deployments?environment=Production&per_page=1`)
    if (!deps[0]) return null
    const statuses = await gh<{ state: string; environment_url?: string }[]>(`repos/${fullName}/deployments/${deps[0].id}/statuses?per_page=1`)
    const s = statuses[0]
    return s && s.state === 'success' ? safeUrl(s.environment_url) : null
  } catch {
    return null
  }
}

const load = async () => {
  if (state.value !== 'idle') return
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null') as { at: number; repos: Repo[] } | null
    if (cached && Date.now() - cached.at < CACHE_MS) {
      repos.value = cached.repos
      state.value = 'ready'
      return
    }
  } catch {
    /* ignore a broken cache */
  }

  state.value = 'loading'
  try {
    const all = await gh<ApiRepo[]>(`users/${USER}/repos?type=owner&sort=pushed&per_page=40`)
    const fresh = all.filter((r) => !r.fork && !r.archived && r.size > 0 && !known.has(r.name.toLowerCase())).slice(0, MAX)
    repos.value = await Promise.all(
      fresh.map(async (r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        pushedAt: r.pushed_at,
        live: safeUrl(r.homepage) ?? (await productionUrl(r.full_name))
      }))
    )
    state.value = 'ready'
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: repos.value }))
    } catch {
      /* storage can be full or blocked */
    }
  } catch {
    state.value = 'error'
  }
}

const title = (name: string) => {
  const words = name.replace(/[-_]+/g, ' ').trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}
const date = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

onMounted(() => {
  if (!root.value || !('IntersectionObserver' in window)) return void load()
  io = new IntersectionObserver(([e]) => {
    if (e?.isIntersecting) {
      io?.disconnect()
      load()
    }
  }, { rootMargin: '400px 0px' })
  io.observe(root.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section ref="root" aria-labelledby="latest-title">
    <div class="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4">
      <h3 id="latest-title" class="display text-ink" :class="compact ? 'text-[19px]' : 'text-2xl md:text-3xl'">Latest on GitHub</h3>
      <p class="text-[14px] text-muted">Updates on its own whenever I push a new public repo.</p>
    </div>

    <p v-if="state === 'loading' || state === 'idle'" class="py-6 text-[15px] text-muted">Checking GitHub for new work…</p>

    <p v-else-if="state === 'error'" class="py-6 text-[15px] text-ink-2">
      GitHub didn't answer just now.
      <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-ink">See my repos on GitHub</a>.
    </p>

    <p v-else-if="repos.length === 0" class="py-6 text-[15px] text-ink-2">
      Nothing newer than the projects above.
      <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="link text-ink">See everything on GitHub</a>.
    </p>

    <ul v-else class="grid sm:grid-cols-2 sm:gap-x-10">
      <li v-for="r in repos" :key="r.name" class="flex flex-col gap-1 border-b border-rule py-5">
        <div class="flex items-baseline justify-between gap-4">
          <a :href="r.url" target="_blank" rel="noopener noreferrer" class="link text-[17px] text-ink">{{ title(r.name) }}<span class="sr-only">, on GitHub, opens in a new tab</span></a>
          <span class="shrink-0 text-[13px] text-muted">{{ date(r.pushedAt) }}</span>
        </div>
        <p class="text-[15px] leading-relaxed text-ink-2">{{ r.description || (r.language ? `${r.language} project.` : 'No description yet.') }}</p>
        <p class="flex gap-4 text-[14px] text-muted">
          <span v-if="r.language && r.description">{{ r.language }}</span>
          <a v-if="r.live" :href="r.live" target="_blank" rel="noopener noreferrer" class="link text-copper">Live site<span class="sr-only">: {{ title(r.name) }}, opens in a new tab</span></a>
        </p>
      </li>
    </ul>
  </section>
</template>
