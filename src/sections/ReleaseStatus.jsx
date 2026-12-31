import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { Words } from '../components/Words.jsx';
import { PLAY_URL } from '../lib/links.js';

function Card({ icon, ice, name, badge, facts, children, action }) {
  return (
    <div className="dl-card card glass prism hud dim lift reveal">
      <div className="dl-head" style={{ paddingInline: 0, paddingTop: 0 }}>
        <div className="dl-id">
          <span className={ice ? 'card-icon ice' : 'card-icon'}><Icon name={icon} /></span>
          <span>
            <h3>{name}</h3>
            <span className="dl-sub">Android application</span>
          </span>
        </div>
        {badge}
      </div>
      <div className="dl-body" style={{ paddingInline: 0, paddingBottom: 0 }}>
        <div>
          <div className="dl-meta">{facts}</div>
          <p>{children}</p>
        </div>
        <div className="dl-actions">{action}</div>
      </div>
    </div>
  );
}

export function ReleaseStatus() {
  return (
    <section className="section" id="status">
      <div className="wrap">
        <div className="section-head" style={{ maxWidth: '820px', position: 'relative' }}>
          <div className="sec-num" aria-hidden="true">05</div>
          <p className="kicker reveal">Release status</p>
          <h2 className="reveal-w">
            <Words text="One app is out. One is on the way." step={45} />
          </h2>
          <p className="lead reveal">BYNOX Password Manager 3.0.0 is on Google Play. BYNOX Authenticator is still being built and has no release date. Never invented versions, never fake links.</p>
        </div>
        <div className="dl-grid" data-stagger>
          <Card
            icon="vault"
            name="BYNOX Password Manager"
            badge={<span className="badge badge-teal"><Icon name="check" className="icon icon-sm" />Available</span>}
            facts={
              <>
                <span className="chip"><Icon name="package" />Version 3.0.0</span>
                <span className="chip"><Icon name="smartphone" />Android 8.0 or later</span>
                <span className="chip"><Icon name="credit-card" />Free, Premium optional</span>
              </>
            }
            action={
              <>
                <a className="btn btn-primary" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
                <p className="dl-note"><Link to="/updates">What changed in 3.0.0</Link></p>
              </>
            }
          >
            The vault is designed to run entirely on device. This website will never host or proxy vault data.
          </Card>
          <Card
            icon="zap"
            ice
            name="BYNOX Authenticator"
            badge={<span className="badge badge-warn"><Icon name="clock" className="icon icon-sm" />In development</span>}
            facts={
              <>
                <span className="ph"><Icon name="package" />Version — not released</span>
                <span className="ph"><Icon name="clock" />Release date — not set</span>
              </>
            }
            action={
              <>
                <Link className="btn btn-ghost" to="/authenticator"><Icon name="clock" />See its progress</Link>
                <p className="dl-note">You cannot install it yet.</p>
              </>
            }
          >
            Codes are generated on your device. The app will have its own vault and no internet permission.
          </Card>
        </div>
        <div className="notice info reveal" style={{ marginTop: '1.2rem', maxWidth: '820px' }}>
          <Icon name="info" />
          <p>This website is informational only — it does not provide cloud vault access, because there is no cloud vault.</p>
        </div>
      </div>
    </section>
  );
}
