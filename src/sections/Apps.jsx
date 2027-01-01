import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { CodesPhone, VaultPhone } from '../components/Phones.jsx';
import { Words } from '../components/Words.jsx';

const APPS = [
  {
    name: 'Password Manager',
    job: 'Keeps your passwords and cards.',
    facts: ['Works offline', 'Fills in your sign-ins', 'Finds weak passwords'],
    to: '/password-manager',
    look: 'btn-primary',
    phone: <VaultPhone />,
  },
  {
    name: 'Authenticator',
    job: 'Makes your sign-in codes.',
    facts: ['Works offline', 'Adds accounts by QR code', 'Has its own vault'],
    to: '/authenticator',
    look: 'btn-ghost',
    soon: true,
    phone: <CodesPhone />,
  },
];

function App({ name, job, facts, to, look, soon, phone }) {
  return (
    <article className={soon ? 'duo-app soon' : 'duo-app'}>
      <div className="duo-stage seq">
        <div className="duo-turn">{phone}</div>
      </div>
      <div className="duo-copy reveal">
        <p className="duo-state">{soon ? 'In development' : 'Available'}</p>
        <h3>{name}</h3>
        <p className="duo-job">{job}</p>
        <ul className="duo-facts">
          {facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
        <Link className={`btn ${look}`} to={to}>Explore {name}<Icon name="arrow-right" /></Link>
      </div>
    </article>
  );
}

/** Both apps beside each other, each with its real home screen. Everything else is on their own pages. */
export function Apps() {
  return (
    <section className="section" id="apps">
      <div className="wrap">
        <div className="section-head">
          <div className="sec-num" aria-hidden="true">03</div>
          <p className="kicker reveal">The apps</p>
          <h2 className="reveal-w">
            <Words text="Two apps. One clear job each." step={45} />
          </h2>
        </div>
        <div className="duo">
          {APPS.map((app) => <App key={app.name} {...app} />)}
        </div>
        <p className="cs-caption duo-caption"><Icon name="info" />Illustration · sample data</p>
      </div>
    </section>
  );
}
