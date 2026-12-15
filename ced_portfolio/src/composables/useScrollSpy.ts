import { onBeforeUnmount, onMounted, ref } from 'vue'

// Tracks which page section is in the middle band of the viewport,
// so the navigation can mark it as current.
export function useScrollSpy(ids: readonly string[]) {
  const active = ref(ids[0] ?? '')
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.value = entry.target.id
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { active }
}

// Fraction of the page scrolled, 0 to 1, for the thin progress line.
export function useScrollProgress() {
  const progress = ref(0)
  let frame = 0
  const update = () => {
    frame = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
  }
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (frame) cancelAnimationFrame(frame)
  })
  return { progress }
}
