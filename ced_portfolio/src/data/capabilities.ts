import { tech, type Tech } from './logos'
import { projects, type Project } from './projects'

export type CapabilityId = 'ai' | 'embedded' | 'robotics' | 'fullstack'

export interface Capability {
  id: CapabilityId
  index: string
  title: string
  short: string
  pitch: string
  proof: string[]
  projectIds: string[]
  stack: Tech[]
}

export const capabilities: Capability[] = [
  {
    id: 'ai',
    index: '01',
    title: 'AI agents & automation',
    short: 'AI agents',
    pitch: 'Agents that plan, delegate and check their own work, and models that run on the hardware you already have.',
    proof: [
      'Ced Agency routes a job across 12 agent roles with QA and senior review gates.',
      'CedLMS grades handwritten exams with OpenCV, OCR and vision models.',
      'Fine-tuned Qwen2.5-Coder with LoRA on 638 sandbox-verified examples.'
    ],
    projectIds: ['ced-agency', 'cedlms', 'qwen-distill', 'ced-ai', 'smart-trash', 'paper-plastic'],
    stack: [
      tech('Python', 'python'),
      tech('FastAPI', 'fastapi'),
      tech('Ollama', 'ollama'),
      tech('Claude', 'claude'),
      tech('OpenCV', 'opencv'),
      tech('Docker', 'docker')
    ]
  },
  {
    id: 'embedded',
    index: '02',
    title: 'Embedded & IoT',
    short: 'Embedded',
    pitch: 'Firmware, sensors and the circuit underneath, debugged on the bench and not only in the code.',
    proof: [
      'Commissioned pesticide residue scanner: ESP32, AS7341 spectral sensor, two servos.',
      'FreeRTOS firmware that splits flight control and Wi-Fi across the ESP32’s two cores.',
      'Rustotics lets microcontrollers be programmed in Rust instead of Arduino C++.'
    ],
    projectIds: ['tomato-scanner', 'esp32-fc', 'smart-trash', 'rustotics', 'pulse', 'plant-watering'],
    stack: [
      tech('ESP32', 'esp32'),
      tech('C++', 'cpp_logo'),
      tech('FreeRTOS', 'freertos'),
      tech('Rust', 'rust'),
      tech('Raspberry Pi', 'raspberry_pi'),
      tech('PlatformIO', 'platform_io')
    ]
  },
  {
    id: 'robotics',
    index: '03',
    title: 'Robotics & drones',
    short: 'Robotics',
    pitch: 'Control loops that have to work on a real track or in the air, tuned until they win.',
    proof: [
      'Champion, Autonomous Line-Follower, IT Convention Robotics Competition 2026.',
      'PID steering with a Kalman filter on a custom PCB and 3D-printed chassis.',
      'Sinagtala rescue drone, built on commission, with its own Android ground app.'
    ],
    projectIds: ['line-follower', 'sinagtala', 'esp32-fc', 'drone-view'],
    stack: [
      tech('Arduino', 'arduino_ide'),
      tech('C++', 'cpp_logo'),
      tech('ESP32', 'esp32'),
      tech('Raspberry Pi', 'raspberry_pi'),
      tech('React Native', 'react_native')
    ]
  },
  {
    id: 'fullstack',
    index: '04',
    title: 'Full-stack web & mobile',
    short: 'Full-stack',
    pitch: 'Products that real people log into, deployed and kept running on a student budget.',
    proof: [
      'CedLMS: built, deployed and supported alone during a 240-hour OJT.',
      'Deploys on Vercel and Render with GitHub Actions; security tested, admin dashboard with IP blocking.',
      'Android apps in React Native and Expo, from offline drone maps to hands-free recipes.'
    ],
    projectIds: ['cedlms', 'vet-clinic', 'ceddrive', 'retailer-manager', 'dsp-study-lab', 'simmer', 'drone-view', 'pulse'],
    stack: [
      tech('React', 'react_logo'),
      tech('TypeScript', 'typescript'),
      tech('Vue', 'vue'),
      tech('Node.js', 'node_js'),
      tech('MongoDB', 'mongodb'),
      tech('Laravel', 'laravel')
    ]
  }
]

export const capabilityById = (id: CapabilityId) => capabilities.find((c) => c.id === id)!

export const projectsFor = (id: CapabilityId): Project[] => {
  const ids = new Set(capabilityById(id).projectIds)
  return projects.filter((p) => ids.has(p.id))
}
