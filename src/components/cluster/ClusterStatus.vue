<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { useClusterStatus } from '@/composables/useClusterStatus'

const { apps, state, summary, refresh } = useClusterStatus()

const dots: Record<string, string> = {
  Healthy: 'bg-[#22a35a]',
  Progressing: 'bg-glow motion-safe:animate-pulse',
  Degraded: 'bg-[#e5383b]',
  Missing: 'bg-[#e5383b]',
}

let timer: ReturnType<typeof setInterval>
onMounted(() => {
  refresh()
  timer = setInterval(() => document.hidden || refresh(), 30_000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="rounded-md bg-panel px-7 py-6 text-ink">
    <h3 class="text-2xl">Live cluster status</h3>
    <p class="mt-1" aria-live="polite">
      <template v-if="state === 'loading'">Asking Argo CD…</template>
      <template v-else-if="state === 'failed'">Argo CD isn’t answering right now.</template>
      <template v-else>{{ summary }}</template>
    </p>
    <ul v-if="apps.length" class="mt-4">
      <li v-for="app in apps" :key="app.name" class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-t border-rule py-2.5 sm:grid-cols-[minmax(0,1fr)_auto_5.5rem]">
        <a :href="app.url" target="_blank" rel="noopener" class="link truncate">{{ app.name }}</a>
        <span class="flex items-center gap-2"><span class="size-3 rounded-full" :class="dots[app.health] ?? 'bg-ink/40'" />{{ app.health }}</span>
        <span class="text-right font-mono text-sm max-sm:hidden">{{ app.revision }}</span>
      </li>
    </ul>
  </div>
</template>
