import { Link } from 'react-router';
import { Ridges } from '../art/Ridges.jsx';
import { Blueprint } from '../blocks/Blueprint.jsx';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Section } from '../components/Parts.jsx';

const OLDER = [
  { version: '2.6.3', date: Date.UTC(2026, 6, 25) },
  { version: '2.6.2', date: Date.UTC(2026, 6, 20) },
  { version: '1.0', date: Date.UTC(2026, 4, 19), text: 'The first version.' },
];
const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const time = (utc) => <time dateTime={new Date(utc).toISOString().slice(0, 10)}>{format.format(utc)}</time>;

const CHANGES = [
  ['zap', 'PIN unlock', 'Six digits, eight digits, or any length up to sixteen.'],
  ['refresh-cw', 'Change the master password', 'At any time, without encrypting every item again.'],
  ['database', 'Automatic backups', 'Daily, weekly or monthly, even while the vault is locked. The backup format is new too.'],
  ['shield-check', 'Security Center', 'Weak, reused and old passwords in one place, with a score.'],
  ['wand-sparkles', 'Rebuilt autofill', 'Pick any login, save new ones, and get a warning when the site does not match.'],
  ['clock', 'Activity', 'A new page, with a choice of how long entries are kept.'],
  ['globe', 'Six languages', 'In beta. The translations still need a review by native speakers.'],
];
const ROUNDS = [['2.x', 150], ['3.0.0', 600]]; // thousands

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
  ['Unlock once with the master password', 'That moves the vault to the new encryption.'],
  ['If it works', 'Turn on fingerprint or face again in Settings (Premium). Backups made with 2.x can still be restored, with their folders.'],
  ['If it fails', 'The vault is left unchanged.'],
];

export default function Updates() {
  return (
    <Page>
      <PageHeader kicker="Updates" title="Version 3.0.0 is here." lead="BYNOX Password Manager was rebuilt from the encryption up. If you come from 2.x, your vault moves over the first time you unlock it with the master password." art={<Ridges />} />

      <section className="section-tight" id="latest">
        <ol className="wrap timeline">
          <li className="tl-now" data-enter="" style={{ '--d': 420 }}>
            {time(Date.UTC(2026, 11, 22))}
            <article className="glass prism hud dim">
              <header>
                <h2>BYNOX Password Manager 3.0.0</h2>
                <span className="badge badge-teal"><Icon name="check" className="icon icon-sm" />Available</span>
              </header>
              <div className="tl-rounds">
                <h3>Stronger encryption</h3>
                <p>The vault has its own random key, and the master password goes through 600,000 rounds, up from 150,000.</p>
                <div aria-hidden="true">
                  {ROUNDS.map(([version, rounds]) => (
                    <p key={version}><span>{version}</span><i style={{ '--to': rounds / 600 }}></i><b>{rounds},000</b></p>
                  ))}
                </div>
              </div>
              <ul className="tl-changes">
                {CHANGES.map(([icon, title, text]) => (
                  <li key={title}><Icon name={icon} /><h3>{title}</h3><p>{text}</p></li>
                ))}
              </ul>
            </article>
          </li>
          <li className="tl-step" id="upgrade">
            <p className="tl-when reveal">In between</p>
            <article className="reveal">
              <h2>Updating from 2.x</h2>
              <ul className="tl-fork">
                {UPGRADE.map(([title, text]) => (
                  <li key={title}><h3>{title}</h3><p>{text}</p></li>
                ))}
              </ul>
            </article>
          </li>
          {OLDER.map(({ version, date, text }, i) => (
            <li key={version} className="tl-old reveal" id={i ? undefined : 'older'}>
              {time(date)}
              <article>
                <h2>{version}</h2>
                {text && <p>{text}</p>}
              </article>
            </li>
          ))}
        </ol>
        <p className="wrap hint tl-note">Dates come from the project’s own history. Google Play may have received a version on another day.</p>
      </section>

      <Section id="planned" kicker="Not finished" title="Still being built." lead="These are marked “Coming soon” in the app. None has a date, so choose BYNOX for what it does today.">
        <Blueprint items={PLANNED} />
        <article className="bp-app reveal" id="authenticator">
          <h3>BYNOX Authenticator</h3>
          <span className="badge badge-warn"><Icon name="clock" className="icon icon-sm" />In development</span>
          <p>Codes, accounts, trash and encrypted backups work on the development branch. There is no release date. <Link to="/authenticator">See what is left before release</Link></p>
        </article>
      </Section>
    </Page>
  );
}
