<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import LoadState from '@/components/content/LoadState.vue'
import MarkdownRenderer from '@/components/content/MarkdownRenderer.vue'
import NextLink from '@/components/content/NextLink.vue'
import PageHeader from '@/components/content/PageHeader.vue'
import { useAsync } from '@/composables/useAsync'
import { fetchProject, getAllProjects } from '@/lib/projects'
import { formatDate } from '@/lib/utils'
import { iconForProject } from '@/room/objects'
import { setTitle } from '@/router'
import NotFound from './NotFound.vue'

const route = useRoute()
const { data: project, state } = useAsync(() => route.params.slug as string, fetchProject)
const { data: all } = useAsync(() => null, getAllProjects)

const next = computed(() => {
  const list = all.value ?? []
  const index = list.findIndex(({ slug }) => slug === project.value?.slug)
  return index >= 0 && list.length > 1 ? list[(index + 1) % list.length] : null
})

watch(project, (value) => value && setTitle(value.title))
</script>

<template>
  <article v-if="project">
    <PageHeader :title="project.title" :intro="project.description" :icon="iconForProject(project.slug)" :back="{ to: '/projects', label: 'All projects' }">
      <p v-if="project.dateEpoch" class="mt-3 font-semibold">{{ formatDate(project.dateEpoch) }}</p>
      <p v-if="project.tags?.length" class="mt-1.5 font-semibold">{{ project.tags.join(', ') }}</p>
      <p v-if="project.demo || project.github" class="mt-5 flex flex-wrap gap-3">
        <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener" class="btn">Open it live</a>
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="btn btn-ghost">View source</a>
      </p>
    </PageHeader>
    <div class="bg-panel pb-14 pt-[clamp(5.5rem,6vw,6rem)] md:pt-[clamp(2.5rem,5vw,4.5rem)]">
      <div class="wrap">
        <img v-if="project.image" :src="project.image" :alt="`Screenshot of ${project.title}`" class="mb-12 w-full max-w-176 rounded-md" />
        <MarkdownRenderer :content="project.rawContent ?? ''" :title="project.title" />
        <NextLink v-if="next" :to="`/projects/${next.slug}`" :title="next.title" class="mt-16" />
      </div>
    </div>
  </article>
  <NotFound v-else-if="state === 'ready'" />
  <div v-else class="wrap"><LoadState :state="state" what="this project" /></div>
</template>
