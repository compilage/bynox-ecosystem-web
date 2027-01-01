import { bell, easeOut, round, useDrawing } from './useDrawing.js';

// The releases, placed by their dates in 2026. Add the next one here and move the others to the left.
const PEAKS = [
  { name: '1.0', when: 'May', x: 54, row: 5, high: 48, wide: 19 },
  { name: '2.6', when: 'July', x: 166, row: 8, high: 80, wide: 25 },
  { name: '3.0.0', when: 'December', x: 318, row: 12, high: 146, wide: 38 },
];
const ROWS = 23;
const STEP = 4; // between two points of a line
const POINTS = 101;
const base = (row) => row * 6.6 - 30;

// The land without movement: for each peak, its height at every point of every line.
const LAND = PEAKS.map((peak) => Array.from({ length: ROWS * POINTS }, (_, n) => {
  const [row, x] = [Math.floor(n / POINTS), (n % POINTS) * STEP];
  const [aside, behind] = [x - peak.x, row - peak.row];
  const rough = 0.78 + 0.13 * Math.cos(aside * 0.19 + behind * 1.9) + 0.09 * Math.cos(aside * 0.43 - behind * 1.1);
  return peak.high * bell(aside, peak.wide) * bell(behind, 3.6) * rough;
}));

function setup(svg) {
  const path = svg.querySelector('.rg-lines');
  const labels = [...svg.querySelectorAll('.rg-label')];
  const highest = new Float32Array(POINTS);

  return ({ time, x, y, near }) => {
    const grown = PEAKS.map((_, i) => easeOut((time - 0.5 - i * 0.45) / 1.5));
    const pointerRow = (y + 30) / 6.6;
    highest.fill(1000);
    let d = '';
    // From the front to the back. A line is hidden where something in front of it is higher.
    for (let row = ROWS - 1; row >= 0; row--) {
      const floor = base(row);
      const lift = near * 24 * bell(row - pointerRow, 4);
      let down = false;
      for (let i = 0; i < POINTS; i++) {
        const n = row * POINTS + i;
        const across = i * STEP;
        const edge = Math.min(i, POINTS - 1 - i, 12) / 12;
        let up = (2 + 1.7 * Math.sin(across * 0.045 + row * 0.7 + time * 0.8) + 1.1 * Math.sin(across * 0.11 - row * 0.5 - time * 0.5)) * edge;
        for (let p = 0; p < PEAKS.length; p++) up += LAND[p][n] * grown[p];
        if (lift > 0.1) up += lift * bell(across - x, 34) * edge;
        const top = floor - up;
        if (top < highest[i] - 0.3) {
          highest[i] = top;
          d += `${down ? 'L' : 'M'}${across} ${round(top)}`;
          down = true;
        } else down = false;
      }
    }
    path.setAttribute('d', d);
    labels.forEach((label, i) => {
      // Above everything that is as wide as the text.
      const middle = Math.round(PEAKS[i].x / STEP);
      const top = Math.min(...highest.subarray(middle - 7, middle + 8));
      label.setAttribute('transform', `translate(${PEAKS[i].x} ${round(top - 9)})`);
      label.setAttribute('opacity', round(grown[i]));
    });
  };
}

/** Updates: a landscape in which every release is a mountain. */
export function Ridges() {
  const ref = useDrawing(setup, 9);
  return (
    <svg ref={ref} className="art" viewBox="-13 -148 426 284" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="rg-ink" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-95" y2="125">
          <stop offset="0" className="rg-high" />
          <stop offset="0.55" className="rg-middle" />
          <stop offset="1" className="rg-low" />
        </linearGradient>
      </defs>
      <path className="rg-lines" stroke="url(#rg-ink)" />
      {PEAKS.map(({ name, when }) => (
        <g key={name} className="rg-label">
          <text className="rg-name" textAnchor="middle" y="-14">{name}</text>
          <text className="art-note" textAnchor="middle">{when}</text>
        </g>
      ))}
    </svg>
  );
}
