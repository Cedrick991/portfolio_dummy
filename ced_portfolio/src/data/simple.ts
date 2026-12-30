// Content for the short, recruiter-first page. Everything here is a shorter
// version of what the full portfolio (AppFull.vue) and my resume already say.
import office from '../assets/work/agency-office.webp'
import cedlms from '../assets/work/cedlms.webp'
import droneNight from '../assets/work/drone-night.webp'
import championStage from '../assets/work/lf-champion-stage.webp'
import machineLearningFile from '../assets/certificates/Machine_Learning_Using_Python.pdf?url'
import genAiLiteracyFile from '../assets/certificates/Generative_AI_Literacy.pdf?url'
import cyberSecurityFile from '../assets/certificates/Cyber_Security_Webinar.pdf?url'

export interface Link {
  label: string
  href: string
}

export interface Featured {
  id: string
  title: string
  kind: string
  what: string
  result: string
  stack: string
  image: { src: string; alt: string; w: number; h: number }
  links: Link[]
  note?: string
}

export const featured: Featured[] = [
  {
    id: 'cedlms',
    title: 'CedLMS',
    kind: 'On-the-job training · Sole developer',
    what: 'The learning management system for my university’s Computer Engineering Laboratory. I built it, deployed it and kept it running on my own.',
    result: 'Used by real students on a zero hosting budget. It grades handwritten exams by reading the scans with OCR and vision models.',
    stack: 'React, TypeScript, Express, MongoDB, OpenCV, Vercel, Render',
    image: { src: cedlms, alt: 'CedLMS sign-in page', w: 1389, h: 868 },
    links: [{ label: 'Live site', href: 'https://ced-lms.vercel.app' }]
  },
  {
    id: 'ced-agency',
    title: 'Ced Agency',
    kind: 'Personal project · Desktop app',
    what: 'A desktop app where a team of AI agents works like a small software company: a CEO agent plans the goal, and role agents write, test and review the code.',
    result: 'Runs on free local models through Ollama or vLLM, and every file passes a syntax check, QA and a senior review before it ships.',
    stack: 'Python, FastAPI, LangGraph, Docker, Ollama',
    image: { src: office, alt: 'Ced Agency office view with agents at their desks and a jobs panel', w: 1440, h: 862 },
    links: [],
    note: 'Private repository'
  },
  {
    id: 'sinagtala',
    title: 'Sinagtala rescue drone',
    kind: 'Commissioned build · Drone, firmware and Android app',
    what: 'A search-and-rescue drone for areas with no cell signal, flying on my own ESP32 flight firmware, plus Drone View, the Android app its team flies it with.',
    result: 'Streams camera and thermal video over the drone’s own Wi-Fi and flags a person in thermal view, so responders need no internet.',
    stack: 'ESP32, FreeRTOS, Raspberry Pi, Flask, React Native',
    image: { src: droneNight, alt: 'Sinagtala rescue drone at night with blue and red lights', w: 1600, h: 720 },
    links: [{ label: 'Flight-controller code', href: 'https://github.com/Cedrick991/esp_32_flight_old' }]
  },
  {
    id: 'line-follower',
    title: 'Line-follower robots',
    kind: 'Competition robotics',
    what: 'Autonomous line-follower robots I designed, built and tuned, from a breadboard prototype to a custom PCB and a 3D-printed chassis.',
    result: 'Champion, Robotics Line Follower, ITE Regional Summit 2026, with Joseph Aspa and Jerome Pagaran.',
    stack: 'C++, Arduino, Teensy 4.0, PID control, PCB design',
    image: { src: championStage, alt: 'Our team on stage at the ITE Regional Summit 2026 with the champion trophy', w: 1200, h: 930 },
    links: [{ label: 'Code', href: 'https://github.com/Cedrick991/line_follower_code' }]
  }
]

export interface Job {
  role: string
  where: string
  when: string
  points: string[]
  link?: Link
}

export const jobs: Job[] = [
  {
    role: 'Solo Developer, On-the-Job Training',
    where: 'Computer Engineering Laboratory, Cagayan State University',
    when: 'May to June 2026 · 240 hours',
    points: [
      'Built, deployed and supported CedLMS for real users, on Vercel and Render with GitHub Actions.',
      'Automated account, API key and database setup, so onboarding needed no manual work.',
      'Ran security testing, added an admin dashboard with IP blocking, and cut AI token use so more users fit on the free tier.'
    ],
    link: { label: 'Open CedLMS', href: 'https://ced-lms.vercel.app' }
  },
  {
    role: 'Freelance Web Developer',
    where: 'Self-employed',
    when: 'Ongoing',
    points: [
      'Paid client sites delivered from the brief to a live deployment, including a nail and makeup studio site with a booking calendar.',
      'Commissioned IoT builds and computer repair work.'
    ]
  }
]

export interface Entry {
  title: string
  detail: string
  file?: string
}

export const awards: Entry[] = [
  { title: 'Champion, Robotics Line Follower', detail: 'ITE Regional Summit 2026, Saint Paul University Philippines · 22 July 2026' },
  { title: '1st Place, Line Follower', detail: 'ICpEP.SE Regional Convention 2025, Saint Paul University Philippines' },
  { title: '2nd Place, Logic and Circuit Design', detail: 'Regional Convention' },
  { title: 'Silver Medal, Breadboarding', detail: 'Regional Breadboarding Competition' }
]

export const certificates: Entry[] = [
  { title: 'National Certificate II, Computer Systems Servicing', detail: 'TESDA · Nov 2026, valid to Nov 2031' },
  { title: 'Introduction to Large Language Models', detail: 'Google Cloud · Dec 2026' },
  { title: 'Introduction to Generative AI', detail: 'Google Cloud · Dec 2026' },
  { title: 'Machine Learning Using Python', detail: 'Simplilearn SkillUP · Oct 2026', file: machineLearningFile },
  { title: 'Generative AI Literacy', detail: 'Simplilearn SkillUP · Oct 2026', file: genAiLiteracyFile },
  { title: 'Cyber Security Webinar', detail: 'CSU Carig · Apr 2026', file: cyberSecurityFile }
]

export const skills: { title: string; items: string }[] = [
  { title: 'AI', items: 'LangGraph, Ollama, RAG, LoRA fine-tuning, OpenCV and OCR, Claude, Gemini and Groq APIs' },
  { title: 'Languages', items: 'Python, TypeScript, JavaScript, C and C++, Rust, Java, SQL' },
  { title: 'Web', items: 'React, Vue, Node.js, Express, FastAPI, Django, Tailwind CSS' },
  { title: 'Data and deploy', items: 'MongoDB, PostgreSQL, MySQL, Redis, Docker, Linux, Vercel, Render, GitHub Actions' },
  { title: 'Hardware and mobile', items: 'ESP32, Arduino, Raspberry Pi, FreeRTOS, PCB design, React Native, Expo' }
]
