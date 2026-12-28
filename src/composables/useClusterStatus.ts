import { computed, ref } from 'vue'
import { getAppStatuses, type AppStatus } from '@/lib/argocd'

const apps = ref<AppStatus[]>([])
const state = ref<'loading' | 'ready' | 'failed'>('loading')

async function refresh() {
  try {
    apps.value = await getAppStatuses()
    state.value = 'ready'
  } catch (error) {
    console.error('Could not read cluster status:', error)
    if (!apps.value.length) state.value = 'failed'
  }
}

const summary = computed(() => {
  if (state.value !== 'ready' || !apps.value.length) return ''
  const healthy = apps.value.filter((app) => app.health === 'Healthy').length
  return healthy === apps.value.length
    ? `All ${healthy} apps are healthy.`
    : `${healthy} of ${apps.value.length} apps are healthy.`
})

/** What Argo CD says about the cluster right now, shared by every component that asks. */
export function useClusterStatus() {
  return { apps, state, summary, refresh }
}
