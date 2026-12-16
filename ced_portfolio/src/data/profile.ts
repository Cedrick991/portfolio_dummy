// Single source for contact details and links used across the site.
export const profile = {
  name: 'John Cedrick F. Unida',
  shortName: 'Cedrick Unida',
  role: 'Software Engineer, AI & Automation',
  tagline: 'Computer Engineering student building AI agents, full-stack apps and robots.',
  availability: 'Open to junior AI, automation and full-stack roles. Available immediately.',
  email: 'unidacedrick80@gmail.com',
  phone: '+63 928 607 7247',
  phoneHref: 'tel:+639286077247',
  location: 'Alcala / Tuguegarao, Cagayan, Philippines',
  github: 'https://github.com/Cedrick991',
  githubLabel: 'github.com/Cedrick991',
  linkedin: 'https://www.linkedin.com/in/john-cedrick-unida-72b6a6397/',
  linkedinLabel: 'linkedin.com/in/john-cedrick-unida-72b6a6397',
  // Served from /public so the link never changes between builds.
  resume: '/Unida_John_Cedrick_Resume.pdf',
  resumeFileName: 'Unida_John_Cedrick_Resume.pdf'
} as const

export const mailto = (subject?: string) =>
  subject
    ? `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${profile.email}`

export const sections = [
  { id: 'story', label: 'Story' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'awards', label: 'Awards' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' }
] as const

export type SectionId = (typeof sections)[number]['id']
