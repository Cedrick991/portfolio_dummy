import { tech, type Tech } from './logos'

export type Category = 'AI' | 'Web' | 'Embedded' | 'Mobile' | 'Desktop'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  kind: string
  status?: string
  summary: string
  highlights: string[]
  categories: Category[]
  tech: Tech[]
  demo?: ProjectLink
  repo?: ProjectLink
  featured?: boolean
}

const gh = (repo: string, label = 'Code'): ProjectLink => ({
  label,
  href: `https://github.com/Cedrick991/${repo}`
})

const T = {
  rust: tech('Rust', 'rust'),
  python: tech('Python', 'python'),
  qwen: tech('Qwen', 'qwen'),
  claude: tech('Claude', 'claude'),
  react: tech('React', 'react_logo'),
  reactNative: tech('React Native', 'react_native'),
  expo: tech('Expo', 'expo'),
  ts: tech('TypeScript', 'typescript'),
  js: tech('JavaScript', 'javascript'),
  node: tech('Node.js', 'node_js'),
  express: tech('Express', 'expressjs'),
  mongo: tech('MongoDB', 'mongodb'),
  socketio: tech('Socket.IO', 'socketio'),
  django: tech('Django', 'django'),
  opencv: tech('OpenCV', 'opencv'),
  ocr: tech('OCR', 'ocr'),
  groq: tech('Groq'),
  vercel: tech('Vercel', 'vercel'),
  render: tech('Render', 'render'),
  ghActions: tech('GitHub Actions', 'github'),
  lora: tech('LoRA'),
  unsloth: tech('Unsloth'),
  esp32: tech('ESP32', 'esp32'),
  cpp: tech('C++', 'cpp_logo'),
  arduino: tech('Arduino', 'arduino_ide'),
  freertos: tech('FreeRTOS', 'freertos'),
  pi: tech('Raspberry Pi', 'raspberry_pi'),
  fastapi: tech('FastAPI', 'fastapi'),
  flask: tech('Flask', 'flask'),
  tflite: tech('TensorFlow Lite'),
  mobilenet: tech('MobileNetV2'),
  onnx: tech('ONNX Runtime'),
  tauri: tech('Tauri', 'tauri'),
  llama: tech('llama.cpp'),
  vite: tech('Vite', 'vite'),
  html: tech('HTML5', 'html-5'),
  css: tech('CSS3', 'css'),
  vue: tech('Vue', 'vue'),
  php: tech('PHP', 'php'),
  laravel: tech('Laravel', 'laravel'),
  mysql: tech('MySQL', 'Mysql'),
  prisma: tech('Prisma', 'prisma'),
  redis: tech('Redis', 'redis'),
  platformio: tech('PlatformIO', 'platform_io')
}

export const projects: Project[] = [
  {
    id: 'ced-agency',
    title: 'Ced Agency',
    kind: 'Multi-agent AI company',
    status: 'Agency Harness',
    summary:
      'A Windows desktop app that runs a team of AI agents like a small company. I brief a CEO agent, it plans the goal into tasks, and role agents write the code while a pixel-art office shows them working.',
    highlights: [
      'I chat with the CEO agent in plain words. It starts, resumes or revises a job, and warns me when the same goal is already running or done.',
      'A LangGraph planner turns the goal into a task board, and keyword routing hands each task to one of 12 roles (CTO, DevOps, QA, security, ML and more) without spending a model call.',
      'Local mode runs the whole company on free local models through Ollama or vLLM at zero token cost. It can also use Anthropic, OpenAI, Gemini, Groq or OpenRouter, with a monthly spend cap.',
      'AI-assisted mode: I lay out the structure first in Markdown files the agents read as their basis, so I can still read and understand the code even when AI writes it.',
      'Every file passes a syntax gate, then QA and senior-dev review. Three rejections, or any step that needs my approval, wait in a Concerns inbox until I decide.',
      'A jobs workspace with a file tree, code viewer and live preview, plus a Try it runner that detects and runs Node, Python, Rust, Go, Java and .NET projects.',
      'A Company Brain view of each job\'s code graph, files and git log, and per-role memory that recalls past lessons and reflects after every task.',
      'A Team page to hire agents and set their seniority, which controls their tools, with a per-agent provider, skills and a research mode of Auto, Manual or Off.',
      'MCP Code Mode gives the model two small meta-tools instead of every tool schema, with per-job cost and tool-call caps to keep token use down.',
      'Connects to GitHub by device login, gives each project its own private repo, and agents push branches and open pull requests, never the main branch.',
      'Runs code in a Docker sandbox, keeps API keys in an AES-256-GCM vault, scans for secrets before commits, and resumes interrupted jobs on start.'
    ],
    categories: ['AI', 'Desktop'],
    tech: [T.python, T.fastapi, tech('LangGraph'), tech('Docker', 'docker'), tech('Ollama', 'ollama')],
    featured: true
  },
  {
    id: 'cedlms',
    title: 'CedLMS',
    kind: 'AI-powered learning management system',
    status: 'Built solo during OJT',
    summary:
      'A learning management system I built, deployed and supported alone during on-the-job training, on a zero hosting budget.',
    highlights: [
      'Exam grading runs OpenCV and OCR on handwritten scans, then Groq vision models score the answers.',
      'Automated account creation, API key provisioning and MongoDB setup, which ended manual onboarding.',
      'AI assistant with multi-session memory, a multi-provider LLM panel and a mock exam generator.',
      'Cut AI token usage so more users fit on the free tier, and documented it all in a 77-page engineering reference.'
    ],
    categories: ['Web', 'AI'],
    tech: [T.react, T.ts, T.express, T.mongo, T.socketio, T.django, T.opencv, T.groq, T.vercel, T.render, T.ghActions],
    demo: { label: 'Live site', href: 'https://ced-lms.vercel.app' },
    featured: true
  },
  {
    id: 'line-follower',
    title: 'Line-Follower Robots',
    kind: 'Competition robotics',
    status: 'Champion, ITE Regional Summit 2026',
    summary:
      'Autonomous line-followers I designed, built and tuned for competition, on Arduino Nano and Teensy 4.0.',
    highlights: [
      'Moved from a breadboard prototype to a custom PCB and a 3D-printed chassis.',
      'PID steering smoothed by a Kalman filter, so the robot holds tight corners at full speed.'
    ],
    categories: ['Embedded'],
    tech: [T.cpp, T.arduino],
    repo: gh('line_follower_code'),
    featured: true
  },
  {
    id: 'qwen-distill',
    title: 'Code LLM Distillation',
    kind: 'LLM fine-tuning pipeline',
    summary:
      'Fine-tuned Qwen2.5-Coder-7B-Instruct (4-bit) with LoRA adapters on a React and Tailwind instruction dataset.',
    highlights: [
      'A teacher model generates training data through a CLI with prompt, generate and status commands.',
      'A sandbox installs, compiles and tests every sample, and 638 verified examples made the final set.'
    ],
    categories: ['AI'],
    tech: [T.python, T.qwen, T.unsloth, T.lora, T.groq]
  },
  {
    id: 'tomato-scanner',
    title: 'Tomato Pesticide Residue Scanner',
    kind: 'Commissioned IoT device',
    summary:
      'An ESP32 and an AS7341 spectral sensor in a 23 x 12 x 10 cm box that checks tomatoes for pesticide residue one by one.',
    highlights: [
      'One servo moves the tomato platform and a second moves the sensor arm.',
      'A 16x2 LCD and blue, yellow and red LEDs show the residue level.'
    ],
    categories: ['Embedded'],
    tech: [T.esp32, tech('AS7341'), tech('Servos'), tech('16x2 LCD')]
  },
  {
    id: 'smart-trash',
    title: 'SmartTrash',
    kind: 'AI waste sorting',
    summary:
      'A bin that sorts paper and plastic in real time, running its own image classifier on a Raspberry Pi with no cloud API.',
    highlights: [
      'Trained a MobileNetV2 classifier with transfer learning and deployed it as a TFLite model on a Raspberry Pi 3B.',
      'Model output drives the servos, with ultrasonic sensing, served through FastAPI.'
    ],
    categories: ['AI', 'Embedded'],
    tech: [T.python, T.tflite, T.mobilenet, T.fastapi, T.pi]
  },
  {
    id: 'paper-plastic',
    title: 'Paper and Plastic Vision Model',
    kind: 'Image classifier',
    status: 'In progress',
    summary:
      'A MobileNetV2 classifier, exported to ONNX, that tells paper cups from plastic bottles and whether each is clean and empty.',
    highlights: [
      'Runs live from a webcam with OpenCV and ONNX Runtime, showing ranked class probabilities on screen.'
    ],
    categories: ['AI'],
    tech: [T.python, T.mobilenet, T.onnx, T.opencv],
    repo: gh('test_ai_vision')
  },
  {
    id: 'ced-ai',
    title: 'Ced AI',
    kind: 'Local desktop copilot',
    summary: 'A Tauri and Rust desktop copilot with a skills engine, a model router and a RAG pipeline.',
    highlights: [
      'Multi-crate Rust workspace that keeps the orchestrator, model router and tooling apart.',
      'Runs models offline on the user’s machine through llama.cpp.'
    ],
    categories: ['AI', 'Desktop'],
    tech: [T.rust, T.tauri, T.react, T.llama]
  },
  {
    id: 'sinagtala',
    title: 'Sinagtala Rescue Drone',
    kind: 'Search and rescue drone',
    status: 'Commissioned build',
    summary:
      'A rescue drone I built on commission for search and rescue in disaster zones where there is no cell signal.',
    highlights: [
      'An onboard Raspberry Pi serves the camera and thermal feeds over its own hotspot, so responders need no internet.',
      'Runs on my ESP32 flight-controller firmware (MPU6050 IMU, PID loop), tuned from a web page.'
    ],
    categories: ['Embedded'],
    tech: [T.pi, T.esp32, T.flask, tech('MPU6050')]
  },
  {
    id: 'drone-view',
    title: 'Drone View',
    kind: 'Android app for drones',
    summary:
      'An Android app I made for drones that shows the camera, thermal view and map in the field. It runs alongside the Sinagtala rescue drone.',
    highlights: [
      'Streams the drone’s camera and thermal feeds over MJPEG and lets the operator switch views.',
      'Offline Leaflet map with bundled tiles and live telemetry, so it works with no cell signal.'
    ],
    categories: ['Mobile'],
    tech: [T.reactNative, T.expo, T.ts]
  },
  {
    id: 'esp32-fc',
    title: 'ESP32 Flight Controller',
    kind: 'Quadcopter firmware',
    summary: 'Quadcopter flight-controller firmware written from scratch on an ESP32.',
    highlights: [
      'FreeRTOS keeps the IMU and PID loops on core 1 and the web server on core 0, so network lag never reaches the motors.',
      'Traced brownouts under motor load to the power path and fixed it.'
    ],
    categories: ['Embedded'],
    tech: [T.cpp, T.esp32, T.freertos, tech('MPU6050')],
    repo: gh('esp_32_flight_old')
  },
  {
    id: 'pulse',
    title: 'Pulse',
    kind: 'Thesis, electricity budget app',
    status: 'In progress',
    summary:
      'An electricity budget app that tracks your bill against the CAGELCO rate, backed by a smart energy monitor built on the DitroniX IPEM Plus.',
    highlights: [
      'Built a browser breadboard and fault simulator for the monitor hardware, with a union-find netlist solver that catches shorts and miswiring before anything is soldered.'
    ],
    categories: ['Mobile', 'Web', 'Embedded'],
    tech: [T.reactNative, T.expo, T.ts, T.esp32],
    repo: gh('ipem-simulator', 'Simulator code')
  },
  {
    id: 'dsp-study-lab',
    title: 'DSP Study Lab',
    kind: 'Course reviewer',
    summary:
      'A Digital Signal Processing reviewer where every one of its 175 questions links back to the exact lecture slide.',
    highlights: ['Study mode with instant feedback, exam mode, weak-area retries and slide coverage tracking.'],
    categories: ['Web'],
    tech: [T.html, T.css, T.js, T.vercel],
    demo: { label: 'Live site', href: 'https://dsp-study-lab.vercel.app' },
    repo: gh('dsp')
  },
  {
    id: 'simmer',
    title: 'Simmer',
    kind: 'Voice-guided recipe app',
    summary: 'An Android recipe app you can use hands-free while cooking.',
    highlights: [
      'On-device speech recognition for dictation and search, and text-to-speech that reads recipes aloud.',
      'Fast filtering across your own saved recipes.'
    ],
    categories: ['Mobile'],
    tech: [T.reactNative, T.expo, T.ts]
  },
  {
    id: 'rustotics',
    title: 'Rustotics',
    kind: 'Rust IoT development platform',
    summary:
      'A platform for writing IoT and microcontroller code in Rust instead of Arduino C++, with an editor, a CLI and a hardware library (HAL).',
    highlights: [
      'A custom serial bridge in Rust handles baud rates and DTR/RTS toggling directly, avoiding avrdude timeouts.'
    ],
    categories: ['Desktop', 'Embedded'],
    tech: [T.rust, T.tauri, T.react],
    repo: gh('Rustotics')
  },
  {
    id: 'vet-clinic',
    title: 'Vet Clinic',
    kind: 'Veterinary records portal',
    status: 'Software Design course',
    summary:
      'Appointment scheduling and patient records for a veterinary clinic, built and deployed alone, end to end.',
    highlights: ['MySQL schema and a PHP/Laravel backend that send reminders for vaccinations and follow-up care.'],
    categories: ['Web'],
    tech: [T.php, T.laravel, T.mysql],
    repo: gh('vetclinic')
  },
  {
    id: 'retailer-manager',
    title: 'Retailer Manager',
    kind: 'Inventory and sales',
    summary: 'An inventory and sales manager I built for my family’s store, so its records no longer live on paper.',
    highlights: ['Products by category, money lent out to customers, and weekly and monthly sales and restock reports, with a built-in guide.'],
    categories: ['Web'],
    tech: [T.react, T.ts, T.express, T.prisma, T.mongo, T.redis]
  },
  {
    id: 'ceddrive',
    title: 'CedDrive',
    kind: 'Personal cloud storage',
    summary: 'A self-hosted cloud drive for uploading, organizing and sharing files.',
    highlights: [],
    categories: ['Web'],
    tech: [T.react, T.ts, T.express, T.mongo]
  },
  {
    id: 'plant-watering',
    title: 'Automated Plant Watering',
    kind: 'IoT irrigation',
    summary: 'An ESP32 system that waters plants only when soil moisture drops below a threshold, instead of on a timer.',
    highlights: [],
    categories: ['Embedded'],
    tech: [T.cpp, T.esp32, T.platformio]
  },
  {
    id: 'bsq',
    title: 'B.S.Q. Beautique Studio',
    kind: 'Nail and makeup studio website',
    status: 'Commissioned build',
    summary:
      'A website I built on commission for a nail and makeup studio in Alcala, with its services, a lookbook of the artist’s real work and a booking calendar.',
    highlights: [
      'Clients pick a date and time and fill a short form, and the site writes up the request so they can send it to the studio by Facebook, Instagram or TikTok message.',
      'A lookbook of 30 real photos filtered by nails, makeup and certifications, with a full-screen viewer.'
    ],
    categories: ['Web'],
    tech: [T.html, tech('Tailwind CSS', 'tailwindcss'), T.js, T.vercel],
    demo: { label: 'Live site', href: 'https://bsq-woad.vercel.app' }
  },
  {
    id: 'pretty-little-baby',
    title: 'My Pretty Little Baby',
    kind: 'Client project',
    status: 'First paid project',
    summary: 'A one-off interactive site built to a client’s spec as a Valentine’s Day gift.',
    highlights: [],
    categories: ['Web'],
    tech: [T.html, T.css, T.js, T.vercel],
    demo: { label: 'Live site', href: 'https://my-pretty-little-baby.vercel.app' },
    repo: gh('My-Pretty-LittleBaby')
  },
  {
    id: 'valentine',
    title: 'Will U Be My Valentine',
    kind: 'Interactive microsite',
    summary: 'A small Valentine’s page for practising animation, transitions and motion timing in plain JavaScript.',
    highlights: [],
    categories: ['Web'],
    tech: [T.html, T.css, T.js, T.vercel],
    demo: { label: 'Live site', href: 'https://willubemyvalentine-nine.vercel.app' },
    repo: gh('willubemyvalentine')
  },
  {
    id: 'vue-django',
    title: 'Vue Django Web',
    kind: 'Full-stack practice',
    summary: 'A Vue front end talking to a Django REST backend, built during my full-stack elective.',
    highlights: [],
    categories: ['Web'],
    tech: [T.vue, T.python, T.django],
    repo: gh('VueDjangoWeb')
  },
  {
    id: 'atina-gift',
    title: 'Atina Gift',
    kind: 'Birthday microsite',
    summary: 'A personal birthday site in React, built around typography, pacing and small details.',
    highlights: [],
    categories: ['Web'],
    tech: [T.react, T.ts, T.vite],
    demo: { label: 'Live site', href: 'https://happy-bday-teal-eight.vercel.app/' },
    repo: gh('AtinaGift_Proj')
  },
  {
    id: 'bhms',
    title: 'BHMS',
    kind: 'Boarding house management',
    status: 'In progress',
    summary:
      'A boarding house manager for rooms, beds, tenancies, invoices, charges and payments, with a 3D view of the house.',
    highlights: ['Rooms Management shows every room in 3D next to its beds, so assigning a tenant to a vacant bed takes one click.'],
    categories: ['Web'],
    tech: [T.vue, T.ts, T.vite],
    repo: gh('bhns_web')
  },
  {
    id: 'survival-game',
    title: 'Survival Game',
    kind: 'Game in Godot',
    summary: 'A survival game I am building in Godot, with hunger, stamina and thirst meters that drain as you play.',
    highlights: [],
    categories: ['Desktop'],
    tech: [tech('Godot', 'godot')]
  }
]

export const categories: Category[] = ['AI', 'Web', 'Embedded', 'Mobile', 'Desktop']

export interface PracticeRepo {
  title: string
  note: string
  repo: string
  tags: string[]
}

// Smaller builds and coursework. Every link here was checked to point at a repo with code in it.
export const practiceRepos: PracticeRepo[] = [
  { title: 'First Bank System', note: 'My first project: a console banking and transaction system.', repo: 'First-Project-Bank-System-', tags: ['C++'] },
  { title: 'ColorGame (Peryahan)', note: 'The local peryahan color game, in C++.', repo: 'ColorGame-C-', tags: ['C++'] },
  { title: 'C and C++ Fundamentals', note: 'Practice from my first programming courses.', repo: 'c-and-cpp-practice-fundamentals', tags: ['C', 'C++'] },
  { title: 'SFML Games', note: 'First game projects, in C++ with SFML.', repo: 'smfl_game_try', tags: ['C++'] },
  { title: 'PIC Microcontrollers', note: 'Embedded exercises on PIC chips.', repo: 'PIC-programming', tags: ['C', 'Assembly'] },
  { title: 'Java and JavaFX', note: 'Object-oriented programming coursework.', repo: 'java-fundamentals', tags: ['Java'] },
  { title: 'Python and Data Analysis', note: 'Python fundamentals and data analysis practice.', repo: 'Python-Data-Analyst-essentials-and-Python-Fundamentals', tags: ['Python'] },
  { title: 'Rust Fundamentals', note: 'Practice covering core Rust concepts.', repo: 'rust_fundamentals', tags: ['Rust'] },
  { title: 'Voice Changer', note: 'A Tauri desktop app around an RVC voice-conversion engine.', repo: 'voice_changer', tags: ['Tauri', 'Python'] },
  { title: 'AlphaCentauri', note: 'A Django backend with an accounts module.', repo: 'AlphaCentauri', tags: ['Django'] },
  { title: 'Designs', note: 'Retro UI design experiments.', repo: 'designs', tags: ['Design'] }
]
