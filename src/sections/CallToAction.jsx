import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { PLAY_URL } from '../lib/links.js';

export function CallToAction() {
  return (
    <section className="section-tight">
      <div className="wrap">
        <div className="cta-banner glass prism hud reveal">
          <h2>Take control of your passwords.</h2>
          <p>Free on Google Play for Android 8.0 or later. No account needed.</p>
          <div className="cta-actions">
            <a className="btn btn-primary btn-lg" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
            <Link className="btn btn-ghost btn-lg" to="/pricing"><Icon name="credit-card" />Compare Free and Premium</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
