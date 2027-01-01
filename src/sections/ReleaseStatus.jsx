import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { Words } from '../components/Words.jsx';
import { BUILT, LEFT } from '../content/authenticator.js';
import { PLAY_URL } from '../lib/links.js';

const STEPS = [...BUILT, ...LEFT];

/** One mark for each part of the work. The same line for both apps, so their places can be compared. */
function Track({ done }) {
  return (
    <div className="run-track" aria-hidden="true">
      {STEPS.map((step, i) => (
        <i key={step} className={i < done ? 'on' : i === done ? 'now' : undefined} style={{ '--i': i }}></i>
      ))}
    </div>
  );
}

function Run({ soon, state, name, note, done, children }) {
  return (
    <div className={soon ? 'run soon seq' : 'run seq'}>
      <div className="run-app">
        <p className="run-state">{state}</p>
        <h3>{name}</h3>
        <p className="run-note">{note}</p>
      </div>
      <Track done={done} />
      <div className="run-end">{children}</div>
    </div>
  );
}

/** Two lines on one scale: the first has arrived, the second is on its way. */
export function ReleaseStatus() {
  return (
    <section className="section" id="status">
      <div className="wrap">
        <div className="section-head">
          <div className="sec-num" aria-hidden="true">06</div>
          <p className="kicker reveal">Availability</p>
          <h2 className="reveal-w">
            <Words text="One app is ready. One is on the way." step={45} />
          </h2>
        </div>
        <div className="runs reveal">
          <Run state="Available" name="Password Manager" note="Version 3.0.0 · Android 8.0 or later" done={STEPS.length}>
            <a className="btn btn-primary" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
          </Run>
          <Run soon state="In development" name="Authenticator" note="No release date yet" done={BUILT.length}>
            <Link className="btn btn-ghost" to="/authenticator#progress">See what is left<Icon name="arrow-right" /></Link>
          </Run>
        </div>
      </div>
    </section>
  );
}
