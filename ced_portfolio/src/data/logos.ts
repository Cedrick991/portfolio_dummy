// Every tech logo lives in src/assets/images. One glob here instead of one per component.
const files = import.meta.glob('../assets/images/*.{webp,png}', {
  eager: true,
  import: 'default'
}) as Record<string, string>

export interface Tech {
  name: string
  logo?: string
}

export const logo = (file: string): string | undefined =>
  files[`../assets/images/${file}.webp`] ?? files[`../assets/images/${file}.png`]

export const tech = (name: string, file?: string): Tech => ({
  name,
  logo: file ? logo(file) : undefined
})
