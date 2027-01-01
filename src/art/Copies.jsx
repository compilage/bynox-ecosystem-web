import { clamp, easeOut, round, smooth, useDrawing } from './useDrawing.js';

const HALF = 62; // half the side of a plate
const GAP = 60; // between two plates
const FLOOR = 72;
const CYCLE = 3.8;
const MOVE = 1.5; // seconds that a new copy takes
const LABELS = ['Your vault', 'Newest copy', 'The one before'];

const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const ROWS = [-0.55, -0.18, 0.19, 0.56];
const GRID = [-0.7, -0.42, -0.14, 0.14, 0.42, 0.7];

function setup(svg) {
  const plates = [...svg.querySelectorAll('.cp-plate')].map((el) => [el, ...el.querySelectorAll('path')]);
  const labels = [...svg.querySelectorAll('.cp-label')];
  const wires = labels.map((label) => label.querySelector('path'));
  const posts = svg.querySelector('.cp-posts');

  return ({ time, x, near }) => {
    const turn = 0.05 * Math.sin(time * 0.5) + near * (x / 146) * 0.3;
    const [c, s] = [Math.cos(turn) * HALF, Math.sin(turn) * HALF];
    const spread = GAP * (1 + near * 0.14);
    /** A place on a plate, from -1 to 1, as a point of the drawing. */
    const at = (u, v, level) => {
      const [px, py] = [u * c - v * s, u * s + v * c];
      return [round((px - py) * 0.866), round((px + py) * 0.5 + FLOOR - level * spread)];
    };
    const outline = (level, shift = 0) => `${CORNERS.map(([u, v], i) => { const [a, b] = at(u, v, level); return `${i ? 'L' : 'M'}${a} ${round(b + shift)}`; }).join('')}Z`;

    const since = Math.max(time - 1, 0);
    const count = Math.floor(since / CYCLE);
    const rise = smooth((since - count * CYCLE) / MOVE);
    // From the bottom: the vault, the copy being made, the last one, and the one that is removed.
    const levels = [0, rise, 1 + rise, 2 + rise];
    const shown = [clamp(time * 2), time > 1 ? clamp(rise * 5) : 0, count > 0 ? 1 : 0, count > 1 ? 1 - clamp(rise * 1.5) : 0];

    plates.forEach(([el, side, face, marks], i) => {
      const level = levels[i] - (i ? 0 : (1 - easeOut(time / 0.8)) * 0.3);
      const edge = i ? 3 : 9;
      el.setAttribute('opacity', round(shown[i]));
      side.setAttribute('d', outline(level, edge));
      face.setAttribute('d', outline(level));
      const line = ([a, b], [d, e]) => `M${a} ${b}L${d} ${e}`;
      marks.setAttribute('d', i
        ? GRID.flatMap((u) => GRID.map((v) => `M${at(u, v, level).join(' ')}h0`)).join('')
        : ROWS.map((v, n) => line(at(-0.68, v, 0), at(-0.5, v, 0)) + line(at(-0.3, v, 0), at(n % 2 ? 0.35 : 0.68, v, 0))).join(''));
    });

    const top = Math.max(0, ...levels.filter((_, i) => shown[i] > 0.05 && i < 3));
    posts.setAttribute('d', [[-1, 1], [1, -1], [1, 1]].map(([u, v]) => { const [a, b] = at(u, v, 0); return `M${a} ${b}L${a} ${at(u, v, top)[1]}`; }).join(''));

    labels.forEach((label, i) => {
      const [edge, height] = at(1, -1, i);
      label.setAttribute('opacity', i === 0 ? shown[0] : round(smooth((since - (i - 1) * CYCLE - MOVE * 0.7) * 2)));
      label.setAttribute('transform', `translate(0 ${height})`);
      wires[i].setAttribute('d', `M${round(edge + 6)} 0H142`);
    });
  };
}

/** Backups: a copy lifts off the vault and joins the stack. The newest two stay, as in the app. */
export function Copies() {
  const ref = useDrawing(setup, 8.4);
  return (
    <svg ref={ref} className="art" viewBox="-130 -146 426 292" fill="none" aria-hidden="true">
      <path className="cp-posts" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className={i ? 'cp-plate cp-copy' : 'cp-plate'}>
          <path className="cp-side" />
          <path className="cp-face" />
          <path className="cp-marks" />
        </g>
      ))}
      {LABELS.map((name) => (
        <g key={name} className="cp-label">
          <path className="art-wire" />
          <text className="art-name" x="152" y="4.5">{name}</text>
        </g>
      ))}
    </svg>
  );
}
