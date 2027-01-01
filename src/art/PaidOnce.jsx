import { PLANS } from '../content/plans.js';
import { bell, clamp, easeOut, round, useDrawing } from './useDrawing.js';

// One arc for each row of the plan table, so the drawing always matches it.
const FREE = PLANS.rows.filter(([, free]) => free === 'Yes').length;
const ARCS = PLANS.rows.map((_, i) => 58 + i * 10.5 + (i < FREE ? 0 : 9));
const COIN = 21;
const DROP = 1.3; // the second in which the coin starts to fall
const LAND = DROP + 0.5;

const arc = (r) => `M${-r} 0A${r} ${r} 0 0 1 ${r} 0`;
const middle = (from, to) => (ARCS[from] + ARCS[to]) / 2;

/** The height of the coin above its place: one fall, then two small hops. Nothing falls again. */
function height(time) {
  const fall = (time - DROP) / (LAND - DROP);
  if (fall < 1) return 170 * (1 - Math.max(fall, 0) ** 2);
  const hop = (start, length, high) => { const p = (time - LAND - start) / length; return p > 0 && p < 1 ? 4 * high * p * (1 - p) : 0; };
  return hop(0, 0.36, 20) + hop(0.36, 0.2, 6);
}

function setup(svg) {
  const lines = [...svg.querySelectorAll('.po-lit')];
  const lights = [...svg.querySelectorAll('.po-light')];
  const [coin, back, face, mark] = svg.querySelectorAll('.po-coin, .po-back, .po-face, .po-mark');
  const premium = svg.querySelector('.po-premium');

  return ({ time, x, y, near }) => {
    const far = Math.hypot(x, y);
    ARCS.forEach((radius, i) => {
      const start = i < FREE ? 0.3 + i * 0.1 : LAND + (i - FREE) * 0.1;
      const drawn = easeOut((time - start) / 0.9);
      lines[i].setAttribute('stroke-dashoffset', (1 - drawn).toFixed(3));
      lines[i].setAttribute('stroke-width', round(2.6 + near * 3.4 * bell(far - radius, 15)));
      // A light runs along each feature that is on.
      const swing = Math.PI * (0.5 + 0.5 * Math.cos((time - start) * (0.5 + 0.09 * ((i * 4) % 7))));
      lights[i].setAttribute('cx', round(-radius * Math.cos(Math.PI - swing)));
      lights[i].setAttribute('cy', round(-radius * Math.sin(swing)));
      lights[i].setAttribute('opacity', round(clamp((time - start - 0.8) * 2)));
    });
    premium.toggleAttribute('data-on', time > LAND);

    const settled = clamp((time - LAND) / 1.2);
    const turn = (1 - easeOut(settled)) * 9 + settled * (0.35 * Math.sin(time * 0.8) + near * clamp(Math.abs(x) / 160) * Math.sign(x) * 0.9);
    const wide = Math.max(Math.abs(Math.cos(turn)), 0.06);
    coin.setAttribute('transform', `translate(0 ${round(-COIN - 3 - height(time))})`);
    coin.setAttribute('opacity', clamp((time - DROP) * 12));
    for (const side of [back, face]) side.setAttribute('rx', round(COIN * wide));
    back.setAttribute('cx', round(-5 * Math.sin(turn)));
    mark.setAttribute('transform', `scale(${wide.toFixed(3)} 1)`);
  };
}

/** Pricing: the free features are lit from the start. One coin falls, once, and the others stay lit. */
export function PaidOnce() {
  const ref = useDrawing(setup, 8);
  const last = ARCS.length - 1;
  const groups = [['Free', 'No item limit', middle(0, FREE - 1) - 8], ['Premium', 'Paid once', middle(FREE, last) + 5, 'po-premium']];
  return (
    <svg ref={ref} className="art" viewBox="-213 -200 426 260" fill="none" aria-hidden="true">
      {ARCS.map((radius, i) => (
        <g key={radius} className={i < FREE ? 'po-arc' : 'po-arc po-more'}>
          <path className="po-base" d={arc(radius)} />
          <path className="po-lit" d={arc(radius)} pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
          <circle className="po-light" r="3" opacity="0" />
        </g>
      ))}
      <path className="art-line" d="M-196 8H196" />
      {groups.map(([name, note, x, className]) => (
        <g key={name} className={className} textAnchor="middle">
          <text className="art-name" x={x} y="28">{name}</text>
          <text className="art-note" x={x} y="45">{note}</text>
        </g>
      ))}
      <g className="po-coin" opacity="0">
        <ellipse className="po-back" ry={COIN} />
        <ellipse className="po-face" ry={COIN} />
        <text className="po-mark" textAnchor="middle" y="5">1×</text>
      </g>
    </svg>
  );
}
