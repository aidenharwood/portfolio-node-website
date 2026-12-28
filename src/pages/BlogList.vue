<script setup lang="ts">
import LoadState from '@/components/content/LoadState.vue'
import PageHeader from '@/components/content/PageHeader.vue'
import PostList from '@/components/content/PostList.vue'
import { useAsync } from '@/composables/useAsync'
import { getAllPosts } from '@/lib/blog'

const { data: posts, state } = useAsync(() => null, getAllPosts)
</script>

<template>
  <PageHeader title="Writing" intro="Notes on Bicep, Azure and running a cluster at home." icon="books" />
  <section class="band min-h-[50vh] bg-panel">
    <div class="wrap">
      <h2 class="sr-only">All posts</h2>
      <LoadState :state="state" what="posts" />
      <PostList :posts="posts ?? []" class="max-w-4xl" />
    </div>
  </section>
</template>
