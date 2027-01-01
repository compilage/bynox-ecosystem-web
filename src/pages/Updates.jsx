import { Link } from 'react-router';
import { Ridges } from '../art/Ridges.jsx';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Details, Facts, OpenList, Section } from '../components/Parts.jsx';

const OLDER = [
  { version: '2.6.3', date: Date.UTC(2026, 6, 25) },
  { version: '2.6.2', date: Date.UTC(2026, 6, 20) },
  { version: '1.0', date: Date.UTC(2026, 4, 19), text: 'The first version' },
];
const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const time = (utc) => <time dateTime={new Date(utc).toISOString().slice(0, 10)}>{format.format(utc)}</time>;

const CHANGES = [
  ['Stronger encryption', 'The vault has its own random key, and the master password goes through 600,000 rounds, up from 150,000.'],
  ['PIN unlock', 'Six digits, eight digits, or any length up to sixteen.'],
  ['Change the master password', 'At any time, without encrypting every item again.'],
  ['Automatic backups', 'Daily, weekly or monthly, even while the vault is locked. The backup format is new too.'],
  ['Security Center', 'Weak, reused and old passwords in one place, with a score.'],
  ['Rebuilt autofill', 'Pick any login, save new ones, and get a warning when the site does not match.'],
  ['Activity', 'A new page, with a choice of how long entries are kept.'],
  ['Six languages', 'In beta. The translations still need a review by native speakers.'],
];

const PLANNED = [
  'Secure notes',
  'One-time codes inside the Password Manager',
  'Restore from Google Drive',
  'Restore from the Backup Center',
  'Backup history',
  'Your own names for backup files',
  'Sharing an item',
  'Chat with support',
];

const UPGRADE = [
  ['First unlock', 'Unlock once with the master password. That moves the vault to the new encryption.'],
  ['If it fails', 'The vault is left unchanged.'],
  ['Fingerprint or face', 'Turn it on again afterwards in Settings (Premium).'],
  ['Old backups', 'Backups made with 2.x can still be restored, with their folders.'],
];

export default function Updates() {
  return (
    <Page>
      <PageHeader kicker="Updates" title="Version 3.0.0 is here." lead="BYNOX Password Manager was rebuilt from the encryption up. If you come from 2.x, your vault moves over the first time you unlock it with the master password." art={<Ridges />} />

      <section className="section-tight" id="latest">
        <div className="wrap releases">
          <article className="release glass prism hud dim" data-enter="" style={{ '--d': 420 }}>
            <header>
              <h2>BYNOX Password Manager 3.0.0</h2>
              <span className="badge badge-teal"><Icon name="check" className="icon icon-sm" />Available</span>
              {time(Date.UTC(2026, 11, 22))}
            </header>
            <Facts first items={CHANGES} />
          </article>
          <article className="release glass reveal" id="authenticator">
            <header>
              <h2>BYNOX Authenticator</h2>
              <span className="badge badge-warn"><Icon name="clock" className="icon icon-sm" />In development</span>
            </header>
            <p>Codes, accounts, trash and encrypted backups work on the development branch. There is no release date.</p>
            <p className="more"><Link to="/authenticator">See what is left before release</Link></p>
          </article>
        </div>
      </section>

      <Section id="upgrade" kicker="Upgrade" title="Updating from 2.x.">
        <Facts items={UPGRADE} />
      </Section>

      <Section side id="planned" kicker="Not finished" title="Still being built." lead="These are marked “Coming soon” in the app. None has a date, so choose BYNOX for what it does today.">
        <OpenList items={PLANNED} />
      </Section>

      <Section side id="older" kicker="Before that" title="Older versions." lead="Dates come from the project’s own history. Google Play may have received a version on another day.">
        <Details items={OLDER.map(({ version, date, text }) => [version, <>{time(date)}{text && ` · ${text}`}</>])} />
      </Section>
    </Page>
  );
}
