<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { useMediaQuery } from '@/composables/useMediaQuery'
import { lines, stops, type Line, type Stop } from './route-map'

const isWide = useMediaQuery('(min-width: 901px)')
const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
const layout = computed(() => (isWide.value ? 'wide' : 'tall'))

const current = shallowRef(stops.find((stop) => stop.id === 'page')!)
const goToNext = () => { current.value = stops[(stops.indexOf(current.value) + 1) % stops.length] }

const lineIds = Object.keys(lines) as Line[]
const color = (line: Line) => `var(--line-${line})`

const placed = computed(() =>
  stops.map((stop) => {
    const { x, y } = stop[layout.value]
    const radius = stop.lines.length > 1 ? 16 : 11
    return { stop, x, y, radius, label: labelPosition(stop, x, y, radius) }
  })
)

function labelPosition(stop: Stop, x: number, y: number, radius: number) {
  const side = isWide.value ? stop.wide.label : 'right'
  if (side === 'above') return { x, y: y - radius - 14, anchor: 'middle' }
  if (side === 'above-right') return { x: x + 10, y: y - radius - 14, anchor: 'start' }
  if (side === 'below') return { x, y: y + radius + 26, anchor: 'middle' }
  return { x: x + radius + 11, y: y + 6, anchor: 'start' }
}
</script>

<template>
  <div class="relative">
    <svg
      :viewBox="isWide ? '0 0 1240 392' : '0 0 360 612'"
      role="group"
      aria-label="Route map. Choose a stop to read about it."
      class="map mx-auto w-full overflow-visible max-[900px]:max-w-105"
    >
      <path v-for="id in lineIds" :key="id" class="line" :d="lines[id][layout]" :stroke="color(id)" />
      <!-- The request line runs in from off the page -->
      <path v-if="isWide" class="line" d="M-2000 210H-190" :stroke="color('request')" />

      <template v-if="!reducedMotion">
        <rect v-for="id in lineIds" :key="`${id}-${layout}`" class="train" x="-15" y="-7.5" width="30" height="15" rx="6">
          <animateMotion :dur="`${lines[id].train}s`" begin="-2s" repeatCount="indefinite" rotate="auto" :path="lines[id][layout]" />
        </rect>
      </template>

      <g
        v-for="{ stop, x, y, radius, label } in placed"
        :key="stop.id"
        class="stop"
        role="button"
        tabindex="0"
        :aria-pressed="stop === current"
        @click="current = stop"
        @keydown.enter.space.prevent="current = stop"
      >
        <circle :cx="x" :cy="y" r="30" fill="transparent" />
        <circle class="dot" :cx="x" :cy="y" :r="radius" />
        <text :x="label.x" :y="label.y" :text-anchor="label.anchor">{{ stop.name }}</text>
      </g>
    </svg>

    <div
      class="flex flex-col items-start max-[900px]:mt-6 max-[900px]:min-h-60 max-[900px]:border-t-4 max-[900px]:pt-4 min-[901px]:absolute min-[901px]:bottom-0 min-[901px]:left-0 min-[901px]:w-[46%] min-[901px]:max-w-136"
      aria-live="polite"
    >
      <h2 class="flex items-center gap-3 text-[1.625rem]">
        <span class="flex h-3 w-8.5 flex-none overflow-hidden rounded-full">
          <span v-for="line in current.lines" :key="line" class="flex-1" :style="{ background: color(line) }" />
        </span>
        {{ current.name }}
      </h2>
      <p class="mt-2">{{ current.text }}</p>
      <p class="mt-2 flex flex-wrap gap-x-6">
        <button type="button" class="link" @click="goToNext">Next stop</button>
        <RouterLink v-if="current.link" :to="current.link.to" class="link">{{ current.link.label }}</RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.line {
  fill: none;
  stroke-width: 15;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.train {
  fill: var(--panel);
  stroke: var(--ink);
  stroke-width: 3;
}
.stop {
  cursor: pointer;
  outline: none;
}
.stop .dot {
  fill: var(--panel);
  stroke: var(--ink);
  stroke-width: 4.5;
}
.stop text {
  fill: var(--ink);
  font: 600 17px var(--font-sans);
}
.stop:hover text {
  text-decoration: underline;
}
.stop[aria-pressed='true'] .dot {
  fill: var(--ink);
}
.stop[aria-pressed='true'] text {
  font-weight: 800;
}
.stop:focus-visible .dot {
  stroke: var(--line-release);
  stroke-width: 8;
}
@media (max-width: 900px) {
  .stop text {
    font-size: 14.5px;
  }
}
</style>
