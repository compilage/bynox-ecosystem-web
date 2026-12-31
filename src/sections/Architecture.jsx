import { Icon } from '../components/Icon.jsx';
import { Words } from '../components/Words.jsx';

export function Architecture() {
  return (
    <section className="section" id="offline">
      <div className="wrap">
        <div className="section-head" style={{ maxWidth: '820px', position: 'relative' }}>
          <div className="sec-num" aria-hidden="true">02</div>
          <p className="kicker reveal">The architecture</p>
          <h2 className="reveal-w">
            <Words text="The tether, cut." step={45} />
          </h2>
          <p className="lead reveal">Your vault lives on your device. The cloud sync you would expect from other tools isn't just switched off — it was never built. That is the whole trick: there is no server holding your vault, no synced copy to expose, no account to lose.</p>
        </div>
        <div className="tether glass prism hud dim reveal">
          <div className="tether-grid">
            <div className="th-node solid">
              <span className="card-icon"><Icon name="smartphone" /></span>
              <h3>Your device</h3>
              <p>Where your vault lives, opens and locks.</p>
            </div>
            <div className="th-link seq">
              <svg viewBox="0 0 120 44" aria-hidden="true"><path className="flow" d="M0 22 H120" /></svg>
              <span className="th-tag on">local only</span>
            </div>
            <div className="th-node solid">
              <span className="card-icon"><Icon name="vault" /></span>
              <h3>BYNOX core</h3>
              <p>Passwords, usernames and card numbers are encrypted on your phone.</p>
            </div>
            <div className="th-link cut seq">
              <svg viewBox="0 0 120 44" aria-hidden="true"><path className="sev-line a" d="M0 22 H65" /><path className="sev-line b" d="M65 22 H120" /></svg>
              <span className="th-x"><Icon name="x" /></span>
              <span className="th-tag off">never built</span>
            </div>
            <div className="th-node cloud">
              <span className="card-icon"><Icon name="cloud-off" /></span>
              <h3>Cloud sync</h3>
              <p>Not disabled. Not deferred. Not part of the design.</p>
            </div>
          </div>
          <div className="tether-foot">
            <span className="chip"><Icon name="wifi-off" />Vault works in airplane mode</span>
            <span className="chip"><Icon name="user-round" />No account required</span>
            <span className="chip"><Icon name="database" />Backups you control</span>
          </div>
        </div>
      </div>
    </section>
  );
}
