import { tech, type Tech } from './logos'

// How I learned, in order. The text is from my own story; each stage lists
// only what that stage says I picked up.
export interface Stage {
  short: string
  period: string
  title: string
  description: string
  learned: Tech[]
}

export const stages: Stage[] = [
  {
    short: 'Childhood',
    period: 'Childhood',
    title: 'Self-taught, before any formal class',
    description: 'Picked up Python, JavaScript, and C++ on my own, and took apart electronics just to understand how they worked, then put them back together.',
    learned: [tech('Python', 'python'), tech('JavaScript', 'javascript'), tech('C++', 'cpp_logo'), tech('Electronics')]
  },
  {
    short: 'Year 1',
    period: 'Year 1',
    title: 'First language: C',
    description: 'Learned programming fundamentals through C: control flow, functions, and how code actually runs underneath.',
    learned: [tech('C', 'c')]
  },
  {
    short: 'Year 1–2',
    period: 'Year 1 – 2',
    title: 'Data structures and algorithms in C++',
    description: 'Moved into C++ for data structures, algorithms, and how to structure code that scales past a single file.',
    learned: [tech('Data structures'), tech('Algorithms')]
  },
  {
    short: 'Year 2',
    period: 'Year 2',
    title: 'Object-oriented programming in Java',
    description: 'Learned OOP properly through Java: classes, inheritance, and designing around objects instead of just procedures.',
    learned: [tech('Java', 'java'), tech('JavaFX', 'javaFX'), tech('OOP')]
  },
  {
    short: 'Electives',
    period: 'Electives',
    title: 'Python for data analysis, Vue and Django for full-stack work',
    description: 'Elective coursework added Python for data analysis, then Vue on the frontend paired with Django on the backend.',
    learned: [tech('Data analysis'), tech('Vue', 'vue'), tech('Django', 'django')]
  },
  {
    short: 'Design',
    period: 'Software Design',
    title: 'Vet Clinic, solo full-stack and DevOps',
    description: 'Built a veterinary appointment and records platform alone, end to end: frontend, backend, database, and deployment.',
    learned: [tech('PHP', 'php'), tech('Laravel', 'laravel'), tech('MySQL', 'Mysql'), tech('Deployment')]
  },
  {
    short: 'OJT',
    period: 'On-the-Job Training · 240 hours',
    title: 'CedLMS, first production system',
    description: 'Built a learning management system during OJT with no hosting budget: first time with React, TypeScript, Express, and MongoDB, and first time handling real infrastructure, security testing, and AI integration end to end.',
    learned: [
      tech('React', 'react_logo'),
      tech('TypeScript', 'typescript'),
      tech('Express', 'expressjs'),
      tech('MongoDB', 'mongodb'),
      tech('Vercel', 'vercel'),
      tech('Render', 'render'),
      tech('GitHub Actions', 'github'),
      tech('Security testing'),
      tech('OpenCV', 'opencv'),
      tech('AI integration')
    ]
  },
  {
    short: 'Creative',
    period: 'Creative Tech',
    title: 'Games, 3D, and spatial animation',
    description: 'Expanded beyond traditional UIs into game development and interactive 3D, building demos in styles from retro pixel art to maximalism.',
    learned: [tech('Godot', 'godot'), tech('Three.js')]
  },
  {
    short: 'Now',
    period: 'Now',
    title: 'Software, hardware, and AI',
    description: 'Working across full-stack web, embedded hardware, and mobile, and using AI to move faster without skipping the fundamentals.',
    learned: [
      tech('Rust', 'rust'),
      tech('Tauri', 'tauri'),
      tech('ESP32', 'esp32'),
      tech('FreeRTOS', 'freertos'),
      tech('Arduino', 'arduino_ide'),
      tech('React Native', 'react_native'),
      tech('LangGraph'),
      tech('Ollama', 'ollama'),
      tech('Docker', 'docker'),
      tech('LoRA fine-tuning')
    ]
  }
]
