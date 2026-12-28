<script setup lang="ts">
defineProps<{ state: 'loading' | 'ready' | 'failed'; what: string }>()
</script>

<template>
  <p v-if="state === 'loading'" class="py-10" role="status">Loading {{ what }}…</p>
  <p v-else-if="state === 'failed'" class="py-10" role="alert">
    Couldn’t load {{ what }}. The server might be restarting, so try again in a minute.
  </p>
</template>
