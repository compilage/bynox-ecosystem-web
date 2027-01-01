import { Link } from 'react-router';
import { Fingerprint } from '../components/Fingerprint.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Details, Table } from '../components/Parts.jsx';
import { EMAIL, PLAY_URL } from '../lib/links.js';
import { useReadingPlace } from '../motion/useReadingPlace.js';

// Google Play links to this page as the app's privacy policy, and its Data safety form must say the same.
// Change the date whenever the meaning changes.
const UPDATED = ['2027-01-01', '1 January 2027'];

const SENT = [
  ['Crash reports', 'After a crash and some other errors', 'Google Firebase'],
  ['App opens', 'When the app is opened', 'Google Firebase'],
  ['Purchase checks', 'If you have Premium, when you buy it and from time to time', 'Our server on Google Firebase, then Google Play'],
  ['App check', 'When the app contacts our server', 'Google Firebase and Google Play'],
  ['Updates', 'When the app looks for a new version', 'Google Play'],
];

const KEPT = [
  ['Your vault', 'On your phone, until you delete it'],
  ['Crash reports', <><strong>90 days</strong>, then Google starts removing them</>],
  ['Purchase check logs', <><strong>30 days</strong>, then they are deleted</>],
];

const mail = <a href={`mailto:${EMAIL}?subject=Privacy`}>{EMAIL}</a>;
const google = <a href="https://policies.google.com/privacy">Google’s privacy policy</a>;

// Each has the id used in its address, a title and the text. Promises about the vault are in <strong>.
const SECTIONS = [
  ['summary', 'In short', (
    <>
      <p><strong>We do not collect any of the data you save in your offline vault.</strong></p>
      <ul>
        <li><strong>Your vault stays on your phone. We never receive it, and we cannot open it.</strong></li>
        <li>The app does send crash reports, a record of when it is opened, and purchase checks. This page describes each of them.</li>
        <li><strong>We do not sell your data, show ads or use advertising trackers.</strong></li>
      </ul>
      <p>This policy covers <a href={PLAY_URL}>BYNOX Password Manager</a> for Android, earlier called Byte Password Manager, and this website. Both are made by Compilage, India. “We” means Compilage.</p>
    </>
  )],
  ['phone', 'What stays on your phone', (
    <>
      <p><strong>There is no BYNOX account and no cloud sync. Your passwords, cards, folders and activity log are stored on your phone, and we never receive them.</strong> Backups go only to the place you choose.</p>
      <p>Sensitive fields such as usernames, passwords and card numbers are encrypted. Some details are not, such as website names, item dates and ordinary folder names. The Security page has <Link to="/security#encrypted">the full list</Link>.</p>
    </>
  )],
  ['sent', 'What the app sends', (
    <>
      <p>The app uses the internet only for the following. All of it is encrypted on the way.</p>
      <Table first label="What the app sends" head={['What', 'When', 'To']} rows={SENT} />
      <h3>Crash reports</h3>
      <p>If the app crashes or meets certain errors, it sends a report through Google’s Firebase Crashlytics, so that we can fix the problem. A report includes:</p>
      <ul>
        <li>what the app was doing when it failed</li>
        <li>your phone model, Android version and app version</li>
        <li>a random ID for that installation of the app</li>
        <li>technical facts about the vault: its encryption version and settings, when it was created, and whether a backup copy of its settings or fingerprint unlock exists</li>
      </ul>
      <p><strong>We do not add passwords, card details or other vault items to these reports.</strong> The app has no setting to turn them off.</p>
      <h3>App opens</h3>
      <p>The same service records when the app is opened, even if nothing goes wrong, so that we can see how often it crashes. The record includes a random ID for that installation of the app, your phone model, Android version, app version and type of network connection. <strong>It does not include what you do in the app or store in your vault.</strong></p>
      <h3>Premium purchases</h3>
      <p>Google Play takes the payment. <strong>We never see your card or bank details.</strong></p>
      <p>To check that a purchase is real, the app sends the purchase token, the product and the app version to our server, which asks Google Play. The server runs on Google Firebase in the United States. It also receives your IP address, as any server does. The app repeats this check from time to time.</p>
      <h3>App checks and updates</h3>
      <p>Firebase App Check and Google Play Integrity confirm that the app is genuine. Updates come from Google Play.</p>
    </>
  )],
  ['companies', 'Who receives it', (
    <>
      <p>Google runs Firebase for us and handles this data on our behalf. Google Play handles payments, updates and app checks under {google}. Google may process the data outside your country, including in the United States.</p>
      <p>We share data with anyone else only if the law requires it.</p>
    </>
  )],
  ['keeping', 'How long it is kept', (
    <>
      <Details items={KEPT} />
      <p>We do not keep a database of purchases. Our server’s logs record the result of each check: the order ID, the product, the status and time of the purchase, the app version and a scrambled form of the purchase token. <strong>These logs are deleted after 30 days.</strong></p>
    </>
  )],
  ['deleting', 'Deleting your vault', (
    <>
      <p>Uninstalling the app or clearing its storage deletes the vault from your phone for good. We cannot bring it back.</p>
      <p>Backup files you saved elsewhere stay until you delete them.</p>
    </>
  )],
  ['website', 'This website', (
    <>
      <p>This website has no analytics, ads or cookies. It is hosted on GitHub Pages. GitHub logs the IP address of each visitor for security, as <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">its privacy statement</a> describes.</p>
      <p>Your browser remembers the theme and motion setting if you change them here, and how far you scrolled until you close the tab. <strong>None of this is sent to us.</strong> The password generator and the sample codes run in your browser.</p>
    </>
  )],
  ['email', 'When you email us', (
    <p>We receive your email address and whatever you write, and use them to answer you. Our email is provided by Gmail, and only the person who runs Compilage reads it. Never send a master password, a backup file or a screenshot of your vault.</p>
  )],
  ['choices', 'Your choices', (
    <>
      <p>You can ask us for a copy of the data we hold about you, or ask us to correct or delete it. Write to {mail}. We aim to reply within 5 business days.</p>
      <p>Crash reports and app opens carry no name or email address, so we may not be able to tell which ones are yours. <strong>We cannot see, correct or delete anything in your vault. Only you can.</strong></p>
      <p>If you are not happy with our answer, you can complain to the data protection authority where you live. In India, that is the Data Protection Board of India.</p>
    </>
  )],
  ['authenticator', 'BYNOX Authenticator', (
    <p>BYNOX Authenticator is not released yet, so it collects nothing. It will have no internet permission. We will update this policy before it is released.</p>
  )],
  ['children', 'Children', (
    <p>If you think a child has sent us their details by email, tell us and we will delete them.</p>
  )],
  ['changes', 'Changes and contact', (
    <>
      <p>When we change this policy, we will post the new version here and change the date at the top.</p>
      <p>For questions about privacy, write to Compilage, India, at {mail}.</p>
    </>
  )],
];

const IDS = SECTIONS.map(([id]) => id);

/** The list beside the text. It follows the reading, so it is kept apart and the text never renders again. */
function Contents() {
  const [list, active] = useReadingPlace(IDS);
  return (
    <nav className="doc-nav" aria-label="On this page" ref={list}>
      <span className="doc-line"></span>
      {SECTIONS.map(([id, title], i) => (
        <Link key={id} to={`#${id}`} aria-current={i === active ? 'true' : undefined} data-read={i < active ? '' : undefined}>{title}</Link>
      ))}
    </nav>
  );
}

export default function Privacy() {
  return (
    <Page>
      <PageHeader kicker="BYNOX Password Manager" title="Privacy policy" lead="What the app and this website collect, why, and what you can ask us to do with it." art={<Fingerprint />}>
        <p className="hint">Last updated <time dateTime={UPDATED[0]}>{UPDATED[1]}</time></p>
      </PageHeader>
      <div className="section-tight answers">
        <div className="wrap doc" data-enter="" style={{ '--d': 420 }}>
          <Contents />
          <div className="prose">
            {SECTIONS.map(([id, title, body]) => (
              <section key={id} id={id}>
                <h2>{title}</h2>
                {body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
