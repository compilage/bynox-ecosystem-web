import { motion } from 'motion/react'
import { Check, Cross } from './Icons.jsx'

// `domain` is the part that decides who owns the page. It gets underlined.
const ADDRESSES = [
  { before: 'm.', domain: 'bank.com', offered: true, reason: 'Part of bank.com' },
  { before: '', domain: 'notbank.com', offered: false, reason: 'A different domain' },
  { before: 'bank.com.', domain: 'evil.io', offered: false, reason: 'Really evil.io' },
]

const row = { hidden: {}, shown: { transition: { delayChildren: 0.1 } } }
const underline = { hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.4, ease: 'easeOut' } } }
const verdict = {
  hidden: { opacity: 0, x: -10 },
  shown: { opacity: 1, x: 0, transition: { delay: 0.45, duration: 0.25, ease: 'easeOut' } },
}

function AddressCheck() {
  return (
    <motion.ul
      className="addresses"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.35 }}
    >
      {ADDRESSES.map(({ before, domain, offered, reason }) => (
        <motion.li key={domain} variants={row}>
          <span className="address">
            {before}
            <strong>
              {domain}
              <motion.span className="address-underline" data-offered={offered} variants={underline} />
            </strong>
          </span>
          <motion.span className="verdict" data-offered={offered} variants={verdict}>
            {offered ? <Check /> : <Cross />}
            <span>
              <b>{offered ? 'Login offered' : 'Not offered'}</b>
              {reason}
            </span>
          </motion.span>
        </motion.li>
      ))}
    </motion.ul>
  )
}

const ENCRYPTED = [
  'Usernames, passwords and previous passwords',
  'Card number, expiry, CVV, PIN and holder name',
  'Item titles, nicknames and other details',
  'Names of encrypted folders (Premium)',
  'Recent searches',
]

const READABLE = [
  'Website, provider and app name',
  'Card type and theme',
  'Dates, favourite and trash status',
  'Names of ordinary folders',
  'Activity log events',
]

export default function Security() {
  return (
    <section className="section shell" id="security">
      <h2>Protection you can check</h2>

      <div className="split">
        <div className="prose">
          <h3>Autofill reads the whole address</h3>
          <p>
            A login saved for <code>bank.com</code> works on its subdomains and nowhere else. A login saved for a
            subdomain is not offered on the parent site.
          </p>
          <p>If you pick a login by hand that was saved for a different site or app, Bynox warns you first.</p>
        </div>
        <AddressCheck />
      </div>

      <div className="split">
        <div className="prose">
          <h3>What is encrypted, and what is not</h3>
          <p>
            Bynox encrypts individual fields with AES-256-GCM. Other details are stored on the phone without
            encryption, and you should know which.
          </p>
        </div>
        <div className="ledger">
          <div>
            <h4>Encrypted</h4>
            <ul>
              {ENCRYPTED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Not encrypted</h4>
            <ul>
              {READABLE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="split">
        <div className="prose">
          <h3>What uses the internet</h3>
          <p>
            Vault contents are never sent to a server. The app connects for Google Play purchases and updates,
            app integrity checks, and crash reports. Crash reports can include technical details such as the
            encryption version.
          </p>
        </div>
        <div className="prose">
          <h3>On the screen</h3>
          <p>
            Screenshots and screen recording are blocked, and taps are rejected when another window covers the
            app. Android’s cloud backup and device transfer are turned off for all app data.
          </p>
        </div>
      </div>
    </section>
  )
}
