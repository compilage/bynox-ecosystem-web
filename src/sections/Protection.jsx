import { Generator } from '../components/Generator.jsx';
import { Icon } from '../components/Icon.jsx';
import { Words } from '../components/Words.jsx';

export function Protection() {
  return (
    <section className="section" id="protection">
      <div className="wrap">
        <div className="section-head" style={{ position: 'relative' }}>
          <div className="sec-num" aria-hidden="true">04</div>
          <p className="kicker reveal">Protection</p>
          <h2 className="reveal-w">
            <Words text="What keeps your data safe." step={45} />
          </h2>
          <p className="lead reveal">Each part works on your phone. You can try the password generator right here.</p>
        </div>
        <div className="bento" data-stagger>
          <div className="tile card glass hud dim lift reveal">
            <span className="card-icon"><Icon name="lock" /></span>
            <h3>Local encryption</h3>
            <p>Passwords, usernames and card numbers are encrypted on your phone. The key that opens them is made there too, and saved only in encrypted form.</p>
          </div>
          <div className="tile card glass hud dim lift reveal">
            <span className="card-icon"><Icon name="cloud-off" /></span>
            <h3>No account</h3>
            <p>There is no BYNOX account to breach, no identity record to leak, no profile to assemble around you.</p>
          </div>
          <div className="tile card glass hud dim lift reveal">
            <span className="card-icon"><Icon name="wifi-off" /></span>
            <h3>Works in airplane mode</h3>
            <p>The vault works with every radio switched off. The app goes online only for purchases, updates, integrity checks, crash reports and a record of app opens.</p>
          </div>
          <div className="tile card glass hud dim lift reveal gen-tile" id="generator">
            <span className="card-icon"><Icon name="wand-sparkles" /></span>
            <h3>Try the password generator</h3>
            <p>It follows the same rules as the generator in the app, and it runs entirely on this page. Nothing is sent anywhere.</p>
            <Generator />
          </div>
          <div className="tile card glass hud dim lift reveal">
            <span className="card-icon"><Icon name="shield-check" /></span>
            <h3>A password only you know</h3>
            <p>Your master password is never stored, and we cannot recover it. Nobody can open the vault for you, and that includes us.</p>
          </div>
          <div className="tile card glass hud dim lift reveal">
            <span className="card-icon"><Icon name="database" /></span>
            <h3>Backups you control</h3>
            <p>Save encrypted backups to a folder you choose, by hand or on a schedule. They go only where you put them.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
