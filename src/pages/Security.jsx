import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Facts, Section, Steps, Table } from '../components/Parts.jsx';

const STEPS = [
  ['You type your master password', 'It is never stored. That also means nobody can recover it for you, including us.'],
  ['It becomes a key', 'PBKDF2 runs 600,000 rounds over the password and a random salt. That makes every guess slow for an attacker.'],
  ['That key opens another key', 'Inside is the vault key: 32 random bytes made at first setup, saved only in encrypted form. The first key is then wiped.'],
  ['The vault opens', 'Every sensitive field was encrypted on its own. Each is decrypted only when it is needed, and only while the vault is open.'],
  ['Locking wipes the key', 'After 5 minutes without use, unless you choose another time, the vault key is wiped from memory.'],
];

const SEALED = [
  'Usernames and passwords',
  'Previous passwords',
  'Card number, expiry, CVV and PIN',
  'Card holder name',
  'Item titles and nicknames',
  'Encrypted folder names (Premium)',
  'Recent searches',
];

const OPEN = [
  'Website, provider and app name',
  'Card type and theme',
  'Item type and dates',
  'Favorite and trash status',
  'Ordinary folder names',
  'Activity log events',
];

const GUARDS = [
  ['Wrong PINs', 'Five wrong attempts turn the PIN off. Each one is counted before it is checked, so closing the app does not reset the count.'],
  ['New fingerprints', 'Adding a fingerprint or face to the phone cancels biometric unlock (Premium) until you set it up again.'],
  ['Regular check', 'The app asks for the master password again every 7 days, or on a schedule from 8 hours to 15 days.'],
  ['Screen capture', 'Screenshots and screen recording are blocked.'],
  ['Overlays', 'Taps are rejected while another window covers the app.'],
  ['Phone backups', 'Android’s own cloud backup and device transfer are turned off for all app data.'],
];

const ALGORITHMS = [
  ['Vault and backup encryption', 'AES-256-GCM, random 12-byte IV, 128-bit tag'],
  ['Key from the master password or PIN', 'PBKDF2-HMAC-SHA256, 600,000 iterations'],
  ['Backup key agreement', 'ECDH on P-256'],
  ['Backup key derivation', 'HKDF-SHA256'],
  ['Finding reused passwords', 'HMAC-SHA256 with a new random key each time'],
];

const LIMITS = [
  ['No outside audit', 'No independent security audit has been published.'],
  ['Rooted phones', 'Someone with direct access to the app’s files could change the activity log.'],
  ['The clipboard', 'Copied passwords are not cleared automatically.'],
  ['No recovery', 'A forgotten master password cannot be recovered or reset.'],
];

const NETWORK = [
  ['Purchases', 'Google Play Billing, and checking that a purchase is real.'],
  ['Updates', 'New versions from Google Play.'],
  ['Integrity', 'Firebase App Check with Play Integrity confirms that the app is genuine.'],
  ['Crash reports', 'Firebase Crashlytics, including technical details such as the encryption version.'],
];

function Side({ kind, title, items }) {
  return (
    <div className={`yn-col ${kind}`}>
      <h3><Icon name={kind === 'yes' ? 'lock' : 'shield-off'} className="icon icon-lg" />{title}</h3>
      <ul className="yn-list" data-stagger>
        {items.map((item) => (
          <li key={item}><Icon name={kind === 'yes' ? 'check' : 'x'} />{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Security() {
  return (
    <Page>
      <PageHeader kicker="Security" title="Nothing opens without you." lead="How one unlock works, what is encrypted, what is not, and where the limits are." icon="shield-check" />
      <Section first side id="unlock" kicker="One unlock" title="What happens when you unlock.">
        <Steps first items={STEPS} />
      </Section>
      <Section id="encrypted" kicker="Plainly" title="Not everything is encrypted." lead="BYNOX encrypts individual fields, not the whole database. These lists show which side each detail falls on.">
        <div className="yn sides glass hud dim reveal">
          <Side kind="yes" title="Encrypted" items={SEALED} />
          <Side kind="no" title="Not encrypted" items={OPEN} />
        </div>
      </Section>
      <Section id="guards" kicker="Protection" title="When something looks wrong.">
        <Facts items={GUARDS} />
      </Section>
      <Section id="network" kicker="Connections" title="What uses the internet." lead="Vault contents are never sent to a server. The Password Manager does have internet permission, and uses it for these.">
        <Facts items={NETWORK} />
      </Section>
      <Section id="algorithms" kicker="Technical" title="The algorithms." lead="Standard ones, for readers who want to check.">
        <Table label="Algorithms" head={['Purpose', 'Algorithm']} rows={ALGORITHMS} />
      </Section>
      <Section id="limits" kicker="Known limits" title="What it cannot do.">
        <Facts items={LIMITS} />
        <p className="more"><Link to="/support#report">Report a security problem</Link></p>
      </Section>
    </Page>
  );
}
