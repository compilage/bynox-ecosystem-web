import { useRef, useSyncExternalStore } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

const STEPS = [
  {
    title: 'You type your master password',
    body: 'It is never stored, on the phone or anywhere else. That also means nobody can recover it for you, including us.',
  },
  {
    title: 'It is stretched into a password key',
    body: '600,000 rounds of PBKDF2, with a random salt, make every guess slow for an attacker.',
  },
  {
    title: 'The password key opens the vault key',
    body: 'The vault key is 32 random bytes, made at first setup and saved only in wrapped form. Once it is open, the password key is wiped from memory.',
  },
  {
    title: 'The vault key opens your items',
    body: 'Each sensitive field is encrypted on its own and decrypted only when it is needed.',
  },
  {
    title: 'Locking destroys the vault key',
    body: 'By default the vault locks after 5 minutes without use. The key is wiped from memory and every field is unreadable again.',
  },
]

const STEP = 1 / STEPS.length
const ROUNDS = 600_000
const ROWS = [
  { sealed: 'q7Vx+Zk2Rw9dLm4TnB8s', open: 'Work email' },
  { sealed: 'Hy3/pXc6Jt0uEa5GvQ1f', open: 'asha@example.com' },
  { sealed: 'mN8oWi4SbK7rD+2zYh6L', open: 'orbit-Velvet-7-canyon' },
]

/** Maps part of one step to a range: at(1, 0.2, 0.6) runs from 20% to 60% of the second step. */
const at = (step, from, to) => [(step + from) * STEP, (step + to) * STEP]

function Dot({ progress, index }) {
  const opacity = useTransform(progress, at(0, 0.1 + index * 0.05, 0.15 + index * 0.05), [0.15, 1])
  return <motion.circle cx={112 + index * 22} cy="54" r="5" fill="var(--on-hero)" style={{ opacity }} />
}

function Connector({ d, progress, range }) {
  const pathLength = useTransform(progress, range, [0, 1])
  const opacity = useTransform(progress, [range[0], range[0] + 0.005], [0, 1])
  return <motion.path d={d} stroke="var(--hero-accent)" strokeWidth="2.5" style={{ pathLength, opacity }} />
}

function Key({ color }) {
  return (
    <g fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="-15" cy="0" r="9" />
      <path d="M-6 0H22M13 0V8M22 0V8" />
    </g>
  )
}

function VaultRow({ progress, index, row }) {
  const offset = index * 0.08
  const range = [...at(3, 0.35 + offset, 0.5 + offset), ...at(4, 0.3 + offset, 0.45 + offset)]
  const open = useTransform(progress, range, [0, 1, 1, 0])
  const sealed = useTransform(open, (value) => 1 - value)
  const y = 476 + index * 28
  return (
    <>
      <motion.text x="64" y={y} className="diagram-code" fill="var(--on-hero-muted)" style={{ opacity: sealed }}>
        {row.sealed}
      </motion.text>
      <motion.text x="64" y={y} className="diagram-code" fill="var(--on-hero)" style={{ opacity: open }}>
        {row.open}
      </motion.text>
    </>
  )
}

function Diagram({ progress }) {
  const ring = useTransform(progress, at(1, 0.1, 0.5), [0, 1])
  const ringOpacity = useTransform(progress, at(1, 0.09, 0.1), [0, 1])
  const rounds = useTransform(ring, (value) => Math.round(value * ROUNDS).toLocaleString('en'))

  const passwordKeyY = useTransform(progress, [...at(1, 0.5, 0.7), ...at(2, 0.1, 0.25)], [226, 252, 252, 288])
  const passwordKeyOpacity = useTransform(progress, [...at(1, 0.5, 0.6), ...at(2, 0.3, 0.45)], [0, 1, 1, 0])

  const leftDoor = useTransform(progress, at(2, 0.3, 0.55), [0, -92])
  const rightDoor = useTransform(progress, at(2, 0.3, 0.55), [0, 92])

  const vaultKeyY = useTransform(progress, at(3, 0.05, 0.35), [330, 410])
  const vaultKeyOpacity = useTransform(progress, at(4, 0.1, 0.35), [1, 0])
  const vaultKeyScale = useTransform(progress, at(4, 0.1, 0.35), [1, 0.5])

  return (
    <svg
      className="diagram"
      viewBox="0 0 400 560"
      fill="none"
      role="img"
      aria-label="The master password becomes a password key, which opens the vault key, which decrypts the vault. Locking destroys the vault key."
    >
      <defs>
        <clipPath id="wrapped-key">
          <rect x="108" y="288" width="184" height="84" rx="18" />
        </clipPath>
      </defs>

      <text x="60" y="18" className="diagram-label">
        Master password
      </text>
      <rect x="60" y="28" width="280" height="52" rx="14" fill="var(--hero-inset)" stroke="var(--hero-stroke)" />
      {Array.from({ length: 9 }, (_, index) => (
        <Dot key={index} progress={progress} index={index} />
      ))}

      <Connector d="M200 80V112" progress={progress} range={at(1, 0, 0.12)} />
      <circle cx="200" cy="162" r="48" stroke="var(--hero-stroke)" strokeWidth="6" />
      <motion.circle
        cx="200"
        cy="162"
        r="48"
        stroke="var(--hero-accent)"
        strokeWidth="6"
        strokeLinecap="round"
        style={{ pathLength: ring, opacity: ringOpacity, rotate: -90 }}
      />
      <motion.text x="200" y="164" textAnchor="middle" className="diagram-count">
        {rounds}
      </motion.text>
      <text x="200" y="181" textAnchor="middle" className="diagram-small">
        rounds
      </text>

      <g transform="translate(200 0)">
        <motion.g style={{ y: passwordKeyY, opacity: passwordKeyOpacity }}>
          <Key color="var(--hero-accent)" />
          <text x="42" y="5" className="diagram-label">
            Password key
          </text>
        </motion.g>
      </g>

      <g clipPath="url(#wrapped-key)">
        <rect x="108" y="288" width="184" height="84" fill="var(--hero-inset)" />
      </g>
      <g transform="translate(200 0)">
        <motion.g style={{ y: vaultKeyY, opacity: vaultKeyOpacity, scale: vaultKeyScale }}>
          <Key color="var(--hero-mint)" />
        </motion.g>
      </g>
      <g clipPath="url(#wrapped-key)">
        <motion.rect x="108" y="288" width="92.5" height="84" fill="var(--hero-raised)" style={{ x: leftDoor }} />
        <motion.rect x="199.5" y="288" width="92.5" height="84" fill="var(--hero-raised)" style={{ x: rightDoor }} />
      </g>
      <rect x="108" y="288" width="184" height="84" rx="18" stroke="var(--hero-accent)" strokeWidth="2" />
      <text x="304" y="334" className="diagram-label">
        Vault key
      </text>

      <text x="40" y="436" className="diagram-label">
        Vault
      </text>
      <rect x="40" y="446" width="320" height="104" rx="18" fill="var(--hero-inset)" stroke="var(--hero-stroke)" />
      {ROWS.map((row, index) => (
        <VaultRow key={row.open} progress={progress} index={index} row={row} />
      ))}
    </svg>
  )
}

function StepText({ progress, index, step }) {
  const start = index * STEP
  const opacity = useTransform(
    progress,
    [start - 0.06, start + 0.02, start + STEP - 0.02, start + STEP + 0.06],
    [0.72, 1, 1, 0.72],
  )
  return (
    <motion.li style={{ opacity }}>
      <h3>{step.title}</h3>
      <p>{step.body}</p>
    </motion.li>
  )
}

const wideQuery = matchMedia('(min-width: 64rem)')
const subscribe = (onChange) => {
  wideQuery.addEventListener('change', onChange)
  return () => wideQuery.removeEventListener('change', onChange)
}

export default function KeyJourney() {
  const wide = useSyncExternalStore(subscribe, () => wideQuery.matches)
  // How far down the window a step sits when it is being read. On phones the diagram is above it.
  const readingLine = wide ? '60%' : '80%'
  const steps = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: steps, offset: [`start ${readingLine}`, `end ${readingLine}`] })
  // With reduced motion the diagram jumps between finished steps and never tracks the scroll.
  const progress = useTransform(scrollYProgress, (value) =>
    reducedMotion ? Math.min(Math.floor(value / STEP), STEPS.length - 1) * STEP + STEP * 0.95 : value,
  )

  return (
    <section className="journey" id="keys">
      <div className="shell journey-grid">
        <h2>What happens when you unlock</h2>
        <div className="journey-diagram">
          <Diagram progress={progress} />
        </div>
        <ol ref={steps} className="journey-steps">
          {STEPS.map((step, index) => (
            <StepText key={step.title} progress={progress} index={index} step={step} />
          ))}
        </ol>
      </div>
    </section>
  )
}
