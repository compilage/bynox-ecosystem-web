import { Link } from 'react-router';
import { Countdown } from '../art/Countdown.jsx';
import { Blueprint } from '../blocks/Blueprint.jsx';
import { CodeDemo } from '../components/CodeDemo.jsx';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Details, Questions, Section } from '../components/Parts.jsx';
import { CodesStage } from '../components/Phones.jsx';
import { QUESTIONS } from '../content/questions.js';

const BUILT = [
  'Codes that follow RFC 6238',
  'Adding accounts by camera, QR image or typed key',
  'Account list, editing, ordering, favorites and trash',
  'Encrypted issuer names, account names and secrets',
  'Opening with fingerprint, face or the screen lock',
  'Auto-lock after 1 minute in the background',
  'Encrypted backups with their own password',
];

const LEFT = [
  'Testing a release build on a real phone',
  'Settings, protection and license pages',
  'Dedicated biometric unlock',
  'Company logos',
  'Translations',
  'Accessibility and interface polish',
];

const DETAILS = [
  ['Codes', 'TOTP, 6 or 8 digits'],
  ['Hashes', 'SHA-1, SHA-256, SHA-512'],
  ['Period', '10 to 300 seconds'],
  ['Internet', 'No permission'],
  ['Backups', '.bynauth, with a password of at least 10 characters'],
  ['Not supported', 'HOTP, Steam codes, Google Authenticator export codes'],
];

const questions = QUESTIONS.filter(({ topic }) => topic === 'authenticator');

export default function Authenticator() {
  return (
    <Page className="tone-ice">
      <PageHeader kicker="BYNOX Authenticator" title="Sign-in codes, made on your phone." lead="Scan a code once, then get a new sign-in number every 30 seconds. It is a separate app with its own vault and no internet permission." art={<Countdown />}>
        <span className="badge badge-warn"><Icon name="clock" className="icon icon-sm" />In development</span>
      </PageHeader>

      <section className="section-tight">
        <div className="wrap">
          <div className="showcase glass prism hud reveal flip ice">
            <div className="showcase-copy">
              <h2>You cannot install it yet.</h2>
              <p>There is no release date. These parts already work on the development branch:</p>
              <ul className="showcase-feats" data-stagger>
                {BUILT.map((item) => (
                  <li key={item}><Icon name="check" />{item}</li>
                ))}
              </ul>
            </div>
            <CodesStage />
          </div>
        </div>
      </section>

      <Section
        side
        id="codes"
        kicker="Live sample"
        title="See a real code change."
        lead="Made in your browser from a public test key, with the same standard as the app (RFC 6238). It opens nothing."
      >
        <CodeDemo />
      </Section>

      <Section side id="progress" kicker="Progress" title="What is left to build." lead="Taken from the project plan. Automatic backups are not planned for the first version.">
        <Blueprint items={LEFT} done={BUILT.length} />
      </Section>

      <Section side id="questions" kicker="Questions" title="Common questions." extra={<Details items={DETAILS} />}>
        <Questions items={questions} />
        <p className="more"><Link to="/support">Read all questions</Link></p>
      </Section>
    </Page>
  );
}
