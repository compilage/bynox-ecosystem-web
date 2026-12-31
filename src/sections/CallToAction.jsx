import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PLAY_URL } from '../lib/links.js';

export function CallToAction() {
  return (
    <section className="section-tight">
      <div className="wrap">
        <div className="cta-banner glass prism hud reveal">
          <h2>A quieter way to protect your digital life.</h2>
          <p>One philosophy behind every BYNOX app: your vault lives on your device, under your control.</p>
          <div className="cta-actions">
            <a className="btn btn-primary btn-lg" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
            <Link className="btn btn-ghost btn-lg" to="/pricing"><Icon name="credit-card" />Compare Free and Premium</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
