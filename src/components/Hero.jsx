import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { PLAY_URL } from '../lib/links.js'
import { canSeal, seal, toBase64 } from '../lib/seal.js'
import { Padlock, ShieldOutline } from './Icons.jsx'
import ScrambleText from './ScrambleText.jsx'

const FIELDS = [
  { label: 'Title', value: 'Work email' },
  { label: 'Username', value: 'asha@example.com' },
  { label: 'Password', value: 'orbit-Velvet-7-canyon' },
]

const INTRO_MS = 1800
const AUTO_LOCK_SECONDS = 10

/** Seals the sample fields once. Without Web Crypto, falls back to random bytes for display. */
function useSealedFields() {
  const [sealed, setSealed] = useState(() => FIELDS.map(() => ''))
  useEffect(() => {
    let active = true
    const sealField = ({ value }) =>
      canSeal ? seal(value) : crypto.getRandomValues(new Uint8Array(28 + value.length))
    Promise.all(FIELDS.map(sealField)).then((all) => active && setSealed(all.map(toBase64)))
    return () => {
      active = false
    }
  }, [])
  return sealed
}

function SampleRecord() {
  const reducedMotion = useReducedMotion()
  const sealed = useSealedFields()
  // 'intro' shows the readable record for a moment, then locks it.
  const [state, setState] = useState(reducedMotion ? 'locked' : 'intro')
  const readable = state !== 'locked'

  useEffect(() => {
    if (state === 'locked') return
    const wait = state === 'intro' ? INTRO_MS : AUTO_LOCK_SECONDS * 1000
    const timer = setTimeout(() => setState('locked'), wait)
    return () => clearTimeout(timer)
  }, [state])

  return (
    <div className="record">
      <div className="record-head">
        <span className="record-lock" data-open={readable}>
          <Padlock open={readable} />
          {state === 'unlocked' && (
            <svg className="record-timer" viewBox="0 0 56 56" aria-hidden="true">
              <motion.circle
                cx="28"
                cy="28"
                r="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                initial={{ pathLength: 1 }}
                animate={{ pathLength: 0 }}
                transition={{ duration: AUTO_LOCK_SECONDS, ease: 'linear' }}
              />
            </svg>
          )}
        </span>
        <p role="status">
          <strong>{readable ? 'Vault unlocked' : 'Vault locked'}</strong>
          <span>{readable ? `Locks again after ${AUTO_LOCK_SECONDS} seconds` : 'Encrypted fields are unreadable'}</span>
        </p>
        <button
          type="button"
          className="button button-hero button-small"
          onClick={() => setState(state === 'locked' ? 'unlocked' : 'locked')}
        >
          {readable ? 'Lock now' : 'Unlock sample'}
        </button>
      </div>
      <dl className="record-fields">
        {FIELDS.map(({ label, value }, index) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd data-sealed={!readable}>
              <ScrambleText text={readable ? value : sealed[index]} delay={index * 0.08} />
              <span className="sr-only">{readable ? value : 'Encrypted'}</span>
            </dd>
          </div>
        ))}
        <div>
          <dt>Website</dt>
          <dd>
            mail.example.com <small>not encrypted</small>
          </dd>
        </div>
      </dl>
      <p className="record-note">
        {canSeal
          ? 'Sample data, encrypted in your browser with AES-256-GCM. Bynox uses the same cipher.'
          : 'Sample data. Bynox encrypts these fields with AES-256-GCM.'}
      </p>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1>Your vault stays on your phone.</h1>
          <p className="lead">
            Bynox Password Manager keeps your passwords and payment cards encrypted on your Android phone. There
            is no Bynox account, no cloud sync, and no stored copy of your master password.
          </p>
          <div className="button-row">
            <a className="button button-hero" href={PLAY_URL}>
              Get it on Google Play
            </a>
            <a className="button button-hero-quiet" href="#keys">
              See how it unlocks
            </a>
          </div>
          <p className="hero-meta">Android 8.0 or later. Free, with a one-time Premium upgrade.</p>
        </div>
        <div className="hero-visual">
          <ShieldOutline />
          <SampleRecord />
        </div>
      </div>
    </section>
  )
}
