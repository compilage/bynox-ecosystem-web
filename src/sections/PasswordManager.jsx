import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { VaultStage } from '../components/Phones.jsx';
import { PLAY_URL } from '../lib/links.js';

export function PasswordManager() {
  return (
    <section className="section-tight" id="vault">
      <div className="wrap">
        <div className="showcase glass prism hud reveal">
          <div className="showcase-copy">
            <span className="badge badge-teal"><Icon name="vault" className="icon icon-sm" />BYNOX Password Manager</span>
            <h3>One vault for passwords and cards. No cloud sync.</h3>
            <p>An offline-first Android application for your logins and payment cards. Passwords, usernames and card numbers are encrypted on your phone. Your master password is never stored, and we cannot recover it.</p>
            <ul className="showcase-feats" data-stagger>
              <li><Icon name="check" />No cloud sync — backups go only where you put them</li>
              <li><Icon name="check" />Organized your way — logins, cards, folders, favorites</li>
              <li><Icon name="check" />Autofill — sign in without typing</li>
              <li><Icon name="check" />Search that works fully offline</li>
            </ul>
            <div className="showcase-actions">
              <a className="btn btn-primary" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
              <Link className="btn btn-ghost" to="/password-manager"><Icon name="layers" />See every feature</Link>
            </div>
          </div>
          <VaultStage />
        </div>
      </div>
    </section>
  );
}
