import { defineAsyncComponent, type Component } from 'vue'

/**
 * Every component in components/markdown can be used from a post or project by file
 * name, e.g. <Callout title="Note" content="..." />
 */
const modules = import.meta.glob<{ default: Component }>('@/components/markdown/*.vue')

export const markdownComponents: Record<string, Component> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.split('/').pop()!.replace('.vue', ''), defineAsyncComponent(load)])
)

export interface EmbeddedComponent {
  id: string
  component: Component
  props: Record<string, string>
}

/** Swap component tags for placeholder elements to mount them on once the markdown is rendered. */
export function extractComponents(source: string): { content: string; components: EmbeddedComponent[] } {
  const components: EmbeddedComponent[] = []
  const content = source.replace(/<([A-Z]\w*)((?:\s+\w+=(?:"[^"]*"|'[^']*'))*)\s*\/?>/g, (tag, name: string, attributes: string) => {
    const component = markdownComponents[name]
    if (!component) return tag
    const id = `embedded-${components.length}`
    const props = Object.fromEntries(
      [...attributes.matchAll(/(\w+)=(?:"([^"]*)"|'([^']*)')/g)].map(([, key, double, single]) => [key, double ?? single])
    )
    components.push({ id, component, props })
    return `<div data-embedded="${id}"></div>\n\n`
  })
  return { content, components }
}
