import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { Words } from '../components/Words.jsx';

export function Security() {
  return (
    <section className="section" id="security">
      <div className="wrap">
        <div className="section-head" style={{ maxWidth: '820px', position: 'relative' }}>
          <div className="sec-num" aria-hidden="true">05</div>
          <p className="kicker reveal">Security &amp; privacy</p>
          <h2 className="reveal-w">
            <Words text="Clear promises. Honest limits." step={45} />
          </h2>
          <p className="lead reveal">No “100% secure” claims. Here is what BYNOX stands for, and what it refuses to do.</p>
        </div>
        <div className="yn sides glass hud dim reveal">
          <div className="yn-col yes">
            <h3><Icon name="shield-check" className="icon icon-lg" />What we do</h3>
            <ul className="yn-list" data-stagger>
              <li><Icon name="check" />Build for your phone first</li>
              <li><Icon name="check" />Keep your vault on your phone</li>
              <li><Icon name="check" />Make claims you can check</li>
              <li><Icon name="check" />Talk openly about limits</li>
            </ul>
          </div>
          <div className="yn-col no">
            <h3><Icon name="shield-off" className="icon icon-lg" />What we refuse</h3>
            <ul className="yn-list" data-stagger>
              <li><Icon name="x" />Remote copies of your vault</li>
              <li><Icon name="x" />Big words without evidence</li>
              <li><Icon name="x" />Accounts that hold your data hostage</li>
              <li><Icon name="x" />Selling through fear</li>
            </ul>
          </div>
        </div>
        <div className="notice reveal" style={{ marginTop: '1.2rem', maxWidth: '820px' }}>
          <Icon name="triangle-alert" />
          <p>No software is perfect. BYNOX is designed to keep your vault on your device, and that is not a guarantee against every attack. <Link to="/security">See what is encrypted, and what is not</Link>.</p>
        </div>
      </div>
    </section>
  );
}
