import { useEffect, useRef, useState } from 'react';
import { SETS, generate, strength } from '../lib/password.js';
import { canMove, useInBrowser } from '../motion/env.js';
import { sleep, wake } from '../motion/frame.js';
import { Icon } from './Icon.jsx';

const LABELS = { upper: 'A-Z', lower: 'a-z', digits: '0-9', symbols: '#$&' };
const NOISE = SETS.upper + SETS.lower + SETS.digits;
const DECODE_SECONDS = 0.5;
// The app allows 4, but its score would call such a short password strong.
const MIN = 8;
const MAX = 64;

/** Characters settle from left to right into the real password. */
function DecodedText({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!canMove()) {
      el.textContent = text;
      return;
    }
    let time = 0;
    const step = (dt) => {
      time += dt;
      const fixed = Math.floor((time / DECODE_SECONDS) * text.length);
      let out = text.slice(0, fixed);
      for (let i = out.length; i < text.length; i++) out += NOISE[Math.floor(Math.random() * NOISE.length)];
      el.textContent = out;
      return fixed < text.length;
    };
    wake(step);
    return () => sleep(step);
  }, [text]);
  return <div className="gen-out" ref={ref} aria-hidden="true" />;
}

function Tool() {
  const [options, setOptions] = useState({ length: 16, types: Object.keys(LABELS), avoidLookAlikes: true });
  const [password, setPassword] = useState(() => generate(options));
  const [copied, setCopied] = useState(false);

  const update = (changes) => {
    const next = { ...options, ...changes };
    setOptions(next);
    setPassword(generate(next));
    setCopied(false);
  };
  const toggle = (type) => {
    const types = options.types.includes(type) ? options.types.filter((t) => t !== type) : [...options.types, type];
    if (types.length) update({ types }); // one set always stays on
  };
  const copy = () =>
    navigator.clipboard?.writeText(password).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      },
      () => {},
    );

  // The app's own score: 33 or lower is weak, 34 to 66 is fair.
  const score = strength(password);
  const level = score <= 33 ? 1 : score <= 66 ? 2 : score < 100 ? 3 : 4;
  const { length, types, avoidLookAlikes } = options;

  return (
    <div className="gen-demo">
      <DecodedText text={password} />
      <p className="visually-hidden" role="status">Sample password: {password}</p>
      <div className="gen-meter">
        <div className="bars">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={i < level ? `on-${level}` : ''} style={{ '--i': i }} />
          ))}
        </div>
        <span className="gen-label">{['weak', 'fair', 'strong', 'strong'][level - 1]} {score}/100</span>
      </div>
      <div className="gen-controls">
        <div className="gen-row">
          <label htmlFor="gen-len">Length</label>
          <input
            type="range"
            id="gen-len"
            min={MIN}
            max={MAX}
            value={length}
            style={{ '--fill': `${((length - MIN) / (MAX - MIN)) * 100}%` }}
            onChange={(e) => update({ length: Number(e.target.value) })}
          />
          <span className="val">{length}</span>
        </div>
        <div className="gen-togs" role="group" aria-label="Characters">
          {Object.entries(LABELS).map(([type, label]) => (
            <button key={type} className="gen-tog" type="button" aria-pressed={types.includes(type)} onClick={() => toggle(type)}>
              {label}
            </button>
          ))}
          <button className="gen-tog" type="button" aria-pressed={avoidLookAlikes} onClick={() => update({ avoidLookAlikes: !avoidLookAlikes })}>
            Skip I l 1 O 0
          </button>
        </div>
        <div className="gen-actions">
          <button className="btn btn-primary btn-sm regen" type="button" onClick={() => update({})}>
            <Icon name="refresh-cw" />
            Regenerate
          </button>
          <button className={copied ? 'btn btn-ghost btn-sm copied' : 'btn btn-ghost btn-sm'} type="button" onClick={copy}>
            <Icon name="copy" className="icon ic-copy" />
            <Icon name="check" className="icon ic-check" />
            <span className="btn-label" aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
      <p className="gen-note">Demo only — generated on this page, never sent anywhere.</p>
    </div>
  );
}

/** The password is random, so it is made in the browser and not in the prerendered page. */
export function Generator() {
  return <div className="gen-space">{useInBrowser() && <Tool />}</div>;
}
