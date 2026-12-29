<script setup lang="ts">
import type { Shape } from '@/room/iso'

defineProps<{ shapes: Shape[]; night?: boolean }>()
</script>

<template>
  <template v-for="(shape, i) in shapes" :key="i">
    <polygon
      v-if="shape.kind === 'polygon'"
      :points="shape.points.join(' ')"
      :fill="night ? shape.fill.night : shape.fill.day"
      :opacity="shape.opacity"
      class="transition-[fill] duration-300"
    />
    <image
      v-else
      :href="shape.href"
      :width="shape.width"
      :height="shape.height"
      :transform="shape.transform"
      preserveAspectRatio="xMidYMid slice"
    />
  </template>
</template>
