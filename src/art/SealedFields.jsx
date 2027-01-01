import { Icon } from '../components/Icon.jsx';
import { follow } from '../motion/frame.js';
import { chance, easeOut, round, useDrawing } from './useDrawing.js';

const SIZE = 31;
const SIGNS = '0123456789abcdef';
// Only what the app really encrypts. The Security page has both lists.
const FIELDS = [
  ['Password', 'lock'], ['Card number', 'credit-card'], ['Username', 'user-round'], ['Item title', 'file-text'],
  ['CVV', 'credit-card'], ['Old password', 'clock'], ['Card holder', 'id-card'], ['Recent search', 'search'],
  ['Nickname', 'star'], ['Card PIN', 'credit-card'], ['Expiry date', 'timer'],
];
const TURN = 2.6; // seconds until the next one opens

const CELLS = [];
for (let r = -2; r <= 2; r++)
  for (let q = Math.max(-2, -2 - r); q <= Math.min(2, 2 - r); q++) CELLS.push({ x: round(Math.sqrt(3) * SIZE * (q + r / 2)), y: round(1.5 * SIZE * r), far: Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) });
// Neighbors in this order are never the same field.
CELLS.forEach((cell, i) => (cell.field = FIELDS[(i * 4 + 3) % FIELDS.length]));

const HEX = `${[0, 1, 2, 3, 4, 5].map((i) => `${i ? 'L' : 'M'}${round((SIZE - 3) * Math.sin((i * Math.PI) / 3))} ${round((SIZE - 3) * Math.cos((i * Math.PI) / 3))}`).join('')}Z`;
const cipher = (n) => [0, 1, 2, 3].map((i) => SIGNS[Math.floor(chance(n * 5 + i) * 16)]).join('');

function setup(svg) {
  const cells = [...svg.querySelectorAll('.sf-cell')].map((el, i) => ({ ...CELLS[i], el, text: el.querySelector('text'), icon: el.querySelector('.sf-icon'), open: 0 }));
  const [wire, label, name] = svg.querySelectorAll('.sf-wire, .sf-label, .art-name');
  let height = null;
  let noise = 0;
  cells.forEach((cell, i) => (cell.text.textContent = cipher(i)));

  return ({ time, dt, x, y, near }) => {
    const still = dt === 0 && time > 0;
    let chosen = Math.floor(chance(Math.floor(time / TURN) + 3) * cells.length);
    if (near > 0.4) {
      const distance = cells.map((cell) => Math.hypot(cell.x - x, cell.y - y));
      const nearest = distance.indexOf(Math.min(...distance));
      if (distance[nearest] < SIZE * 1.6) chosen = nearest;
    }
    const ready = time > 1.3;
    const target = cells[chosen];

    cells.forEach((cell, i) => {
      const goal = ready && i === chosen ? 1 : 0;
      cell.open = still ? goal : follow(cell.open, goal, 9, dt);
      // The others make room.
      const [dx, dy] = [cell.x - target.x, cell.y - target.y];
      const push = i === chosen ? 0 : (target.open * 150) / Math.max(dx * dx + dy * dy, 900) ** 0.5;
      const length = Math.hypot(dx, dy) || 1;
      cell.px = still ? (dx / length) * push : follow(cell.px ?? 0, (dx / length) * push, 9, dt);
      cell.py = still ? (dy / length) * push : follow(cell.py ?? 0, (dy / length) * push, 9, dt);
      const grown = easeOut((time - 0.25 - cell.far * 0.22) / 0.7);
      cell.el.setAttribute('transform', `translate(${round(cell.x + cell.px)} ${round(cell.y + cell.py)}) scale(${(grown * (1 + cell.open * 0.14)).toFixed(3)})`);
      cell.el.toggleAttribute('data-open', cell.open > 0.5);
      cell.text.setAttribute('opacity', round(1 - cell.open));
      cell.icon.setAttribute('opacity', round(cell.open));
    });
    if (time > noise) {
      noise = time + 0.09;
      const i = Math.floor(chance(time) * cells.length);
      cells[i].text.textContent = cipher(time + i);
    }

    height = height === null || still ? target.y : follow(height, target.y, 8, dt);
    wire.setAttribute('d', `M${round(target.x)} ${round(height)}H148`);
    wire.setAttribute('opacity', ready ? 1 : 0);
    label.setAttribute('transform', `translate(158 ${round(height)})`);
    label.setAttribute('opacity', ready ? 1 : 0);
    if (name.textContent !== target.field[0]) name.textContent = target.field[0];
  };
}

/** Security: every field is sealed on its own. One opens while it is needed, and the others stay as they are. */
export function SealedFields() {
  const ref = useDrawing(setup, 6);
  return (
    <svg ref={ref} className="art" viewBox="-146 -146 426 292" fill="none" aria-hidden="true">
      <path className="sf-wire art-wire" />
      {CELLS.map(({ x, y, field }) => (
        <g key={`${x} ${y}`} className="sf-cell">
          <path d={HEX} />
          <text textAnchor="middle" y="4"></text>
          <g className="sf-icon"><svg x="-11" y="-11" width="22" height="22"><Icon name={field[1]} className="art-icon" /></svg></g>
        </g>
      ))}
      <g className="sf-label">
        <text className="art-name" y="-2"></text>
        <text className="art-note" y="15">Open. {CELLS.length - 1} stay sealed</text>
      </g>
    </svg>
  );
}
