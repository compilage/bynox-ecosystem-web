import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { Words } from '../components/Words.jsx';

export function Security() {
  return (
    <section className="section" id="security">
      <div className="wrap">
        <div className="section-head" style={{ maxWidth: '820px', position: 'relative' }}>
          <div className="sec-num" aria-hidden="true">04</div>
          <p className="kicker reveal">Security &amp; privacy</p>
          <h2 className="reveal-w">
            <Words text="Security you can reason about." step={45} />
          </h2>
          <p className="lead reveal">No “unhackable”. No “100% secure”. No borrowed badges. Just the architecture, the principles, and the honest limits — stated plainly enough to check.</p>
        </div>
        <div className="yn glass hud dim reveal">
          <div className="yn-col yes">
            <h3><Icon name="shield-check" className="icon icon-lg" />What BYNOX says yes to</h3>
            <ul className="yn-list" data-stagger>
              <li><Icon name="check" />Local-first architecture, on purpose</li>
              <li><Icon name="check" />Your vault staying on your phone</li>
              <li><Icon name="check" />Claims stated plainly enough to verify</li>
              <li><Icon name="check" />Open discussion of limitations</li>
            </ul>
          </div>
          <div className="yn-col no">
            <h3><Icon name="shield-off" className="icon icon-lg" />What it says no to</h3>
            <ul className="yn-list" data-stagger>
              <li><Icon name="x" />Cloud lock-in and remote copies of your vault</li>
              <li><Icon name="x" />Marketing superlatives instead of evidence</li>
              <li><Icon name="x" />Accounts that hold your data hostage</li>
              <li><Icon name="x" />Fear-based upselling</li>
            </ul>
          </div>
        </div>
        <div className="notice reveal" style={{ marginTop: '1.2rem', maxWidth: '820px' }}>
          <Icon name="triangle-alert" />
          <p>No security claim here is a guarantee. Software has limits — BYNOX's promise is that your vault is designed to stay on your device, not that software is perfect. <Link to="/security">Read what is encrypted, and what is not</Link>.</p>
        </div>
      </div>
    </section>
  );
}
