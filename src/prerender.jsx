// Turns a page into HTML at build time. scripts/prerender.js calls it for every route.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'
import Authenticator from './pages/Authenticator.jsx'
import Backups from './pages/Backups.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import PasswordManager from './pages/PasswordManager.jsx'
import Pricing from './pages/Pricing.jsx'
import Privacy from './pages/Privacy.jsx'
import Security from './pages/Security.jsx'
import Support from './pages/Support.jsx'
import Terms from './pages/Terms.jsx'
import Updates from './pages/Updates.jsx'

const pages = {
  '/': Home,
  '/password-manager': PasswordManager,
  '/authenticator': Authenticator,
  '/security': Security,
  '/backups': Backups,
  '/pricing': Pricing,
  '/updates': Updates,
  '/support': Support,
  '/privacy': Privacy,
  '/terms': Terms,
  '*': NotFound,
}

export const render = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <App pages={pages} />
    </StaticRouter>,
  )
