import { ref } from 'vue'
import type { Category } from '../data/projects'
import type { CapabilityId } from '../data/capabilities'

// One filter shared by the capability cards, the hero labels and the project list,
// so a click anywhere lands on the same filtered list.
export type ProjectFilter =
  | { kind: 'all' }
  | { kind: 'category'; value: Category }
  | { kind: 'capability'; value: CapabilityId }

export const projectFilter = ref<ProjectFilter>({ kind: 'all' })

export function showCapability(id: CapabilityId) {
  projectFilter.value = { kind: 'capability', value: id }
  scrollToId('projects-list')
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
