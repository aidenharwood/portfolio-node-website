import { onScopeDispose, ref, shallowRef, watch, type WatchSource } from 'vue'

/** Load data now and again whenever `source` changes, ignoring answers that arrive too late. */
export function useAsync<S, T>(source: WatchSource<S>, load: (value: S) => Promise<T>) {
  const data = shallowRef<T>()
  const state = ref<'loading' | 'ready' | 'failed'>('loading')
  let current = 0

  watch(source, async (value) => {
    const request = ++current
    state.value = 'loading'
    try {
      const result = await load(value)
      if (request !== current) return
      data.value = result
      state.value = 'ready'
    } catch (error) {
      if (request !== current) return
      console.error(error)
      state.value = 'failed'
    }
  }, { immediate: true })
  onScopeDispose(() => current++)

  return { data, state }
}
