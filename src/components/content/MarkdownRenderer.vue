<script setup lang="ts">
import { createApp, nextTick, onBeforeUnmount, useTemplateRef, watch, type App } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { renderMarkdown } from '@/lib/markdown'
import { extractComponents, type EmbeddedComponent } from '@/lib/markdown-components'

const props = defineProps<{ content: string; title: string }>()

const root = useTemplateRef('root')
const route = useRoute()
const { isDark } = useTheme()
let mounted: App[] = []

function unmountComponents() {
  mounted.forEach((app) => app.unmount())
  mounted = []
}

function mountComponents(components: EmbeddedComponent[]) {
  for (const { id, component, props } of components) {
    const target = root.value?.querySelector(`[data-embedded="${id}"]`)
    if (!target) continue
    const app = createApp(component, props)
    app.mount(target)
    mounted.push(app)
  }
}

async function drawDiagrams() {
  const diagrams = [...(root.value?.querySelectorAll<HTMLElement>('.mermaid') ?? [])]
  if (!diagrams.length) return
  const { default: mermaid } = await import('mermaid')
  for (const diagram of diagrams) {
    // mermaid replaces the source with a drawing, so keep the source to redraw from
    diagram.dataset.source ??= diagram.textContent ?? ''
    diagram.textContent = diagram.dataset.source
    delete diagram.dataset.processed
  }
  mermaid.initialize({ startOnLoad: false, theme: isDark.value ? 'dark' : 'default' })
  await mermaid.run({ nodes: diagrams, suppressErrors: true })
}

watch(
  () => [props.content, props.title],
  async () => {
    unmountComponents()
    const { content, components } = extractComponents(props.content)
    await nextTick()
    if (!root.value) return
    root.value.innerHTML = renderMarkdown(content, props.title)
    mountComponents(components)
    await drawDiagrams()
    if (route.hash) document.getElementById(route.hash.slice(1))?.scrollIntoView()
  },
  { immediate: true }
)

async function copyCode(event: MouseEvent) {
  const button = (event.target as Element).closest<HTMLButtonElement>('.copy')
  const code = button?.closest('.code')?.querySelector('code')?.textContent
  if (!button || code == null) return
  try {
    await navigator.clipboard.writeText(code)
    button.textContent = 'Copied'
  } catch {
    button.textContent = 'Couldn’t copy'
  }
  setTimeout(() => { button.textContent = 'Copy' }, 2000)
}

watch(isDark, drawDiagrams)
onBeforeUnmount(unmountComponents)
</script>

<template>
  <div ref="root" class="prose" @click="copyCode" />
</template>
