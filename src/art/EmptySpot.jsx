import { round, useDrawing } from './useDrawing.js';

const GAP = 20;
const LENS = 46;
const HOLE = { x: 72, y: 0, wide: 48, high: 62 }; // half its size

const MARKS = [];
for (let y = -120; y <= 120; y += GAP)
  for (let x = -128; x <= 272; x += GAP) if (Math.abs(x - HOLE.x) > HOLE.wide + 5 || Math.abs(y - HOLE.y) > HOLE.high + 5) MARKS.push([x, y]);

function setup(svg) {
  const [far, close, lens] = svg.querySelectorAll('.es-far, .es-close, .es-lens');

  return ({ time, x, y, near }) => {
    // It looks around by itself, and goes with the pointer when there is one.
    const look = [HOLE.x + 120 * Math.sin(time * 0.55 + 0.4), 62 * Math.sin(time * 0.93)];
    const [cx, cy] = [look[0] + (x - look[0]) * near, look[1] + (y - look[1]) * near];
    let [calm, big] = ['', ''];
    for (const [mx, my] of MARKS) {
      const [dx, dy] = [mx - cx, my - cy];
      const d = Math.hypot(dx, dy);
      const power = d < LENS ? 1 - (d / LENS) ** 2 : 0;
      const grow = 1 + power * 0.45;
      const [px, py] = [cx + dx * grow, cy + dy * grow];
      const size = 2.2 + power * 4.5;
      const cross = `M${round(px - size)} ${round(py)}h${round(size * 2)}M${round(px)} ${round(py - size)}v${round(size * 2)}`;
      if (power) { if (Math.hypot(px - cx, py - cy) < LENS - 4) big += cross; } else calm += cross;
    }
    far.setAttribute('d', calm);
    close.setAttribute('d', big);
    lens.setAttribute('transform', `translate(${round(cx)} ${round(cy)})`);
  };
}

/** Page not found: a lens searches a field of marks, and where the page should be there is nothing. */
export function EmptySpot() {
  const ref = useDrawing(setup, 1.5);
  const { x, y, wide, high } = HOLE;
  return (
    <svg ref={ref} className="art" viewBox="-146 -146 426 292" fill="none" aria-hidden="true">
      <path className="es-far" />
      <path className="es-page" d={`M${x - wide} ${y - high}H${x + wide - 24}L${x + wide} ${y - high + 24}V${y + high}H${x - wide}ZM${x + wide - 24} ${y - high}V${y - high + 24}H${x + wide}`} />
      <path className="es-close" />
      <g className="es-lens">
        <circle r={LENS} />
        <path d={`M${round(LENS * 0.72)} ${round(LENS * 0.72)}l24 24`} />
      </g>
    </svg>
  );
}
