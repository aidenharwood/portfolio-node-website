<script setup lang="ts">
import LightSwitch from './LightSwitch.vue'

const links = [
  { name: 'Projects', to: '/projects' },
  { name: 'Writing', to: '/blog' },
  { name: 'How it works', to: '/how-it-works' },
]
</script>

<template>
  <header class="z-20 bg-ground transition-colors duration-300 md:sticky md:top-0">
    <div class="wrap flex flex-wrap items-center gap-x-7 max-md:pt-2 md:h-16 lg:gap-x-9">
      <RouterLink to="/" class="mr-auto py-3 font-display text-xl font-bold hover:underline hover:decoration-3 hover:underline-offset-6">
        Aiden Harwood
      </RouterLink>
      <LightSwitch class="md:order-last" />
      <nav aria-label="Main" class="flex gap-x-6 whitespace-nowrap font-semibold max-md:w-full max-sm:justify-between max-sm:gap-x-3 max-sm:text-[clamp(0.875rem,4.1vw,1.0625rem)] lg:gap-x-9">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="py-3 decoration-3 underline-offset-6 hover:underline"
          active-class="underline"
        >
          {{ link.name }}
        </RouterLink>
        <RouterLink to="#contact" class="py-3 decoration-3 underline-offset-6 hover:underline">Contact</RouterLink>
      </nav>
    </div>
  </header>
</template>
