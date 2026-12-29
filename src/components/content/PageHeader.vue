<script setup lang="ts">
import RoomIcon from '@/components/room/RoomIcon.vue'
import type { IconId } from '@/room/models'

defineProps<{ title: string; intro?: string; icon?: IconId; back?: { to: string; label: string } }>()
</script>

<template>
  <!-- The illustration hangs over the edge of the header, onto the panel below -->
  <header class="wrap grid items-end gap-x-20 gap-y-6 py-[clamp(1.75rem,4vw,3.5rem)]" :class="{ 'md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]': icon }">
    <div>
      <RouterLink v-if="back" :to="back.to" class="link mb-5 inline-block font-bold">{{ back.label }}</RouterLink>
      <h1 class="max-w-[15em] text-[clamp(2.25rem,4.8vw,4.125rem)] leading-none">{{ title }}</h1>
      <p v-if="intro" class="mt-4 max-w-[34em] text-xl">{{ intro }}</p>
      <slot />
    </div>
    <div v-if="icon" class="relative z-10 -mb-16 h-44 w-56 md:-mb-24 md:h-72 md:w-auto">
      <RoomIcon :icon="icon" class="max-md:w-auto!" />
    </div>
  </header>
</template>
