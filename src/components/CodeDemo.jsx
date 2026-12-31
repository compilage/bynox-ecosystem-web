import { useEffect, useState } from 'react';
import { totp } from '../lib/totp.js';
import { useInBrowser } from '../motion/env.js';

const HASHES = ['SHA-1', 'SHA-256', 'SHA-512'];
const PERIODS = [10, 30, 60];

function Choice({ label, options, value, onChange }) {
  return (
    <div className="gen-row">
      <span className="gen-name">{label}</span>
      <div className="gen-togs" role="group" aria-label={label}>
        {options.map((option) => (
          <button key={option} className="gen-tog" type="button" aria-pressed={value === option} onClick={() => onChange(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function Tool() {
  const [digits, setDigits] = useState(6);
  const [period, setPeriod] = useState(30);
  const [hash, setHash] = useState('SHA-1');
  const [now, setNow] = useState(Date.now);
  const [code, setCode] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, []);

  const step = Math.floor(now / 1000 / period);
  useEffect(() => {
    let active = true;
    totp({ hash, digits, period, now: step * period * 1000 }).then((next) => active && setCode(next));
    return () => {
      active = false;
    };
  }, [hash, digits, period, step]);

  const left = period - (Math.floor(now / 1000) % period);
  const half = code.length / 2;

  return (
    <div className="gen-demo">
      <p className="gen-out code-value">
        <span className="visually-hidden">Current sample code: </span>
        {[...`${code.slice(0, half)} ${code.slice(half)}`].map((digit, i) => (
          <span className="dg" key={`${i}${code}`} style={{ '--i': i }}>{digit}</span>
        ))}
      </p>
      <p className="gen-note">Sample code. A new one in {left} seconds.</p>
      <Choice label="Digits" options={[6, 8]} value={digits} onChange={setDigits} />
      <Choice label="Seconds" options={PERIODS} value={period} onChange={setPeriod} />
      <Choice label="Hash" options={HASHES} value={hash} onChange={setHash} />
    </div>
  );
}

/** Live codes from the published RFC 6238 test keys. Browsers only offer the needed maths on HTTPS or localhost. */
export function CodeDemo() {
  const inBrowser = useInBrowser();
  return <div className="code-demo">{inBrowser && (window.crypto?.subtle ? <Tool /> : <p>This demo needs HTTPS.</p>)}</div>;
}
