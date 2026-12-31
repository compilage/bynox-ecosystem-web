import { Link } from 'react-router';
import { Brand } from '../components/Header.jsx';
import { COMPILAGE_URL, EMAIL, GITHUB_URL, PLAY_URL, PRIVACY_URL } from '../lib/links.js';
import { switchMotion, useCanMove, useSystemReduced } from '../motion/env.js';
import { ROUTES } from '../routes.js';

const pages = (...paths) =>
  ROUTES.filter(({ path }) => paths.includes(path)).map(({ path, label }) => (
    <Link key={path} to={path}>
      {label}
    </Link>
  ));

export function Footer() {
  const moving = useCanMove();
  const systemReduced = useSystemReduced();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>An offline-first security ecosystem for Android. Your Digital Life. Your Control. Your Rules.</p>
          </div>
          <nav className="footer-col" aria-labelledby="footer-apps">
            <h2 id="footer-apps">Apps</h2>
            {pages('/password-manager', '/authenticator')}
            <a href={PLAY_URL}>Google Play</a>
          </nav>
          <nav className="footer-col" aria-labelledby="footer-learn">
            <h2 id="footer-learn">Learn</h2>
            {pages('/security', '/backups', '/pricing', '/updates')}
          </nav>
          <nav className="footer-col" aria-labelledby="footer-help">
            <h2 id="footer-help">Help and contact</h2>
            {pages('/support')}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={PRIVACY_URL}>App privacy policy</a>
            <a href={COMPILAGE_URL}>Compilage</a>
            <a href={GITHUB_URL}>GitHub</a>
          </nav>
        </div>
        <div className="footer-base">
          <span suppressHydrationWarning>© {new Date().getFullYear()} BYNOX</span>
          <span className="footer-legal">Google Play and Android are trademarks of Google LLC.</span>
          {/* When the system asks for less motion, the site is still already and the switch has nothing to do. */}
          {!systemReduced && (
            <button className="footer-switch" type="button" onClick={() => switchMotion(!moving)}>
              {moving ? 'Turn motion off' : 'Turn motion on'}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
