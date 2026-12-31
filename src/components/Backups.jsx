import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { canSeal, open, seal } from '../lib/seal.js'

const SAMPLE = '{"passwords":2,"cards":1,"note":"Sample backup"}'
const hex = (byte) => byte.toString(16).padStart(2, '0')

/** A small file, really encrypted in the browser. Changing any byte makes it refuse to open. */
function TamperDemo() {
  const [original, setOriginal] = useState(null)
  const [changed, setChanged] = useState(() => new Set())
  const [opens, setOpens] = useState(true)

  useEffect(() => {
    let active = true
    seal(SAMPLE).then((bytes) => active && setOriginal(bytes))
    return () => {
      active = false
    }
  }, [])

  const bytes = useMemo(
    () => original?.map((byte, index) => (changed.has(index) ? byte ^ 1 : byte)),
    [original, changed],
  )

  useEffect(() => {
    if (!bytes) return
    let active = true
    open(bytes).then((text) => active && setOpens(text === SAMPLE))
    return () => {
      active = false
    }
  }, [bytes])

  function toggle(index) {
    setChanged((current) => {
      const next = new Set(current)
      if (!next.delete(index)) next.add(index)
      return next
    })
  }

  return (
    <div className="tamper">
      <div className="tamper-bytes" aria-hidden="true">
        {Array.from(bytes ?? new Uint8Array(12 + SAMPLE.length + 16), (byte, index) => (
          <button key={index} type="button" tabIndex={-1} data-changed={changed.has(index)} onClick={() => toggle(index)}>
            <motion.span
              key={byte}
              initial={changed.has(index) ? { opacity: 0, y: -8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {hex(byte)}
            </motion.span>
          </button>
        ))}
      </div>
      <div className="tamper-foot">
        <motion.p
          key={String(opens)}
          role="status"
          data-opens={opens}
          initial={{ x: 0 }}
          animate={opens ? { x: 0 } : { x: [0, -6, 5, -3, 0] }}
          transition={{ duration: 0.3 }}
        >
          <strong>{opens ? 'This file opens' : 'This file does not open'}</strong>
          <span>
            {opens
              ? 'Every byte is as it was written.'
              : `Authentication failed: ${changed.size} ${changed.size === 1 ? 'byte' : 'bytes'} changed.`}
          </span>
        </motion.p>
        <button
          type="button"
          className="button button-hero button-small"
          disabled={!bytes}
          onClick={() =>
            changed.size ? setChanged(new Set()) : toggle(Math.floor(Math.random() * bytes.length))
          }
        >
          {changed.size ? 'Undo the change' : 'Change one byte'}
        </button>
      </div>
    </div>
  )
}

export default function Backups() {
  return (
    <section className="section shell" id="backups">
      <h2>Backups that notice tampering</h2>
      <div className={canSeal ? 'split' : undefined}>
        <div className="prose">
          <p className="lead">
            Each backup is encrypted and authenticated as a whole, with a key used for that file only. If
            anything in the file changes, it does not open.
          </p>
          {canSeal && (
            <p>
              Try it. This sample was sealed in your browser with the same cipher Bynox uses. Select any byte to
              change it.
            </p>
          )}
        </div>
        {canSeal && <TamperDemo />}
      </div>
      <dl className="also">
        <div>
          <dt>Automatic, even when locked</dt>
          <dd>
            Daily, weekly or monthly, to a folder you choose. It works without unlocking the vault, and skips the
            file if nothing changed.
          </dd>
        </div>
        <div>
          <dt>Checked before restoring</dt>
          <dd>
            Bynox test-decrypts every encrypted field before it replaces anything, and keeps a safety copy of the
            current vault for 7 days.
          </dd>
        </div>
        <div>
          <dt>Works on a new phone</dt>
          <dd>
            Restore on another Android phone with the master password that was in use when the backup was made.
            Restoring is free.
          </dd>
        </div>
      </dl>
    </section>
  )
}
