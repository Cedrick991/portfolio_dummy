<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import LoopVideo from '../media/LoopVideo.vue'
import droneNight from '../../assets/work/drone-night.webp'
import droneBench from '../../assets/work/drone-bench.webp'
import thermal from '../../assets/work/droneview-thermal.webp'
import dashboard from '../../assets/work/droneview-dashboard.webp'
import pulsePcb from '../../assets/work/pulse-pcb.webp'
import pulseWiring from '../../assets/work/pulse-wiring.webp'
import tomatoCad from '../../assets/work/tomato-cad.webp'
import training from '../../assets/work/vision-training.webp'
import distill from '../../assets/work/distill-terminal.webp'
import nanoRouting from '../../assets/work/lf-nano-routing.webp'
import track from '../../assets/work/lf-track.webp'
import cedai from '../../assets/work/cedlms-cedai.webp'

interface Pin {
  kind: 'img' | 'video'
  src: string
  poster?: string
  alt: string
  w: number
  h: number
  tag: string
  caption: string
  href: string
  tone?: 'sun' | 'paper' | 'copper' | 'ink'
}

// Real photos, screenshots and clips from my own builds. Nothing staged.
const pins: Pin[] = [
  { kind: 'video', src: '/media/drone-motor-test.mp4', poster: '/media/drone-motor-test.webp', alt: 'Clip of the Sinagtala drone on the floor with its motors and propellers spinning while a phone shows the control app', w: 480, h: 854, tag: 'Sinagtala', caption: 'Motor and prop test on the floor, with the phone app beside it.', href: '#sinagtala' },
  { kind: 'img', src: pulsePcb, alt: 'Render of the Pulse v4 circuit board with buck converter, current-sensor jacks and buttons', w: 866, h: 586, tag: 'Pulse', caption: 'Pulse v4, the energy-monitor board for my thesis. 2 by 3 inches.', href: '#pulse', tone: 'paper' },
  { kind: 'img', src: thermal, alt: 'Drone View app in thermal view with a red person detected badge', w: 1400, h: 639, tag: 'Drone View', caption: 'Thermal view flags a person for the rescue team.', href: '#drone-view', tone: 'copper' },
  { kind: 'img', src: tomatoCad, alt: 'Exploded CAD drawing of the tomato scanner showing the base, cabinet, drawer, platform, hood, arm and lid', w: 1000, h: 1189, tag: 'Tomato scanner', caption: 'Exploded CAD: electronics base, cabinet, drawer, platform, hood, arm and lid.', href: '#tomato-scanner' },
  { kind: 'video', src: '/media/bottle-classifier.mp4', poster: '/media/bottle-classifier.webp', alt: 'Clip of a monitor where the vision model labels a plastic bottle as unclean and not empty', w: 480, h: 854, tag: 'Vision model', caption: 'Live from a webcam: "Plastic Bottle, Unclean, Not Empty."', href: '#paper-plastic', tone: 'ink' },
  { kind: 'img', src: droneNight, alt: 'Sinagtala rescue drone at night with blue and red lights', w: 1600, h: 720, tag: 'Sinagtala', caption: 'The rescue drone, lit up at night.', href: '#sinagtala', tone: 'paper' },
  { kind: 'img', src: nanoRouting, alt: 'KiCad routing of a line-follower board for an Arduino Nano', w: 864, h: 687, tag: 'Line-follower', caption: 'Routing a line-follower board for an Arduino Nano in KiCad.', href: '#line-follower' },
  { kind: 'img', src: training, alt: 'Training log in a notebook with validation accuracy around 90 percent', w: 1400, h: 788, tag: 'Vision model', caption: 'Training the paper and plastic classifier. Validation passes 90% by epoch 3.', href: '#paper-plastic', tone: 'paper' },
  { kind: 'img', src: cedai, alt: 'CedAI study assistant chat inside CedLMS on a phone', w: 700, h: 1532, tag: 'CedLMS', caption: 'CedAI, the study assistant inside CedLMS, on a phone.', href: '#cedlms', tone: 'copper' },
  { kind: 'img', src: pulseWiring, alt: 'Cirkit Designer wiring diagram for the Pulse energy monitor with current clamps', w: 1400, h: 688, tag: 'Pulse', caption: 'Wiring the monitor in Cirkit Designer before anything is soldered.', href: '#pulse' },
  { kind: 'img', src: droneBench, alt: 'Sinagtala drone on a bench next to a FlySky transmitter and battery charger', w: 576, h: 1024, tag: 'Sinagtala', caption: 'On the bench with the FlySky transmitter and charger.', href: '#sinagtala', tone: 'ink' },
  { kind: 'img', src: distill, alt: 'VS Code terminal running the distillation script with generation status output', w: 1400, h: 1050, tag: 'LLM distillation', caption: 'The distillation CLI generating and checking training data.', href: '#qwen-distill', tone: 'paper' },
  { kind: 'img', src: dashboard, alt: 'Drone View dashboard with altitude, battery, speed, a GPS lock and the live camera', w: 1400, h: 639, tag: 'Drone View', caption: 'Dashboard: altitude, battery, speed and GPS lock next to the live feed.', href: '#drone-view' },
  { kind: 'img', src: track, alt: 'A black-line practice track laid out on a tiled floor', w: 1000, h: 682, tag: 'Line-follower', caption: 'A practice track for the line-follower.', href: '#line-follower', tone: 'copper' }
]

const tilt = (n: number) => `${[-2.2, 1.6, -1, 2.4, -1.8, 1.1, -2.6, 1.9][n % 8]}deg`
const toneClass = (t?: Pin['tone']) => (t === 'paper' ? 'is-paper' : t === 'copper' ? 'is-copper' : t === 'ink' ? 'is-ink' : '')
</script>

<template>
  <div>
    <SectionHeading
      kicker="From the workbench"
      title="Photos and clips straight off my desk."
      intro="Drones, boards, models and apps, mid-build. Tap any of them to jump to the project."
    />

    <div class="columns-1 gap-7 sm:columns-2 lg:columns-3">
      <a
        v-for="(pin, n) in pins"
        :key="pin.src"
        v-reveal="(n % 3) * 70"
        :href="pin.href"
        class="print mb-9 block break-inside-avoid"
        :style="{ '--r': tilt(n) }"
      >
        <span v-if="n % 3 === 0" class="tape" :style="{ '--t': n % 2 ? '4deg' : '-4deg' }"></span>
        <LoopVideo v-if="pin.kind === 'video'" :src="pin.src" :poster="pin.poster!" :label="pin.alt" :width="pin.w" :height="pin.h" class="aspect-[9/14] object-cover" />
        <img v-else :src="pin.src" :alt="pin.alt" :width="pin.w" :height="pin.h" loading="lazy" decoding="async" />
        <span class="sticker absolute -right-2 top-4" :class="toneClass(pin.tone)" :style="{ '--s': n % 2 ? '4deg' : '-3deg' }">{{ pin.tag }}<span v-if="pin.kind === 'video'" aria-hidden="true">▶</span></span>
        <span class="mt-3 block px-1 text-[14.5px] leading-snug text-ink-2">{{ pin.caption }}</span>
      </a>
    </div>
  </div>
</template>
