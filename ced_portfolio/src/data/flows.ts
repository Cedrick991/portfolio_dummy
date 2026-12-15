// How each project works, as the stages data moves through.
// Every stage comes from that project's own description; nothing here is new.
export const flows: Record<string, string[]> = {
  'ced-agency': ['CEO chat', 'Planner', '12 roles', 'QA + review', 'Pull request'],
  cedlms: ['Exam scan', 'OpenCV + OCR', 'Vision model', 'Score'],
  'line-follower': ['IR sensors', 'Kalman filter', 'PID', 'Motors'],
  'qwen-distill': ['Teacher model', 'Sandbox test', '638 examples', 'LoRA tune'],
  'tomato-scanner': ['Servo platform', 'AS7341', 'ESP32', 'LCD + LEDs'],
  'smart-trash': ['Camera', 'MobileNetV2', 'TFLite on Pi', 'Servos'],
  'paper-plastic': ['Webcam', 'OpenCV', 'ONNX model', 'Ranked classes'],
  'ced-ai': ['Prompt', 'Model router', 'RAG', 'llama.cpp'],
  sinagtala: ['Camera + thermal', 'Raspberry Pi', 'Own hotspot', 'Responders'],
  'drone-view': ['Drone feeds', 'MJPEG', 'Offline map', 'Operator'],
  'esp32-fc': ['MPU6050', 'PID, core 1', 'Motors'],
  pulse: ['Energy monitor', 'ESP32', 'App', 'Bill vs rate'],
  'dsp-study-lab': ['Question', 'Answer', 'Feedback', 'Lecture slide'],
  simmer: ['Voice', 'Speech recognition', 'Recipe', 'Read aloud'],
  rustotics: ['Rust code', 'CLI', 'Serial bridge', 'Board'],
  'vet-clinic': ['Booking', 'Laravel', 'MySQL', 'Reminders'],
  'retailer-manager': ['Stock in', 'Sales', 'Stock levels'],
  ceddrive: ['Upload', 'Organize', 'Share'],
  'plant-watering': ['Soil sensor', 'ESP32', 'Threshold', 'Water'],
  'pretty-little-baby': ['Client brief', 'Build', 'Vercel'],
  valentine: ['Plain JS', 'Motion timing', 'Vercel'],
  'vue-django': ['Vue', 'Django API', 'Database'],
  'atina-gift': ['Brief', 'Build', 'Vercel']
}
