// Real logo files from src/assets/images, looked up by the tool's name.
// A name with no file simply shows as text.
const files = import.meta.glob('../assets/images/*.{webp,png}', {
  eager: true,
  import: 'default'
}) as Record<string, string>

const byFile = (name: string) => files[`../assets/images/${name}`]

const map: Record<string, string> = {
  Claude: 'claude.webp',
  ChatGPT: 'chatgpt.webp',
  Gemini: 'gemini.webp',
  Qwen: 'qwen.webp',
  Ollama: 'ollama.webp',
  OpenRouter: 'open_router.webp',
  OpenCV: 'opencv.webp',
  OCR: 'ocr.webp',
  Python: 'python.png',
  TypeScript: 'typescript.webp',
  JavaScript: 'javascript.webp',
  Rust: 'rust.webp',
  'C++': 'cpp_logo.webp',
  C: 'c.webp',
  Java: 'java.webp',
  Kotlin: 'kotlin.webp',
  PHP: 'php.webp',
  HTML: 'html-5.webp',
  CSS: 'css.webp',
  React: 'react_logo.webp',
  Vue: 'vue.webp',
  'Tailwind CSS': 'tailwindcss.webp',
  'Node.js': 'node_js.webp',
  Express: 'expressjs.png',
  FastAPI: 'fastapi.webp',
  Django: 'django.webp',
  Flask: 'flask.webp',
  Laravel: 'laravel.webp',
  'Spring Boot': 'spring_boot.webp',
  'Socket.IO': 'socketio.webp',
  WebSockets: 'websockets.webp',
  'React Native': 'react_native.webp',
  Expo: 'expo.png',
  Tauri: 'tauri.webp',
  JavaFX: 'javaFX.webp',
  'Android Studio': 'android_studio.webp',
  MongoDB: 'mongodb.webp',
  PostgreSQL: 'postgres.webp',
  MySQL: 'Mysql.webp',
  Redis: 'redis.webp',
  Prisma: 'prisma.webp',
  Firebase: 'firebase.webp',
  ESP32: 'esp32.png',
  Arduino: 'arduino_ide.webp',
  'Raspberry Pi': 'raspberry_pi.webp',
  PIC: 'PIC.png',
  FreeRTOS: 'freertos.webp',
  PlatformIO: 'platform_io.png',
  Docker: 'docker.webp',
  Kubernetes: 'kubernetes.webp',
  Linux: 'linux.webp',
  Git: 'git.webp',
  GitHub: 'github.webp',
  Vercel: 'vercel.webp',
  Render: 'render.webp',
  'VS Code': 'vs_code.webp',
  MATLAB: 'matlab.webp',
  Blender: 'blender.webp',
  Godot: 'godot.webp'
}

export const logoFor = (name: string): string | undefined => {
  const file = map[name]
  return file ? byFile(file) : undefined
}
