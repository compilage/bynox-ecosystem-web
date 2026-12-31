import { COMPILAGE_URL, EMAIL, GITHUB_URL, NAV, PLAY_URL } from '../lib/links.js'
import { BrandMark } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-lead">
          <p className="brand">
            <BrandMark />
            Bynox
          </p>
          <p>Security apps for Android, built by Compilage.</p>
          <a className="button button-hero" href={PLAY_URL}>
            Get it on Google Play
          </a>
        </div>
        <nav aria-label="Footer">
          <h2>On this page</h2>
          <ul>
            {NAV.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
            <li>
              <a href="#limits">Known limits</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <a href={COMPILAGE_URL}>compilage.com</a>
            </li>
            <li>
              <a href={GITHUB_URL}>GitHub</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="shell footer-note">
        Bynox was previously called Byte Password Manager. Google Play and Android are trademarks of Google LLC.
      </p>
    </footer>
  )
}
