<script setup lang="ts">
defineProps<{ to: string; title: string }>()
</script>

<template>
  <RouterLink :to="to" class="title-link block border-t-4 py-6">
    <span class="font-semibold">Next</span>
    <h3 class="text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold">{{ title }}</h3>
  </RouterLink>
</template>
