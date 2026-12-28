<script setup lang="ts">
import type { ProjectMeta } from '@/lib/projects'

defineProps<{ project: ProjectMeta }>()
</script>

<template>
  <section class="featured on-dark relative isolate flex min-h-[min(74vh,41rem)] items-end bg-void text-white">
    <img v-if="project.image" :src="project.image" alt="" class="absolute inset-0 -z-20 size-full object-cover object-[62%_40%] md:object-[70%_40%]" />
    <div class="wrap py-[clamp(2rem,4vw,3.5rem)]">
      <h2 class="text-[clamp(2.4rem,5vw,4.25rem)]">{{ project.title }}</h2>
      <p class="mt-3.5 max-w-[30em] text-lg">{{ project.excerpt || project.description }}</p>
      <p class="mt-5 flex flex-wrap gap-3">
        <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener" class="btn border-glow bg-glow text-aubergine">Open it live</a>
        <RouterLink :to="`/projects/${project.slug}`" class="btn border-white bg-void/60 text-white">How it’s built</RouterLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
/* Darkens the side the text sits on, whatever the picture */
.featured::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -10;
  background: linear-gradient(#05060f00 15%, #05060fe6 58%);
}
@media (min-width: 768px) {
  .featured::after {
    background: linear-gradient(90deg, #05060ff5, #05060fd9 34%, #05060f00 62%);
  }
}
</style>
