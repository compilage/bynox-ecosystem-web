import { Icon } from '../components/Icon.jsx';
import { chance, easeOut, round, useDrawing } from './useDrawing.js';

const RINGS = [[50, 14], [74, 20], [98, 26], [122, 32]]; // radius, characters
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789#%*+=?@';
const LOGINS = ['Email', 'Bank', 'Shop', 'Work'];
const CYCLE = 6;
const lands = (ring) => 1.3 + ring * 0.5; // seconds into the cycle

function setup(svg) {
  const rings = [...svg.querySelectorAll('.cb-ring')];
  const dots = [...svg.querySelectorAll('.cb-dot')];
  const name = svg.querySelector('.cb-name');
  const card = svg.querySelector('.cb-card');
  rings.forEach((ring, r) => {
    const [radius, count] = RINGS[r];
    ring.innerHTML = Array.from({ length: count }, (_, i) => `<text transform="rotate(${round((i / count) * 360)}) translate(${radius})" y="4.5">${LETTERS[Math.floor(chance(r * 40 + i) * LETTERS.length)]}</text>`).join('');
  });
  const chosen = rings.map(() => null);

  return ({ time, x, y, near }) => {
    const cycle = Math.floor(time / CYCLE);
    const now = time - cycle * CYCLE;
    rings.forEach((ring, r) => {
      const count = RINGS[r][1];
      const steps = 5 + r * 2; // characters passed in each cycle
      const way = r % 2 ? 1 : -1;
      const passed = cycle * steps;
      const angle = ((way * (passed + steps * easeOut(now / lands(r)))) / count) * 360;
      const depth = near * (4 - r) * 0.011;
      ring.setAttribute('transform', `translate(${round(x * depth)} ${round(y * depth)}) rotate(${round(angle % 360)})`);

      const landed = now > lands(r) - 0.25;
      const index = landed ? (((-way * (passed + steps)) % count) + count) % count : null;
      if (chosen[r] !== index) {
        ring.children[chosen[r]]?.removeAttribute('data-on');
        ring.children[index]?.setAttribute('data-on', '');
        chosen[r] = index;
        for (const dot of [dots[r * 2], dots[r * 2 + 1]]) dot.toggleAttribute('data-on', landed);
      }
    });
    const login = LOGINS[cycle % LOGINS.length];
    if (name.textContent !== login) name.textContent = login;
    card.toggleAttribute('data-on', now > lands(3) + 0.1);
  };
}

/** Password Manager: rings of characters turn until one line is right, and the login is filled in. */
export function Combination() {
  const ref = useDrawing(setup, 5);
  return (
    <svg ref={ref} className="art" viewBox="-146 -146 426 292" fill="none" aria-hidden="true">
      {[38, 62, 86, 110, 134].map((radius) => <circle key={radius} className="art-line" r={radius} />)}
      {RINGS.map(([radius]) => <g key={radius} className="cb-ring"></g>)}
      <rect className="cb-slot" x="37" y="-12" width="98" height="24" rx="12" />
      <svg x="-14" y="-14" width="28" height="28"><Icon name="vault" className="art-icon" /></svg>
      <path className="cb-wire" d="M135 0H160" />
      <g className="cb-card">
        <rect className="art-plate" x="160" y="-50" width="118" height="100" rx="14" />
        <text className="cb-name art-name" x="174" y="-25"></text>
        <rect className="cb-field" x="172" y="-12" width="94" height="24" rx="7" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} className="cb-dot" cx={184 + i * 10} r="2.6" />)}
        <g className="cb-done">
          <path d="m175 31 3.5 3.5 7-8" />
          <text className="art-note" x="193" y="34">Filled in</text>
        </g>
      </g>
    </svg>
  );
}
