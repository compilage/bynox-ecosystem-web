import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { CodesStage } from '../components/Phones.jsx';

export function Authenticator() {
  return (
    <section className="section-tight" id="authenticator">
      <div className="wrap">
        <div className="showcase glass prism hud reveal flip ice">
          <div className="showcase-copy">
            <div className="badges">
              <span className="badge badge-ice"><Icon name="zap" className="icon icon-sm" />BYNOX Authenticator</span>
              <span className="badge badge-warn"><Icon name="clock" className="icon icon-sm" />In development</span>
            </div>
            <h3>A second lock, on your device.</h3>
            <p>A separate Android application for the sign-in codes that protect your online accounts. It is still being built, so you cannot install it yet. These parts already work in development:</p>
            <ul className="showcase-feats" data-stagger>
              <li><Icon name="check" />Verification codes generated on device</li>
              <li><Icon name="check" />Its own encrypted vault, separate from your passwords</li>
              <li><Icon name="check" />Copied codes cleared after 60 seconds, where Android allows it</li>
              <li><Icon name="check" />No internet permission at all</li>
            </ul>
            <div className="showcase-actions">
              <Link className="btn btn-ghost" to="/authenticator"><Icon name="clock" />See its progress</Link>
            </div>
          </div>
          <CodesStage />
        </div>
      </div>
    </section>
  );
}
