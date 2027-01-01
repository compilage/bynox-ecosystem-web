import { Link } from 'react-router';
import { Combination } from '../art/Combination.jsx';
import autofill from '../assets/screens/autofill.webp';
import languages from '../assets/screens/languages.webp';
import pin from '../assets/screens/pin.webp';
import { Toolbench } from '../blocks/Toolbench.jsx';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Details, Questions, Section, Steps, Table } from '../components/Parts.jsx';
import { PhoneStage, VaultPhone } from '../components/Phones.jsx';
import { PLANS } from '../content/plans.js';
import { QUESTIONS } from '../content/questions.js';
import { PLAY_URL } from '../lib/links.js';

const MAIN = [
  {
    icon: 'lock',
    title: 'Passwords',
    text: 'Username, password, website, app and nickname for each login. The last three passwords are kept, encrypted. Trashed items can be restored.',
  },
  {
    icon: 'credit-card',
    title: 'Payment cards',
    text: 'Number, expiry, CVV and holder name, with the card PIN if you want it there. Every one of those fields is encrypted.',
  },
  {
    icon: 'zap',
    title: 'Autofill',
    text: 'Fills logins in apps and browsers, and offers to save new ones. It warns you before using a login saved for another site.',
  },
];

const MORE = [
  ['Generator', 'Random passwords of 4 to 64 characters, or passphrases of 4 to 20 words from a list of 7,776.'],
  ['Security Center', 'Finds weak, reused and old passwords and scores the vault from 0 to 100. Every check runs on the phone.'],
  ['Unlocking', 'Master password, a PIN of 6 to 16 digits, or fingerprint and face (Premium). Five wrong PINs turn the PIN off.'],
  ['Auto-lock', 'From 10 seconds to 1 hour, or never. The default is 5 minutes without use.'],
  ['Search', 'Finds items, folders and settings as you type, also in Devanagari, Chinese, Japanese and Korean.'],
  ['Activity', 'A record of unlocks, failed attempts, copying, autofill use and setting changes, kept for 14, 30 or 90 days. It never stores passwords.'],
];

const START = [
  ['Install it from Google Play', 'It needs Android 8.0 or later. There is no BYNOX account and no sign-up.'],
  ['Create a master password', 'At least 6 characters; longer is safer. It is never stored, so nobody can recover it for you.'],
  ['Choose how you unlock', 'Add a PIN if you like. Fingerprint and face unlock need Premium.'],
  ['Turn on automatic backups', 'They are off at first. Choose a folder and a schedule: daily, weekly or monthly.'],
];

const SCREENS = [
  { src: pin, name: 'PIN unlock', alt: 'PIN setup with a number pad' },
  { src: autofill, name: 'Autofill settings', alt: 'Autofill settings, with the service, Offer Save and Fill Protection on' },
  { src: languages, name: 'Languages, in beta', alt: 'Language list with English, Hindi, Bhojpuri, Russian and Korean' },
];

const DETAILS = [
  ['Version', '3.0.0'],
  ['Android', '8.0 (Oreo) or later'],
  ['Price', 'Free, with a one-time Premium purchase'],
  ['Encryption', 'AES-256-GCM, field by field'],
  ['Languages', 'English, Hindi, Bhojpuri, Russian, Korean and Simplified Chinese (in beta)'],
];

const questions = QUESTIONS.filter(({ topic }) => topic === 'manager').slice(0, 7);

export default function PasswordManager() {
  return (
    <Page>
      <PageHeader
        kicker="BYNOX Password Manager"
        title="Your logins and cards, on your phone."
        lead="An offline-first Android vault for the passwords and payment cards you use every day. No account, and no cloud sync."
        art={<Combination />}
      >
        <a className="btn btn-primary btn-lg" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
        <Link className="btn btn-ghost btn-lg" to="#plans"><Icon name="layers" />Compare Free and Premium</Link>
      </PageHeader>

      <section className="section-tight">
        <div className="wrap">
          <div className="showcase glass prism hud reveal">
            <div className="showcase-copy">
              <span className="badge badge-teal"><Icon name="check" className="icon icon-sm" />Version 3.0.0</span>
              <h2>Open, find, fill.</h2>
              <p>The vault opens with your master password or a PIN, and locks itself again when you stop using it. Finding and filling a login works without a connection.</p>
              <ul className="showcase-feats" data-stagger>
                <li><Icon name="check" />Passwords, usernames and card numbers are encrypted</li>
                <li><Icon name="check" />No item limit on the free version</li>
                <li><Icon name="check" />Folders, favorites and a trash you can restore from</li>
                <li><Icon name="check" />Screenshots are blocked while the app is open</li>
              </ul>
              <div className="showcase-actions">
                <Link className="btn btn-ghost" to="/#generator"><Icon name="wand-sparkles" />Try the password generator</Link>
              </div>
            </div>
            <PhoneStage labels={[['wifi-off', 'Works offline'], ['lock', 'Encrypted'], ['zap', 'Autofill']]}>
              <VaultPhone />
            </PhoneStage>
          </div>
        </div>
      </section>

      <Section id="features" kicker="Features" title="What you can do.">
        <div className="bento" data-stagger>
          {MAIN.map(({ icon, title, text }) => (
            <div key={title} className="tile card glass reveal">
              <span className="card-icon"><Icon name={icon} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <Toolbench items={MORE} />
      </Section>

      <Section
        id="start"
        kicker="First steps"
        title="Ready in four steps."
        lead={<>Moving from an old phone? Choose restore on the first setup screens instead. <Link to="/backups">How to move your vault</Link>.</>}
      >
        <Steps across items={START} />
      </Section>

      <Section id="screens" kicker="Real screens" title="See the real app." lead="Settings screens, with no vault data in them.">
        <ul className="screens" data-stagger tabIndex={0} aria-label="App screenshots">
          {SCREENS.map(({ src, name, alt }) => (
            <li key={name}>
              <img src={src} alt={alt} width="720" height="1095" loading="lazy" />
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="plans" kicker="Free and Premium" title="Free to use. Pay once for Premium." lead="Premium is a one-time purchase through Google Play, not a subscription. Google Play shows the price in your currency.">
        <Table {...PLANS} />
      </Section>

      <section className="section-tight" id="questions">
        <div className="wrap two">
          <div className="section-head">
            <p className="kicker reveal">Questions</p>
            <h2>Common questions.</h2>
            <Details items={DETAILS} />
          </div>
          <div>
            <Questions items={questions} />
            <p className="more"><Link to="/support">Read all questions</Link></p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          <div className="cta-banner glass prism hud reveal">
            <h2>Keep your vault in your pocket.</h2>
            <p>Free on Google Play for Android 8.0 or later.</p>
            <div className="cta-actions">
              <a className="btn btn-primary btn-lg" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
              <Link className="btn btn-ghost btn-lg" to="/security"><Icon name="shield-check" />How it is protected</Link>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}
