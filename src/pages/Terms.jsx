import { Link } from 'react-router';
import { LongText } from '../components/LongText.jsx';
import { Seal } from '../components/Seal.jsx';
import { EMAIL, PLAY_URL } from '../lib/links.js';

// The app opens this page from its About screen, and has an offline copy that must say the same.
// Change the date whenever the meaning changes.
const UPDATED = ['2027-01-01', '1 January 2027'];

// Each has the id used in its address, a title and the text. What matters most is in <strong>.
const SECTIONS = [
  ['summary', 'In short', (
    <>
      <ul>
        <li><strong>Only you have your master password. If you forget it, nobody can open your vault.</strong></li>
        <li>Your vault stays on your phone. We have no copy of it, so making backups is up to you.</li>
        <li>The app is free. Premium is a one-time purchase through Google Play.</li>
        <li>We provide the app as it is, without warranties.</li>
      </ul>
      <p>These terms are between you and Compilage, India. They cover <a href={PLAY_URL}>BYNOX Password Manager</a> for Android, earlier called Byte Password Manager. “We” means Compilage. By using the app, you agree to these terms.</p>
    </>
  )],
  ['use', 'Using the app', (
    <>
      <p>The app is made for personal use. Use it responsibly and within the law. Do not reverse engineer or exploit it, except where the law gives you the right to.</p>
      <p>If you find a security problem, please <Link to="/support#report">report it to us</Link>.</p>
    </>
  )],
  ['password', 'Your master password', (
    <>
      <p><strong>You alone are responsible for your master password. We do not store it, and we cannot recover or reset it.</strong></p>
      <p>If you lose it, you lose the data in your vault for good. A backup does not get around this: it opens only with the master password that was in use when it was made.</p>
    </>
  )],
  ['data', 'Your data and backups', (
    <>
      <p>Your vault is stored on your phone. <strong>We have no copy of it and provide no cloud backup.</strong> Make <Link to="/backups">backups</Link>, and keep them somewhere safe.</p>
      <p>You are responsible for the security of your phone and your data. We are not responsible for data lost because of a damaged phone, a forgotten password or weak security on the phone.</p>
    </>
  )],
  ['premium', 'Free and Premium', (
    <p>The free version has no limit on the number of items. Premium is a one-time purchase, not a subscription, and unlocks more features. The Pricing page lists <Link to="/pricing#plans">what each one includes</Link>.</p>
  )],
  ['payments', 'Payments and refunds', (
    <>
      <p>Google Play shows the price before you buy and takes the payment. Refunds and billing questions follow <a href="https://support.google.com/googleplay/answer/2479637">Google Play’s policies</a>.</p>
      <p>If you change phones, you can restore Premium with the same Google account.</p>
    </>
  )],
  ['features', 'Changes to the app', (
    <p>Features, and what the free version includes, may change over time. Features marked “Coming soon” are plans, not promises.</p>
  )],
  ['liability', 'Warranty and liability', (
    <>
      <p>We provide the app “as is”, without warranties. As far as the law allows, we are not liable for lost data or for security breaches that result from a user’s negligence.</p>
      <p><strong>Nothing in these terms takes away rights that the law gives you.</strong></p>
    </>
  )],
  ['privacy', 'Privacy', (
    <p>The <Link to="/privacy">privacy policy</Link> says what the app sends and what stays on your phone.</p>
  )],
  ['authenticator', 'BYNOX Authenticator', (
    <p>BYNOX Authenticator is not released yet, and these terms do not cover it. We will update them before it is released.</p>
  )],
  ['changes', 'Changes and contact', (
    <>
      <p>When we change these terms, we will post the new version here and change the date at the top.</p>
      <p>For questions about them, write to Compilage, India, at <a href={`mailto:${EMAIL}?subject=Terms`}>{EMAIL}</a>.</p>
    </>
  )],
];

export default function Terms() {
  return (
    <LongText
      title="Terms and conditions"
      lead="What you can expect from us, and what is up to you, when you use the app."
      art={<Seal />}
      updated={UPDATED}
      sections={SECTIONS}
    />
  );
}
