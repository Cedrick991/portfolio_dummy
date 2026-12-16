import { ref } from 'vue'

// One shared viewer for every photo and clip on the page. Tapping a picture
// opens it here at full size, uncropped, with the caption under it.
export type LightboxItem = { src: string; alt: string; video?: string; caption?: string }

const current = ref<LightboxItem | null>(null)
let opener: HTMLElement | null = null

export function useLightbox() {
  const open = (item: LightboxItem, e?: Event) => {
    opener = (e?.currentTarget as HTMLElement) ?? null
    current.value = item
  }
  const close = () => {
    current.value = null
    opener?.focus()
    opener = null
  }
  return { current, open, close }
}
