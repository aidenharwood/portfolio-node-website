<script setup lang="ts">
import { computed, ref } from 'vue'
import { useClusterStatus } from '@/composables/useClusterStatus'
import { useTheme } from '@/composables/useTheme'
import { project } from '@/room/iso'
import { deskTop, foreground, furniture, hands, lamp, LED, SERVER_LIGHTS, serverLight, shell, sunlight, tellyLight, type ObjectId } from '@/room/models'
import { roomObjects } from '@/room/objects'
import IsoShapes from './IsoShapes.vue'

const selected = defineModel<ObjectId>({ required: true })

const { isDark, toggleTheme } = useTheme()
const { apps } = useClusterStatus()
const hovered = ref<ObjectId>()

const byId = Object.fromEntries(roomObjects.map((object) => [object.id, object]))
const drawOrder = Object.keys(furniture) as ObjectId[]
const [lampX, lampY] = project(0.8, 9.8, 3.9)

// One light per app Argo CD looks after: green, amber while it changes, red if it needs help
const lights = computed(() =>
  Array.from({ length: SERVER_LIGHTS }, (_, slot) => {
    const health = apps.value[slot]?.health
    const color = { Healthy: LED.ok, Progressing: LED.busy, Degraded: LED.bad, Missing: LED.bad }[health ?? ''] ?? LED.off
    return { shape: serverLight(slot, color), blinking: health === 'Progressing' }
  })
)
</script>

<template>
  <svg viewBox="-312 -262 640 632" role="group" aria-label="A model of Aiden’s room. Choose an object to read about it." class="w-full overflow-visible">
    <defs>
      <radialGradient id="lamp-light">
        <stop stop-color="#ffc86b" stop-opacity=".62" />
        <stop offset=".35" stop-color="#ffb14d" stop-opacity=".22" />
        <stop offset="1" stop-color="#ffb14d" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="telly-light" x1=".7" y1="0" x2=".3" y2="1">
        <stop stop-color="#ff5d8f" stop-opacity=".5" />
        <stop offset="1" stop-color="#38d6e8" stop-opacity="0" />
      </linearGradient>
    </defs>

    <IsoShapes :shapes="shell" :night="isDark" />
    <IsoShapes :shapes="isDark ? tellyLight : sunlight" :night="isDark" />

    <g
      v-for="id in drawOrder"
      :key="id"
      class="object"
      role="button"
      tabindex="0"
      :aria-label="`${byId[id].name}: ${byId[id].title}`"
      :aria-pressed="selected === id"
      @click="selected = id"
      @keydown.enter.space.prevent="selected = id"
      @pointerenter="hovered = id"
      @pointerleave="hovered = undefined"
    >
      <IsoShapes :shapes="furniture[id]" :night="isDark" />
      <template v-if="id === 'server'">
        <g v-for="(light, slot) in lights" :key="slot" :class="{ blinking: light.blinking }">
          <IsoShapes :shapes="[light.shape]" />
        </g>
      </template>
      <template v-else-if="id === 'laptop'">
        <g v-for="(hand, i) in hands" :key="i" class="typing" :style="{ animationDelay: `${i * -0.35}s` }">
          <IsoShapes :shapes="hand" :night="isDark" />
        </g>
        <IsoShapes :shapes="deskTop" :night="isDark" />
      </template>
    </g>

    <g
      class="object"
      role="switch"
      tabindex="0"
      aria-label="Lamp: switches the lights"
      :aria-checked="!isDark"
      @click="toggleTheme"
      @keydown.enter.space.prevent="toggleTheme"
    >
      <IsoShapes :shapes="lamp" :night="isDark" />
    </g>
    <circle
      :cx="lampX"
      :cy="lampY"
      r="150"
      fill="url(#lamp-light)"
      class="pointer-events-none transition-opacity duration-300"
      :opacity="isDark ? 1 : 0"
    />

    <IsoShapes :shapes="foreground" :night="isDark" />

    <g class="labels" aria-hidden="true">
      <text
        v-for="object in roomObjects"
        :key="object.id"
        :x="object.label[0]"
        :y="object.label[1]"
        text-anchor="middle"
        :class="{ lit: object.id === selected || object.id === hovered }"
      >
        {{ object.name }}
      </text>
    </g>
  </svg>
</template>

<style scoped>
.object {
  cursor: pointer;
  outline: none;
  transition: transform 0.18s;
}
.object:hover,
.object:focus-visible {
  transform: translateY(-6px);
}
.object:focus-visible :deep(polygon) {
  stroke: var(--focus);
  stroke-width: 1.5;
}
.blinking {
  animation: blink 1.2s infinite alternate;
}
/* Bursts of typing, with a pause to think */
.typing {
  animation: type 5s infinite;
}
@keyframes type {
  0%, 6%, 12%, 18%, 24%, 30%, 36%, 100% {
    transform: none;
  }
  3%, 9%, 15%, 21%, 27%, 33% {
    transform: translateY(-2.5px);
  }
}
@keyframes blink {
  to {
    opacity: 0.3;
  }
}
.labels {
  pointer-events: none;
}
.labels text {
  --paper: #fff;
  fill: var(--ink);
  stroke: var(--paper);
  stroke-width: 5;
  stroke-linejoin: round;
  paint-order: stroke;
  font: 650 13.5px var(--font-display);
}
.dark .labels text {
  --paper: var(--ground);
}
.labels text.lit {
  fill: var(--paper);
  stroke: var(--ink);
}
/* Too small to read on a phone, where the page lists the objects as buttons instead */
@media (max-width: 820px) {
  .labels {
    display: none;
  }
}
</style>
