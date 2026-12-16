<script setup lang="ts">
import SectionHeading from '../SectionHeading.vue'
import LoopVideo from '../media/LoopVideo.vue'
import droneBench from '../../assets/work/drone-bench.webp'
import pulsePcb from '../../assets/work/pulse-pcb.webp'
import tomatoCad from '../../assets/work/tomato-cad.webp'
import nanoRouting from '../../assets/work/lf-nano-routing.webp'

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
  { kind: 'img', src: tomatoCad, alt: 'Exploded CAD drawing of the tomato scanner showing the base, cabinet, drawer, platform, hood, arm and lid', w: 1000, h: 1189, tag: 'Tomato scanner', caption: 'Exploded CAD: electronics base, cabinet, drawer, platform, hood, arm and lid.', href: '#tomato-scanner' },
  { kind: 'video', src: '/media/bottle-classifier.mp4', poster: '/media/bottle-classifier.webp', alt: 'Clip of a monitor where the vision model labels a plastic bottle as unclean and not empty', w: 480, h: 854, tag: 'Vision model', caption: 'Live from a webcam: "Plastic Bottle, Unclean, Not Empty."', href: '#paper-plastic', tone: 'ink' },
  { kind: 'img', src: nanoRouting, alt: 'KiCad routing of a line-follower board for an Arduino Nano', w: 864, h: 687, tag: 'Line-follower', caption: 'Routing a line-follower board for an Arduino Nano in KiCad.', href: '#line-follower' },
  { kind: 'img', src: droneBench, alt: 'Sinagtala drone on a bench next to a FlySky transmitter and battery charger', w: 576, h: 1024, tag: 'Sinagtala', caption: 'On the bench with the FlySky transmitter and charger.', href: '#sinagtala', tone: 'ink' }
]

</script>

<template>
  <div>
    <SectionHeading
      kicker="Behind the builds"
      title="Photos and clips from my desk."
      intro="Real hardware and software mid-build. Each one links to its project."
    />

    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <a
        v-for="(pin, n) in pins"
        :key="pin.src"
        v-reveal="(n % 3) * 60"
        :href="pin.href"
        class="print group"
      >
        <div class="aspect-[4/3] overflow-hidden">
          <LoopVideo v-if="pin.kind === 'video'" :src="pin.src" :poster="pin.poster!" :label="pin.alt" :width="pin.w" :height="pin.h" class="h-full w-full object-cover" />
          <img v-else :src="pin.src" :alt="pin.alt" :width="pin.w" :height="pin.h" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
        </div>
        <div class="p-4">
          <p class="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-accent">{{ pin.tag }}</p>
          <p class="mt-1.5 text-[14.5px] leading-snug text-ink-2">{{ pin.caption }}</p>
        </div>
      </a>
    </div>
  </div>
</template>
