<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import LoadState from '@/components/content/LoadState.vue'
import MarkdownRenderer from '@/components/content/MarkdownRenderer.vue'
import NextLink from '@/components/content/NextLink.vue'
import PageHeader from '@/components/content/PageHeader.vue'
import { useAsync } from '@/composables/useAsync'
import { fetchPost, getAllPosts } from '@/lib/blog'
import { formatDate, getReadTime } from '@/lib/utils'
import { setTitle } from '@/router'
import NotFound from './NotFound.vue'

const route = useRoute()
const { data: post, state } = useAsync(() => route.params.slug as string, fetchPost)
const { data: all } = useAsync(() => null, getAllPosts)

const next = computed(() => {
  const list = all.value ?? []
  const index = list.findIndex(({ slug }) => slug === post.value?.slug)
  return index >= 0 && list.length > 1 ? list[(index + 1) % list.length] : null
})

watch(post, (value) => value && setTitle(value.title))
</script>

<template>
  <article v-if="post">
    <PageHeader :title="post.title" :intro="post.excerpt" icon="books" :back="{ to: '/blog', label: 'Back to the bookshelf' }">
      <p class="mt-3 font-semibold">
        <template v-if="post.dateEpoch">{{ formatDate(post.dateEpoch) }}, </template>{{ getReadTime(post.rawContent ?? '') }} min read
      </p>
    </PageHeader>
    <div class="bg-panel pb-14 pt-[clamp(5.5rem,6vw,6rem)] md:pt-[clamp(2.5rem,5vw,4.5rem)]">
      <div class="wrap">
        <MarkdownRenderer :content="post.rawContent ?? ''" :title="post.title" />
        <NextLink v-if="next" :to="`/blog/${next.slug}`" :title="next.title" class="mt-16" />
      </div>
    </div>
  </article>
  <NotFound v-else-if="state === 'ready'" />
  <div v-else class="wrap"><LoadState :state="state" what="this post" /></div>
</template>
