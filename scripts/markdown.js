// Turns the finished HTML of a page into Markdown for AI assistants. It reads only what React's renderToString
// writes, which always closes its tags and escapes its text, so it is not a converter for HTML from elsewhere.

const VOID = new Set(['br', 'hr', 'img', 'input'])
const SKIP_TAGS = new Set(['svg', 'nav', 'aside', 'input', 'label', 'script', 'style'])
// Decoration, controls and live samples: they say nothing without the page around them.
const SKIP_CLASSES = new Set(['kicker', 'float-chip', 'th-link', 'cs-caption', 'search', 'visually-hidden'])
const INLINE = new Set(['a', 'b', 'strong', 'em', 'i', 'span', 'time', 'br', 'code', 'button'])

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'" }
const decode = (text) => text.replace(/&(amp|lt|gt|quot|#x27);/g, (_, name) => ENTITIES[name])
// No space stays between a link or bold text and the mark after it.
const tidy = (text) => text.replace(/\s+/g, ' ').replace(/(\)|\*\*) ([.,;:!?])/g, '$1$2').trim()

function parse(html) {
  const root = { tag: 'root', attrs: {}, children: [] }
  const open = [root]
  for (const [, comment, close, tag, attrs, text] of html.matchAll(/(<!--.*?-->)|<\/([\w-]+)>|<([\w-]+)([^>]*)>|([^<]+)/gs)) {
    const parent = open.at(-1)
    if (comment) continue
    if (text) parent.children.push(decode(text))
    else if (close) {
      if (parent.tag !== close) throw new Error(`Cannot read the page: <${parent.tag}> was closed by </${close}>.`)
      open.pop()
    } else {
      const node = { tag, attrs: {}, children: [] }
      for (const [, name, value = ''] of attrs.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) node.attrs[name] = decode(value)
      parent.children.push(node)
      if (!VOID.has(tag) && !attrs.endsWith('/')) open.push(node)
    }
  }
  if (open.length > 1) throw new Error(`Cannot read the page: <${open.at(-1).tag}> was never closed.`)
  return root
}

const find = (node, tag) =>
  node.children?.flatMap((child) => (child.tag === tag ? [child] : find(child, tag))) ?? []

const skipped = ({ tag, attrs }) =>
  SKIP_TAGS.has(tag) ||
  attrs['aria-hidden'] === 'true' ||
  (attrs.class ?? '').split(' ').some((name) => SKIP_CLASSES.has(name))

/** `link` turns an address from the page into a full one. */
export function toMarkdown(html, link) {
  const main = find(parse(html), 'main')[0]
  if (!main) throw new Error('The page has no <main>.')

  const inline = (node) => {
    if (typeof node === 'string') return node
    if (skipped(node)) return ''
    const text = node.children.map(inline).join('')
    if (node.tag === 'br') return ' '
    if (node.tag === 'a') return `[${tidy(text)}](${link(node.attrs.href)}) `
    if (node.tag === 'b' || node.tag === 'strong') return `**${tidy(text)}** `
    return INLINE.has(node.tag) ? text : ` ${text} `
  }
  const line = (node) => tidy(inline(node))

  /** A list item or a fact: its heading in bold, then the rest. */
  const item = (node) => {
    const [first, ...rest] = node.children.filter((child) => typeof child === 'string' || !skipped(child))
    const titled = rest.length && ['h3', 'dt', 'button'].includes(first.tag)
    return titled ? `**${line(first)}**: ${tidy(rest.map(inline).join(' '))}` : line(node)
  }

  const table = (node) => {
    const [head, ...rows] = find(node, 'tr').map((row) => `| ${row.children.map(line).join(' | ')} |`)
    return [head, head.replace(/[^|]+/g, ' --- '), ...rows].join('\n')
  }

  const blocks = (node) => {
    const found = []
    let run = []
    const endRun = () => {
      // Labels and buttons in a row get a dot between them. Inside a sentence they do not.
      const sentence = run.some((part) => typeof part === 'string')
      const text = sentence ? line({ tag: 'span', attrs: {}, children: run }) : run.map(line).filter(Boolean).join(' · ')
      if (text) found.push(text)
      run = []
    }
    for (const child of node.children) {
      if (typeof child === 'string' || (INLINE.has(child.tag) && !find(child, 'h3').length)) {
        // A button outside a list only works on the page itself.
        if (child.tag !== 'button') run.push(child)
        continue
      }
      endRun()
      if (skipped(child)) continue
      const { tag, attrs, children } = child
      if (attrs.role === 'img') found.push(`*Picture: ${attrs['aria-label']}*`)
      else if (/^h[1-6]$/.test(tag)) found.push(`${'#'.repeat(tag[1])} ${line(child)}`)
      else if (tag === 'p') found.push(line(child))
      else if (tag === 'img') found.push(`![${attrs.alt}](${link(attrs.src)})`)
      else if (tag === 'table') found.push(table(child))
      else if (tag === 'dl') found.push(children.map((row) => `- ${item(row)}`).join('\n'))
      else if (tag === 'details') found.push(`### ${line(children[0])}`, ...children.slice(1).map(line))
      else if ((tag === 'ul' || tag === 'ol') && !find(child, 'img').length)
        found.push(children.map((row, i) => `${tag === 'ol' ? `${i + 1}.` : '-'} ${item(row)}`).join('\n'))
      else found.push(...blocks(child))
    }
    endRun()
    return found.filter(Boolean)
  }

  return blocks(main).join('\n\n')
}
