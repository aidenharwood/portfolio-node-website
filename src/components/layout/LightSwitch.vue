<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="!isDark"
    class="flex min-h-11 items-center gap-2.5 font-semibold"
    @click="toggleTheme"
  >
    Lights
    <span class="relative h-9 w-6.5 rounded bg-ink">
      <span
        class="absolute inset-x-1 top-1 h-3.5 rounded-xs bg-ground transition-transform duration-150"
        :class="{ 'translate-y-3.5': isDark }"
      />
    </span>
  </button>
</template>
