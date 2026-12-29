<script setup lang="ts">
import { computed } from 'vue'
import { renderInlineMarkdown } from '@/lib/markdown'

const props = defineProps<{
  title?: string
  content?: string
  type?: string
  /** Comma-separated */
  tags?: string
}>()

const labels: Record<string, string> = { warning: 'Warning', important: 'Important', success: 'Good news' }
const heading = computed(() => props.title || labels[props.type ?? ''] || '')
const body = computed(() => renderInlineMarkdown(props.content ?? ''))
</script>

<template>
  <aside class="rounded-md bg-code px-5 py-4">
    <p v-if="heading" class="mb-1 font-bold">{{ heading }}</p>
    <p v-html="body" />
    <p v-if="tags" class="mt-2 text-base">{{ tags.split(',').map((tag) => tag.trim()).join(', ') }}</p>
  </aside>
</template>
