<script setup lang="ts">
import RoomIcon from '@/components/room/RoomIcon.vue'
import type { ProjectMeta } from '@/lib/projects'
import { iconForProject } from '@/room/objects'

defineProps<{ projects: ProjectMeta[] }>()
</script>

<template>
  <ul class="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
    <li v-for="project in projects" :key="project.slug">
      <RouterLink :to="`/projects/${project.slug}`" class="title-link group block max-sm:grid max-sm:grid-cols-[6rem_minmax(0,1fr)] max-sm:items-center max-sm:gap-x-5">
        <span class="block h-24 transition-transform duration-200 group-hover:-translate-y-2 sm:h-52 sm:px-2.5 sm:pb-4">
          <RoomIcon :icon="iconForProject(project.slug)" />
        </span>
        <span class="block sm:border-t-4 sm:pt-4.5">
          <h3 class="text-[1.375rem] font-semibold">{{ project.title }}</h3>
          <p class="mt-1.5 text-base">{{ project.description }}</p>
        </span>
      </RouterLink>
    </li>
  </ul>
</template>
