// Runs after the two Vite builds. Writes dist/<page>/index.html for every route, plus 404.html, each with
// its own title, description, link preview and finished HTML, so text and links show before any JavaScript
// loads. Also writes sitemap.xml and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { render } from '../dist-ssr/prerender.js'
import { NOT_FOUND, ROUTES, SITE } from '../src/routes.js'

const DIST = 'dist'
const manifest = JSON.parse(fs.readFileSync(path.join(DIST, '.vite/manifest.json'), 'utf8'))
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')

const fonts = fs.readdirSync(path.join(DIST, 'assets')).filter((name) => /^(space-grotesk|instrument-sans).*woff2$/.test(name))
if (fonts.length !== 2) throw new Error('A main font is missing from the build, so it cannot be preloaded.')
const preloads = fonts.map((name) => `\n    <link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`)

/** The page's own script and everything it imports, so they load together with the main script. */
function scripts(name, found = new Set()) {
  const chunk = manifest[name]
  if (!chunk || chunk.isEntry || found.has(chunk.file)) return found
  found.add(chunk.file)
  chunk.imports?.forEach((next) => scripts(next, found))
  return found
}

// The host serves each page with a slash at the end, so that is the one address to share and index.
const address = (route) => SITE + (route === '/' ? '/' : `${route}/`)
const PREVIEW = '/link-preview.jpg'
if (!fs.existsSync(path.join(DIST, PREVIEW))) throw new Error('The link preview image is missing from public/.')

/** What apps such as WhatsApp, LinkedIn and X show when someone shares a page. */
function sharing({ path: route, title, description }) {
  if (route === '*') return '<meta name="robots" content="noindex" />'
  const tags = {
    'og:type': 'website',
    'og:site_name': 'BYNOX',
    'og:title': title,
    'og:description': description,
    'og:url': address(route),
    'og:image': SITE + PREVIEW,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': 'BYNOX. Your Data. Your Control.',
  }
  return [
    `<link rel="canonical" href="${address(route)}" />`,
    ...Object.entries(tags).map(([name, content]) => `<meta property="${name}" content="${escape(content)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ')
}

const template = fs
  .readFileSync(path.join(DIST, 'index.html'), 'utf8')
  .replace('</title>', `</title>${preloads.join('')}`)

for (const entry of [...ROUTES, NOT_FOUND]) {
  const { path: route, title, description, page } = entry
  const files = [...scripts(`src/pages/${page}.jsx`)]
  if (!files.length) throw new Error(`No script found for ${route}.`)
  const html = template
    .replace('</head>', `${files.map((file) => `  <link rel="modulepreload" crossorigin href="/${file}" />\n  `).join('')}  ${sharing(entry)}\n  </head>`)
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*/, (_, start) => start + escape(description))
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${route}">${render(route === '*' ? '/404' : route)}</div>`)
  const file = path.join(DIST, route === '*' ? '404.html' : path.join(route, 'index.html'))
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
}

const urls = ROUTES.map(({ path: route }) => `  <url><loc>${address(route)}</loc></url>`)
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`)
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

fs.rmSync('dist-ssr', { recursive: true })
fs.rmSync(path.join(DIST, '.vite'), { recursive: true })
console.log(`Prerendered ${ROUTES.length + 1} pages.`)
