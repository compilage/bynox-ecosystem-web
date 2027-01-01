import { bell, clamp, round, smooth, useDrawing } from './useDrawing.js';

const GAP = 12.4;
const HOLD = 3.4; // seconds for each sign
const WAVE = 1.1;
const THICK = 12;

/** How far a point is from a line through the given places. */
function distance(x, y, line) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const [[ax, ay], [bx, by]] = [line[i - 1], line[i]];
    const [dx, dy] = [bx - ax, by - ay];
    const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1));
    best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t));
  }
  return best;
}

const bow = Array.from({ length: 14 }, (_, i) => ((-175 + i * 19) * Math.PI) / 180).map((a) => [40 * Math.cos(a), -52 + 38 * Math.sin(a)]);
const QUESTION = [...bow, [0, 4], [0, 20]];
const TICK = [[-58, -14], [-18, 30], [62, -62]];
const inside = (d) => smooth((THICK - d) / 9 + 0.35);

// Dots in rows, kept inside the speech bubble.
const DOTS = [];
for (let row = 0; row < 18; row++)
  for (let col = 0; col < 21; col++) {
    const [x, y] = [(col - 10) * GAP, -122 + row * GAP];
    if (Math.hypot(Math.max(Math.abs(x) - 108, 0), Math.max(Math.abs(y + 16.6) - 89, 0)) > 20) continue;
    DOTS.push({ x, y, asks: Math.max(inside(distance(x, y, QUESTION)), smooth((15 - Math.hypot(x, y - 55)) / 9 + 0.35)), answers: inside(distance(x, y, TICK)), order: (x + y + 250) / 500 });
  }

const circle = (x, y, r) => `M${round(x - r)} ${round(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

function setup(svg) {
  const [small, big] = svg.querySelectorAll('.an-small, .an-big');
  const labels = svg.querySelectorAll('.an-label');

  return ({ time, x, y, near }) => {
    const since = Math.max(time - 0.9, 0);
    const turn = Math.floor(since / HOLD);
    const wave = (since - turn * HOLD) / WAVE; // passes over the dots at the start of every turn
    const answer = turn % 2 === 1;
    let [calm, strong] = ['', ''];
    for (const dot of DOTS) {
      const passed = smooth((wave * 1.5 - dot.order) * 3);
      const before = turn === 0 ? 0 : answer ? dot.asks : dot.answers;
      const after = answer ? dot.answers : dot.asks;
      const size = before + (after - before) * passed;
      const crest = 4 * passed * (1 - passed);
      const away = Math.hypot(dot.x - x, dot.y - y);
      const push = near * 9 * bell(away, 34);
      const [px, py] = [dot.x + ((dot.x - x) / (away || 1)) * push, dot.y + ((dot.y - y) / (away || 1)) * push];
      const there = smooth(time * 2.2 - dot.order * 1.4);
      const r = round((1.1 + size * 4.3 + crest * 1.5) * there);
      if (r < 0.2) continue;
      if (size > 0.28) strong += circle(px, py, r);
      else calm += circle(px, py, r);
    }
    small.setAttribute('d', calm);
    big.setAttribute('d', strong);
    const second = answer ? wave > 0.5 : wave < 0.5 && turn > 0;
    labels[0].toggleAttribute('data-lit', !second);
    labels[1].toggleAttribute('data-lit', second);
  };
}

/** Support: a question made of dots, which turns into its answer. */
export function Answers() {
  const ref = useDrawing(setup, 3);
  return (
    <svg ref={ref} className="art" viewBox="-150 -146 426 292" fill="none" aria-hidden="true">
      <path className="an-bubble" d="M-110 -142H110A32 32 0 0 1 142 -110V78A32 32 0 0 1 110 110H-46L-84 142V110H-110A32 32 0 0 1 -142 78V-110A32 32 0 0 1 -110 -142Z" />
      <path className="an-small" />
      <path className="an-big" />
      {['You ask', 'We answer'].map((name, i) => (
        <g key={name} className="an-label">
          <path className="art-wire" d={`M142 ${i * 48 - 40}H164`} />
          <circle cx="142" cy={i * 48 - 40} r="3.6" />
          <text className="art-name" x="173" y={i * 48 - 35.5}>{name}</text>
        </g>
      ))}
    </svg>
  );
}
