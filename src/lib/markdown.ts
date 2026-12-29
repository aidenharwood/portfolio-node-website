import { Marked, type Tokens } from 'marked'
import hljs from 'highlight.js/lib/common'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import nginx from 'highlight.js/lib/languages/nginx'
import powershell from 'highlight.js/lib/languages/powershell'
import slugify from 'slugify'
import bicep from './highlight.bicep'

hljs.registerLanguage('dockerfile', dockerfile)
hljs.registerLanguage('nginx', nginx)
hljs.registerLanguage('powershell', powershell)
hljs.registerLanguage('bicep', bicep)

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]!)

type Heading = Tokens.Heading & { level?: number }

const marked = new Marked({
  renderer: {
    heading(token) {
      const level = (token as Heading).level ?? token.depth
      const id = slugify(token.text, { lower: true, strict: true })
      return `<h${level} id="${id}">${this.parser.parseInline(token.tokens)}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${level}>`
    },
    code({ text, lang: info = '' }) {
      const [lang = '', ...rest] = info.split(/\s+/)
      if (lang === 'mermaid') return `<pre class="mermaid">${escapeHtml(text)}</pre>`

      const filename = rest.join(' ').match(/(?:filename|title)=(\S+)/)?.[1]
      const code = hljs.getLanguage(lang) ? hljs.highlight(text, { language: lang }).value : escapeHtml(text)
      const caption = filename ? `<figcaption>${escapeHtml(decodeURIComponent(filename))}</figcaption>` : ''
      return `<figure class="code">${caption}<button type="button" class="copy">Copy</button><pre tabindex="0"><code>${code}</code></pre></figure>`
    },
    table(token) {
      // Same as marked's own table, in a wrapper that scrolls on small screens
      const row = (cells: Tokens.TableCell[], tag: 'th' | 'td') =>
        `<tr>${cells.map((cell) => `<${tag}>${this.parser.parseInline(cell.tokens)}</${tag}>`).join('')}</tr>`
      return `<div class="table"><table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map((cells) => row(cells, 'td')).join('')}</tbody></table></div>`
    },
  },
})

/**
 * Render a post or project to HTML. The page already shows the title as its h1, so a
 * repeated title is dropped and the remaining headings start at h2, however they were
 * written.
 */
export function renderMarkdown(source: string, title: string): string {
  const tokens = marked.lexer(source.trim())
  const first = tokens[0]
  if (first?.type === 'heading' && first.text.trim() === title.trim()) tokens.shift()

  const headings = tokens.filter((token): token is Heading => token.type === 'heading')
  const top = Math.min(...headings.map((heading) => heading.depth))
  for (const heading of headings) heading.level = Math.min(heading.depth - top + 2, 6)

  // Some posts underline their headings with a rule, which the design already does with space
  const visible = tokens.filter((token, i) => {
    if (token.type !== 'hr') return true
    const before = tokens.slice(0, i).reverse().find((t) => t.type !== 'space')
    return before?.type !== 'heading'
  })
  return marked.parser(Object.assign(visible, { links: tokens.links }))
}

export const renderInlineMarkdown = (source: string) => marked.parseInline(source) as string
