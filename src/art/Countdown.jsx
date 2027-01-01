import { totp } from '../lib/totp.js';
import { canMove } from '../motion/env.js';
import { chance, clamp, round, useDrawing } from './useDrawing.js';

const PERIOD = 30;
const START = 92; // where the rays begin
const LENGTH = 36;
const TEST_CODE = '287082'; // the published result of RFC 6238 for its first test time

function setup(svg) {
  const [spent, lit, spark] = svg.querySelectorAll('.cd-spent, .cd-lit, .cd-spark');
  const digits = [...svg.querySelectorAll('.cd-digit')];
  const left = svg.querySelector('.cd-left');
  const moving = canMove();
  let code = moving ? '' : TEST_CODE;
  let period = null;

  return ({ time, x, y, near }) => {
    const now = Date.now() / 1000;
    const gone = moving ? now % PERIOD : 10.4; // seconds of this code
    const current = Math.floor(now / PERIOD);
    if (moving && current !== period) {
      period = current;
      // The same public test key as the live sample further down the page.
      if (window.crypto?.subtle) totp({ hash: 'SHA-1', digits: 6, period: PERIOD, now: now * 1000 }).then((next) => (code = next));
    }

    let [full, empty] = ['', ''];
    const at = Math.atan2(y, x);
    for (let i = 0; i < PERIOD; i++) {
      const angle = ((i + 0.5) / PERIOD) * Math.PI * 2 - Math.PI / 2;
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      const there = clamp(time * 26 - i) * clamp(gone * 34 - i); // they light up one after another
      const rest = clamp(i + 1 - gone) * there;
      const reach = near * 14 * Math.exp(5 * (Math.cos(angle - at) - 1));
      const line = (from, to) => `M${round(c * from)} ${round(s * from)}L${round(c * to)} ${round(s * to)}`;
      empty += line(START, START + 7);
      if (rest > 0.02) full += line(START, START + 7 + (LENGTH - 7 + reach) * rest);
      if (Math.floor(gone) === i) {
        const tip = START + 7 + (LENGTH - 7 + reach) * rest;
        spark.setAttribute('cx', round(c * tip));
        spark.setAttribute('cy', round(s * tip));
      }
    }
    spent.setAttribute('d', empty);
    lit.setAttribute('d', full);

    const settled = Math.min(gone, time);
    digits.forEach((digit, i) => {
      const turning = moving && (!code || settled < 0.5 + i * 0.12);
      const text = turning ? String(Math.floor(chance(Math.floor(time * 16) * 7 + i) * 10)) : code[i];
      if (digit.textContent !== text) digit.textContent = text;
      digit.toggleAttribute('data-turning', turning);
    });
    const text = String(Math.ceil(PERIOD - gone));
    if (left.textContent !== text) left.textContent = text;
  };
}

/** Authenticator: thirty rays for thirty seconds. One goes out each second, then a new code lights them all. */
export function Countdown() {
  const ref = useDrawing(setup, 5);
  return (
    <svg ref={ref} className="art" viewBox="-146 -146 426 292" fill="none" aria-hidden="true">
      <circle className="art-line" r="82" />
      <path className="cd-spent" />
      <path className="cd-lit" />
      <circle className="cd-spark" r="3.4" />
      {[-53, -33, -13, 13, 33, 53].map((x) => <text key={x} className="cd-digit" x={x} y="11" textAnchor="middle"></text>)}
      <path className="art-wire" d="M146 -20V20" />
      <text className="art-name" x="160" y="-8">Sample code</text>
      <text className="art-note" x="160" y="16">New one in <tspan className="cd-left"></tspan> s</text>
    </svg>
  );
}
