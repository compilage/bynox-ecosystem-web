import { motion } from 'motion/react'
import { DrawnCheck, Pending } from './Icons.jsx'

const BUILT = [
  'Time-based codes with 6 or 8 digits',
  'Add accounts by camera, QR image or typed key',
  'Encrypted account names and secrets',
  'Opens with your fingerprint, face or screen lock',
  'Encrypted backups with their own password',
  'No internet permission',
]

const REMAINING = [
  'Testing a release build on a real phone',
  'Settings, protection and licence pages',
  'Dedicated biometric unlock',
  'Company logos and translations',
  'Accessibility and interface polish',
]

export default function Authenticator() {
  return (
    <section className="section shell" id="authenticator">
      <div className="split">
        <div className="prose">
          <h2>Next: Bynox Authenticator</h2>
          <p className="status-label">In development, not released yet</p>
          <p>
            A separate offline Android app for one-time codes. It has its own vault and its own keys, and
            shares neither with the Password Manager.
          </p>
        </div>
        <div className="ledger">
          <div>
            <h3>Built so far</h3>
            <motion.ul
              className="marked"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ staggerChildren: 0.12 }}
            >
              {BUILT.map((item) => (
                <motion.li key={item} variants={{ hidden: {}, shown: {} }}>
                  <DrawnCheck />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>
          <div>
            <h3>Before release</h3>
            <ul className="marked marked-pending">
              {REMAINING.map((item) => (
                <li key={item}>
                  <Pending />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
