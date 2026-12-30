// Content for the short, recruiter-first page. Everything here is a shorter
// version of what the full portfolio (AppFull.vue) and my resume already say.
import office from '../assets/work/agency-office.webp'
import cedlms from '../assets/work/cedlms.webp'
import droneNight from '../assets/work/drone-night.webp'
import championStage from '../assets/work/lf-champion-stage.webp'
import machineLearningFile from '../assets/certificates/Machine_Learning_Using_Python.pdf?url'
import genAiLiteracyFile from '../assets/certificates/Generative_AI_Literacy.pdf?url'
import cyberSecurityFile from '../assets/certificates/Cyber_Security_Webinar.pdf?url'
import aiLab from '../assets/work/agency-ailab.webp'
import pcbStudio from '../assets/work/agency-pcb.webp'
import cedai from '../assets/work/cedlms-cedai.webp'
import thermal from '../assets/work/droneview-thermal.webp'
import connect from '../assets/work/droneview-connect.webp'
import lineCert from '../assets/work/line-follower-cert.webp'
import championPost from '../assets/work/lf-champion-post.webp'
import nanoRouting from '../assets/work/lf-nano-routing.webp'
import track from '../assets/work/lf-track.webp'
import dsp from '../assets/work/dsp.webp'
import bsq from '../assets/work/bsq-desktop-phone.webp'
import atina from '../assets/work/atina-envelope.webp'
import regconMedal from '../assets/work/regcon-medal.webp'
import plantModel from '../assets/work/plant-model.webp'
import distill from '../assets/work/distill-terminal.webp'
import pulsePcb from '../assets/work/pulse-pcb.webp'
import retailerHome from '../assets/work/retailer-home.webp'
import simmerScreens from '../assets/work/simmer-screens.webp'
import printer from '../assets/work/repair/printer.webp'
import desktop from '../assets/work/repair/desktop.webp'
import psu from '../assets/work/repair/psu.webp'
import headsetBoard from '../assets/work/repair/headset-board.webp'
import buck from '../assets/work/repair/buck.webp'
import labCabling from '../assets/work/repair/lab-cabling.webp'
import type { Media } from '../components/simple/Thumb.vue'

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
  live?: string
  proof: Media[]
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
    links: [],
    live: 'https://ced-lms.vercel.app',
    proof: [{ src: cedai, alt: 'CedAI, the study assistant inside CedLMS, on a phone', caption: 'CedAI, the study assistant students chat with inside CedLMS' }]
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
    proof: [
      { src: aiLab, alt: 'Ced Agency AI Lab screen with model cards, training settings and a loss curve', caption: 'AI Lab: fine-tune a small model and check it fits a 6 GB GPU.' },
      { src: pcbStudio, alt: 'Ced Agency PCB studio showing an ESP32 sensor board layout and design-rule checks', caption: 'PCB studio: an ESP32 sensor board laid out and checked in KiCad.' }
    ],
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
    links: [{ label: 'Flight-controller code', href: 'https://github.com/Cedrick991/esp_32_flight_old' }],
    proof: [
      { src: '/media/drone-motor-test.webp', video: '/media/drone-motor-test.mp4', alt: 'Clip of the drone motors and propellers spinning on the floor', caption: 'Motor test' },
      { src: thermal, alt: 'Drone View thermal view with a person detected badge', caption: 'Drone View flags a person in the thermal feed.' },
      { src: connect, alt: 'Drone View screen for joining the drone’s own Wi-Fi network', caption: 'Joining the drone’s own Wi-Fi, no internet needed.' },
      { src: '/media/drone-bench-test.webp', video: '/media/drone-bench-test.mp4', alt: 'Clip of a drone bench test with the FlySky transmitter, propellers off', caption: 'Bench test of my ESP32 flight controller, propellers off' }
    ]
  },
  {
    id: 'line-follower',
    title: 'Line-follower robots',
    kind: 'Competition robotics',
    what: 'Autonomous line-follower robots I designed, built and tuned, from a breadboard prototype to a custom PCB and a 3D-printed chassis.',
    result: 'Champion, Robotics Line Follower, ITE Regional Summit 2026, with Joseph Aspa and Jerome Pagaran.',
    stack: 'C++, Arduino, Teensy 4.0, PID control, PCB design',
    image: { src: championStage, alt: 'Our team on stage at the ITE Regional Summit 2026 with the champion trophy', w: 1200, h: 930 },
    links: [{ label: 'Code', href: 'https://github.com/Cedrick991/line_follower_code' }],
    proof: [
      { src: lineCert, alt: 'Certificate naming John Cedrick Unida champion of the autonomous line-follower competition', caption: 'Champion certificate, 22 July 2026' },
      { src: championPost, alt: 'ICpEP.SE CSU chapter post congratulating Joseph Aspa, Jerome Pagaran and John Cedrick Unida as Robotics Line Follower champions', caption: 'Our chapter’s champion post, with Joseph Aspa and Jerome Pagaran' },
      { src: nanoRouting, alt: 'KiCad routing of a line-follower board for an Arduino Nano', caption: 'My Nano board, routed in KiCad' },
      { src: track, alt: 'A black-line practice track on a tiled floor', caption: 'Practice track' }
    ]
  }
]

// Sites anyone can open right now.
export const liveSites: { title: string; what: string; href: string; host: string; image: Media }[] = [
  { title: 'CedLMS', what: 'Learning management system, built during OJT', href: 'https://ced-lms.vercel.app', host: 'ced-lms.vercel.app', image: { src: cedlms, alt: 'CedLMS sign-in page' } },
  { title: 'B.S.Q. Beautique Studio', what: 'Client site with a booking calendar', href: 'https://bsq-woad.vercel.app', host: 'bsq-woad.vercel.app', image: { src: bsq, alt: 'B.S.Q. Beautique Studio on desktop and phone' } },
  { title: 'DSP Study Lab', what: '175-question reviewer for my DSP class', href: 'https://dsp-study-lab.vercel.app', host: 'dsp-study-lab.vercel.app', image: { src: dsp, alt: 'DSP Study Lab home screen with lesson list and quiz builder' } },
  { title: 'Atina Gift', what: 'Interactive birthday site in React', href: 'https://happy-bday-teal-eight.vercel.app/', host: 'happy-bday-teal-eight.vercel.app', image: { src: atina, alt: 'Atina Gift opening screen: a red envelope with a ribbon' } }
]

// Pictures and clips for projects in the longer list, by project id.
export const projectMedia: Record<string, Media> = {
  'tomato-scanner': { src: '/media/tomato-scanner.webp', video: '/media/tomato-scanner.mp4', alt: 'Clip of the tomato scanner checking six tomatoes and showing the result on its LCD', caption: 'Tomato Pesticide Residue Scanner' },
  'paper-plastic': { src: '/media/bottle-classifier.webp', video: '/media/bottle-classifier.mp4', alt: 'Clip of the model labelling a plastic bottle live from a webcam', caption: 'Paper and Plastic Vision Model, live from a webcam' },
  bhms: { src: '/media/bhms-rooms.webp', video: '/media/bhms-rooms.mp4', alt: 'Clip of BHMS Rooms Management with the 3D house view', caption: 'BHMS rooms in 3D' },
  'survival-game': { src: '/media/godot-survival.webp', video: '/media/godot-survival.mp4', alt: 'Clip of the Godot survival game with hunger, stamina and thirst meters', caption: 'Survival game in Godot' },
  pulse: { src: pulsePcb, alt: 'Render of the Pulse v4 energy-monitor circuit board', caption: 'Pulse energy-monitor board' },
  'qwen-distill': { src: distill, alt: 'Terminal running the distillation script', caption: 'Code LLM distillation run' },
  'plant-watering': { src: plantModel, alt: '3D model of the planter with moisture sensors, pumps, tank and solar panels', caption: 'Automated plant watering model' },
  'retailer-manager': { src: retailerHome, alt: 'Retailer Manager home screen', caption: 'Retailer Manager' },
  simmer: { src: simmerScreens, alt: 'Simmer home screen and Add a recipe form', caption: 'Simmer' },
  bsq: { src: bsq, alt: 'B.S.Q. Beautique Studio on desktop and phone', caption: 'B.S.Q. Beautique Studio' },
  'dsp-study-lab': { src: dsp, alt: 'DSP Study Lab home screen', caption: 'DSP Study Lab' },
  'atina-gift': { src: atina, alt: 'Atina Gift opening screen', caption: 'Atina Gift' }
}

export const awardProof: Media[] = [
  { src: championStage, alt: 'Our team on stage at the ITE Regional Summit 2026 with the champion trophy', caption: 'Champions, ITE Regional Summit 2026' },
  { src: lineCert, alt: 'Champion certificate for the autonomous line-follower competition', caption: 'Champion certificate, 22 July 2026' },
  { src: regconMedal, alt: 'Medal from the ICpEP.SE Regional Convention 2025', caption: 'Medal, ICpEP.SE Regional Convention 2025' }
]

// The NC II in practice.
export const servicing: Media[] = [
  { src: printer, alt: 'An Epson L3210 printer taken apart on a workbench', caption: 'Epson L3210 printer' },
  { src: desktop, alt: 'An Acer desktop with its side panel off', caption: 'Acer desktop' },
  { src: psu, alt: 'Checking the wiring around a 24 V power supply with a multimeter', caption: 'Power supply wiring' },
  { src: headsetBoard, alt: 'Fine wires soldered onto a headset’s audio board', caption: 'Headset board solder work' },
  { src: buck, alt: 'A buck converter wired to 18650 cells with multimeter probes', caption: 'Buck converter test' },
  { src: labCabling, alt: 'Tidied and bundled cables behind two lab workstations', caption: 'Lab workstation cabling' }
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
