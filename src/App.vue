<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
</script>

<template>
  <a href="#main" class="absolute -left-[999px] z-50 bg-ink px-4 py-2 text-ground focus:left-3 focus:top-3">Skip to content</a>
  <SiteHeader />
  <!-- A screen tall even while a page loads, so the footer never flashes up and jumps away -->
  <main id="main" tabindex="-1" class="min-h-screen outline-none">
    <RouterView />
  </main>
  <SiteFooter />
</template>
