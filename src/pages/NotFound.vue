<script setup lang="ts">
import PageHeader from '@/components/content/PageHeader.vue'
</script>

<template>
  <PageHeader title="Nothing in this corner" intro="That page doesn’t exist, or it has moved." icon="crate">
    <p class="mt-6"><RouterLink to="/" class="btn">Back to the room</RouterLink></p>
  </PageHeader>
</template>
