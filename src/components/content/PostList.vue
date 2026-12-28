<script setup lang="ts">
import type { BlogPostMeta } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

defineProps<{ posts: BlogPostMeta[] }>()
</script>

<template>
  <ol>
    <li v-for="post in posts" :key="post.slug" class="border-t-2 border-current/30 first:border-0">
      <RouterLink :to="`/blog/${post.slug}`" class="title-link block py-5">
        <h3 class="text-2xl font-semibold">{{ post.title }}</h3>
        <p class="mt-1">{{ post.excerpt }}</p>
        <p v-if="post.dateEpoch" class="mt-1.5 text-[0.9375rem]">{{ formatDate(post.dateEpoch) }}</p>
      </RouterLink>
    </li>
  </ol>
</template>
