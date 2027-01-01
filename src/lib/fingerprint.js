// A fingerprint, drawn by rule: rings around an off-center core, and shallow arches below them, cut to the
// shape of a fingertip. It is nobody's. The middle is 0, 0 and it is 168 wide and 224 high.
const WIDE = 84;
const HIGH = 112;
const GAP = 6.6; // between two ridges
const STEP = 3.6; // between two points on a ridge

const inside = (x, y, edge = 0) => (x / (WIDE - edge)) ** 2 + (y / (HIGH - edge)) ** 2 < 1;
const base = (x) => 46 + 0.0042 * x * x; // below this line the ridges are arches
/** The same "random" number for the same input, so the print never changes. */
export const chance = (n) => Math.abs(Math.sin(n * 127.1 + 11.7) * 43758.5453) % 1;

function ring(k) {
  const a = 3.2 + k * GAP;
  const drift = 1 / (1 + k * 0.35);
  return (t) => {
    const wobble = 1 + 0.07 * Math.sin(2 * t + 0.6 + k * 0.16) + 0.025 * Math.sin(3 * t - k * 0.3);
    const tall = Math.sin(t) > 0 ? 1.42 : 1.16;
    return [7 * drift + a * wobble * Math.cos(t), -14 * (0.45 + 0.55 * drift) + a * wobble * tall * Math.sin(t)];
  };
}

/** Points at even distances, each with its direction. Ends and small breaks are where a real print has them too. */
function walk(curve, from, to, keep, seed) {
  const points = [];
  const fine = 900;
  let [px, py] = curve(from);
  let length = 0;
  let next = 0;
  const breaks = [0, 1, 2].map((n) => 20 + chance(seed + n * 3.3) * 420);
  for (let i = 1; i <= fine; i++) {
    const [x, y] = curve(from + ((to - from) * i) / fine);
    const part = Math.hypot(x - px, y - py);
    length += part;
    if (length >= next) {
      next += STEP;
      const broken = breaks.some((at) => Math.abs(length - at) < 3.4);
      if (keep(x, y) && !broken) points.push({ x, y, dx: (x - px) / part, dy: (y - py) / part });
    }
    [px, py] = [x, y];
  }
  return points;
}

export function fingerprint() {
  const points = [];
  for (let k = 0; k < 17; k++) {
    const turn = chance(k) * 6.28;
    points.push(...walk(ring(k), turn, turn + Math.PI * 2, (x, y) => inside(x, y, chance(k * 7) * 3) && y < base(x) - 3.5, k));
  }
  for (let j = 0; j < 11; j++) {
    const arch = (x) => [x, base(x) + j * GAP + 1.3 * Math.sin(x * 0.05 + j)];
    points.push(...walk(arch, -WIDE, WIDE, (x, y) => inside(x, y, chance(j * 5) * 3), 40 + j));
  }
  return points.map((point, i) => ({ ...point, half: STEP / 2, chance: chance(i + 0.5) }));
}
