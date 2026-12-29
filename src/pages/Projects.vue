<script setup lang="ts">
import { computed } from 'vue'
import FeaturedProject from '@/components/content/FeaturedProject.vue'
import LoadState from '@/components/content/LoadState.vue'
import PageHeader from '@/components/content/PageHeader.vue'
import ProjectGrid from '@/components/content/ProjectGrid.vue'
import { useAsync } from '@/composables/useAsync'
import { getAllProjects } from '@/lib/projects'

const { data: projects, state } = useAsync(() => null, getAllProjects)
const lead = computed(() => projects.value?.find((project) => project.featured))
const others = computed(() => projects.value?.filter((project) => project !== lead.value) ?? [])
</script>

<template>
  <PageHeader title="Projects" intro="Games and tools for the browser, and the infrastructure they run on." />
  <div v-if="state !== 'ready'" class="wrap"><LoadState :state="state" what="projects" /></div>
  <FeaturedProject v-if="lead" :project="lead" />
  <section v-if="others.length" class="band wrap"><ProjectGrid :projects="others" /></section>
</template>
