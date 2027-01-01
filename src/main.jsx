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
import App from './App.jsx'
import { followSystemTheme } from './motion/theme.js'
import { rememberPlaces } from './motion/usePlace.js'
import { routeFor } from './routes.js'

// Keep in step with src/prerender.jsx.
const pages = {
  '/': lazy(() => import('./pages/Home.jsx')),
  '/password-manager': lazy(() => import('./pages/PasswordManager.jsx')),
  '/authenticator': lazy(() => import('./pages/Authenticator.jsx')),
  '/security': lazy(() => import('./pages/Security.jsx')),
  '/backups': lazy(() => import('./pages/Backups.jsx')),
  '/pricing': lazy(() => import('./pages/Pricing.jsx')),
  '/updates': lazy(() => import('./pages/Updates.jsx')),
  '/support': lazy(() => import('./pages/Support.jsx')),
  '*': lazy(() => import('./pages/NotFound.jsx')),
}

// index.html shows everything if this script never arrives. It did.
clearTimeout(window.revealTimer)
followSystemTheme()
rememberPlaces()

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App pages={pages} />
    </BrowserRouter>
  </StrictMode>
)

// The build puts finished HTML in each page. Reuse it, unless it is missing (the dev server) or belongs to
// another page (hosts that answer every address with the home page).
if (root.dataset.page === routeFor(location.pathname).path) hydrateRoot(root, app)
else createRoot(root).render(app)
