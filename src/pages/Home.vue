<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import FeaturedProject from '@/components/content/FeaturedProject.vue'
import LoadState from '@/components/content/LoadState.vue'
import PostList from '@/components/content/PostList.vue'
import ProjectGrid from '@/components/content/ProjectGrid.vue'
import RoomIcon from '@/components/room/RoomIcon.vue'
import RoomScene from '@/components/room/RoomScene.vue'
import { useAsync } from '@/composables/useAsync'
import { useClusterStatus } from '@/composables/useClusterStatus'
import { getAllPosts } from '@/lib/blog'
import { getAllProjects } from '@/lib/projects'
import type { ObjectId } from '@/room/models'
import { roomObjects } from '@/room/objects'

const selected = ref<ObjectId>('telly')
const object = computed(() => roomObjects.find(({ id }) => id === selected.value)!)

const { data: projects, state: projectState } = useAsync(() => null, getAllProjects)
const { data: posts, state: postState } = useAsync(() => null, getAllPosts)
const lead = computed(() => projects.value?.find((project) => project.featured))
const others = computed(() => projects.value?.filter((project) => project !== lead.value) ?? [])

const { summary, refresh } = useClusterStatus()
onMounted(refresh)
</script>

<template>
  <section class="wrap grid items-center gap-x-10 pb-8 pt-2 md:min-h-[min(calc(100vh-4rem),51rem)] md:grid-cols-[minmax(0,0.66fr)_minmax(0,1fr)]">
    <div class="max-md:order-last">
      <h1 class="text-[clamp(2.875rem,6.2vw,5.5rem)] leading-[0.92] tracking-tight">Aiden Harwood</h1>
      <p class="mt-5 max-w-[27em] text-[clamp(1.125rem,1.6vw,1.375rem)] font-medium">
        DevOps engineer. This is the homelab hosting the website you’re looking at. Have a poke around.
      </p>

      <!-- On small screens the room has no labels, so its objects are listed here -->
      <div class="mt-5 flex flex-wrap gap-2 min-[821px]:hidden">
        <button
          v-for="{ id, name } in roomObjects"
          :key="id"
          type="button"
          class="min-h-11 rounded-md border-2 border-ink px-3.5 text-[0.9375rem] font-semibold aria-pressed:bg-ink aria-pressed:text-ground"
          :aria-pressed="id === selected"
          @click="selected = id"
        >
          {{ name }}
        </button>
      </div>

      <div class="mt-7 flex min-h-57 max-w-lg flex-col items-start rounded-md bg-panel px-6 pb-6 pt-5 max-md:mt-4 max-md:max-w-none" aria-live="polite">
        <h2 class="text-[1.625rem]">{{ object.title }}</h2>
        <p class="mb-4 mt-2">
          {{ object.text }}
          <template v-if="object.id === 'server'">{{ summary }}</template>
        </p>
        <p class="mt-auto flex flex-wrap gap-3">
          <RouterLink :to="object.to" class="btn">{{ object.action }}</RouterLink>
          <RouterLink v-if="object.also" :to="object.also.to" class="btn btn-ghost">{{ object.also.action }}</RouterLink>
        </p>
      </div>
    </div>
    <RoomScene v-model="selected" class="max-md:-mx-3.5 max-md:w-[calc(100%+1.75rem)]" />
  </section>

  <FeaturedProject v-if="lead" :project="lead" />

  <section class="band">
    <div class="wrap">
      <h2 class="section-title mb-5">Also in the room</h2>
      <LoadState :state="projectState" what="projects" />
      <ProjectGrid :projects="others" />
    </div>
  </section>

  <section class="band on-dark bg-teal text-cream">
    <div class="wrap grid gap-x-20 gap-y-6 md:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)]">
      <div>
        <h2 class="section-title">On the bookshelf</h2>
        <p class="mt-3.5 max-w-[22em] text-lg">Notes on Bicep, Azure and running a cluster at home.</p>
        <div class="mt-8 h-72 w-48 max-md:hidden"><RoomIcon icon="books" /></div>
      </div>
      <div>
        <LoadState :state="postState" what="posts" />
        <PostList :posts="posts ?? []" class="md:-mt-4" />
      </div>
    </div>
  </section>
</template>
