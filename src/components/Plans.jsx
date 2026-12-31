import { PLAY_URL } from '../lib/links.js'
import { Check } from './Icons.jsx'

const ROWS = [
  ['Passwords, cards and folders', true],
  ['Autofill, generator, search and Security Center', true],
  ['PIN unlock and master password change', true],
  ['Manual and scheduled backups', true],
  ['Restore any backup', true],
  ['Fingerprint or face unlock', false],
  ['2-step verification: a second biometric check before sensitive steps', false],
  ['Backup about 5 minutes after a vault change', false],
  ['Folders and settings included in backups', false],
  ['Backup format that also hides dates and item counts (.bynox)', false],
  ['Encrypted folder names and descriptions', false],
]

export default function Plans() {
  return (
    <section className="section shell" id="plans">
      <div className="split">
        <div className="prose">
          <h2>Free to use. Premium is bought once.</h2>
          <p>
            Premium is a one-time purchase through Google Play, not a subscription. You can restore it on another
            phone with the same Google account.
          </p>
          <a className="button" href={PLAY_URL}>
            Get it on Google Play
          </a>
        </div>
        <table className="plans">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">Free</th>
              <th scope="col">Premium</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([feature, free]) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td>{free ? <Included /> : <span className="sr-only">Not included</span>}</td>
                <td>
                  <Included />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Included() {
  return (
    <>
      <Check />
      <span className="sr-only">Included</span>
    </>
  )
}
