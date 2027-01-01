import { lazy, StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/00-fonts.css'
import './styles/01-tokens.css'
import './styles/02-chrome.css'
import './styles/03-hero.css'
import './styles/04-sections.css'
import './styles/05-motion.css'
import './styles/06-motion-plus.css'
import './styles/07-refinements.css'
import './styles/08-pages.css'
import './styles/09-showcase.css'
import './styles/10-art.css'
import './styles/11-blocks.css'
import App from './App.jsx'
import { followSystemTheme } from './motion/theme.js'
import { rememberPlaces } from './motion/usePlace.js'
import { routeFor } from './routes.js'

// Keep in step with src/prerender.jsx.
const loaders = {
  '/': () => import('./pages/Home.jsx'),
  '/password-manager': () => import('./pages/PasswordManager.jsx'),
  '/authenticator': () => import('./pages/Authenticator.jsx'),
  '/security': () => import('./pages/Security.jsx'),
  '/backups': () => import('./pages/Backups.jsx'),
  '/pricing': () => import('./pages/Pricing.jsx'),
  '/updates': () => import('./pages/Updates.jsx'),
  '/support': () => import('./pages/Support.jsx'),
  '/privacy': () => import('./pages/Privacy.jsx'),
  '/terms': () => import('./pages/Terms.jsx'),
  '*': () => import('./pages/NotFound.jsx'),
}

const pages = Object.fromEntries(Object.entries(loaders).map(([path, load]) => [path, lazy(load)]))

// index.html shows everything if this script never arrives. It did.
clearTimeout(window.revealTimer)
followSystemTheme()
rememberPlaces()

const root = document.getElementById('root')
const { path } = routeFor(location.pathname)

function start() {
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App pages={pages} />
      </BrowserRouter>
    </StrictMode>
  )
  // The build puts finished HTML in each page. Reuse it, unless it is missing (the dev server) or belongs to
  // another page (hosts that answer every address with the home page).
  if (root.dataset.page === path) hydrateRoot(root, app)
  else createRoot(root).render(app)
}

// The first page is ready before the site starts, so it never gives way to an empty one.
// If it cannot load, the lazy version above tries again.
loaders[path]()
  .then((page) => { pages[path] = page.default })
  .catch(() => {})
  .then(start)
