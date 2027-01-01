import { useEffect, useRef } from 'react';
import { chance, fingerprint } from '../lib/fingerprint.js';
import { canMove, hasMouse } from '../motion/env.js';
import { follow, sleep, wake, watchScroll } from '../motion/frame.js';

const SENT = ['Crash reports', 'App opens', 'Purchase checks'];
const RING = 146;
const LENS = 50; // how far around the pointer the print hides
const SCAN = { every: 7.5, takes: 3.4, wide: 30 }; // seconds, seconds, size

const round = (value) => Math.round(value * 10) / 10;
const clamp = (value) => Math.min(Math.max(value, 0), 1);
const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));

/** One point of a ridge. Hidden at 0 it is a piece of the line, at 1 a dot that has left its place. */
function mark({ x, y, dx, dy, half, chance: own }, hidden, spread) {
  const angle = own * 6.283;
  const away = hidden * spread * (0.35 + chance(own * 9));
  const reach = half * (1 - hidden);
  const [cx, cy] = [x + Math.cos(angle) * away, y + Math.sin(angle) * away];
  return `M${round(cx - dx * reach)} ${round(cy - dy * reach)}l${round(dx * reach * 2)} ${round(dy * reach * 2)}`;
}

/**
 * A fingerprint that cannot be read: where somebody looks closely, its lines fall apart into dots.
 * The iris on Home does the opposite and opens. The labels are the three things that the app sends.
 */
export function Fingerprint() {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    const [lines, dots] = svg.querySelectorAll('.fp-lines, .fp-dots');
    const points = fingerprint().map((point) => ({ ...point, far: Math.hypot(point.x, point.y), whole: mark(point, 0, 0) }));

    /** `hide` gives each point a number from 0, in its line, to 1, a loose dot. */
    const draw = (hide, spread) => {
      let [line, loose] = ['', ''];
      for (const point of points) {
        const hidden = hide(point);
        if (hidden < 0.01) line += point.whole;
        else if (hidden < 0.6) line += mark(point, hidden, spread);
        else loose += mark(point, hidden, spread);
      }
      lines.setAttribute('d', line);
      dots.setAttribute('d', loose);
    };
    svg.classList.add('ready');

    if (!canMove()) {
      draw(({ x, y }) => smooth(1.5 - Math.hypot(x - 40, y - 34) / 34), 7);
      return;
    }

    const head = svg.closest('section');
    const eye = { x: 0, y: 0, goalX: 0, goalY: 0, near: 0, goal: 0 };
    let time = 0;
    let gone = 0;
    let goneGoal = 0;
    let visible = false;
    let calm = false; // the whole print is drawn and nothing is happening to it

    const step = (dt) => {
      time += dt;
      eye.x = follow(eye.x, eye.goalX, 9, dt);
      eye.y = follow(eye.y, eye.goalY, 9, dt);
      eye.near = follow(eye.near, eye.goal, 5, dt);
      gone = follow(gone, goneGoal, 10, dt);

      const grown = (time - 0.5) * 115; // the lines form from the middle outwards
      const forming = grown < 190;
      const scan = ((time - 4) % SCAN.every) / SCAN.takes;
      const scanning = time > 4 && scan < 1;
      const at = -150 + scan * 300;

      const busy = forming || scanning || eye.near > 0 || gone > 0;
      if (busy || !calm) {
        draw(({ x, y, far }) => {
          let hidden = forming ? 1 - smooth((grown - far) / 55) : 0;
          if (scanning) hidden = Math.max(hidden, smooth(1 - Math.abs(y - at) / SCAN.wide));
          if (eye.near) hidden = Math.max(hidden, eye.near * smooth(1.6 * (1 - Math.hypot(x - eye.x, y - eye.y) / LENS)));
          if (gone) hidden = Math.max(hidden, smooth(gone * 2.4 - (y + 112) / 224));
          return hidden;
        }, forming ? 30 - 22 * clamp(time / 2) : 8);
      }
      calm = !busy;
      return visible;
    };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake(step);
    });
    step(0);
    watch.observe(svg);
    const stop = watchScroll((y) => (goneGoal = clamp((y - 40) / 340)));

    const move = (e) => {
      const box = svg.getBoundingClientRect();
      const scale = svg.viewBox.baseVal.width / box.width;
      eye.goalX = (e.clientX - box.left) * scale + svg.viewBox.baseVal.x;
      eye.goalY = (e.clientY - box.top) * scale + svg.viewBox.baseVal.y;
      // Comes in from the side it was touched on, not from the last place.
      if (!eye.near) [eye.x, eye.y] = [eye.goalX, eye.goalY];
      eye.goal = Math.hypot(eye.goalX, eye.goalY) < RING + LENS ? 1 : 0;
    };
    const leave = () => (eye.goal = 0);
    if (hasMouse()) {
      head.addEventListener('pointermove', move);
      head.addEventListener('pointerleave', leave);
    }
    return () => {
      watch.disconnect();
      stop();
      sleep(step);
      head.removeEventListener('pointermove', move);
      head.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <svg ref={ref} className="fp" viewBox="-156 -156 466 312" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fp-ink" gradientUnits="userSpaceOnUse" x1="-70" y1="-100" x2="70" y2="110">
          <stop offset="0.1" className="fp-from" />
          <stop offset="1" className="fp-to" />
        </linearGradient>
        <radialGradient id="fp-glow">
          <stop offset="0" className="fp-from" />
          <stop offset="1" className="fp-from" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="fp-glow" r="140" fill="url(#fp-glow)" />
      <g className="cs-rings">
        <circle className="rr r1" r={RING} />
        <circle className="rs" r={RING - 13} />
        <circle className="rr r3" r={RING - 6} />
      </g>
      <path className="fp-lines" stroke="url(#fp-ink)" />
      <path className="fp-dots" />
      {SENT.map((name, i) => {
        const angle = (i - 1) * 0.5;
        const [x, y] = [round(RING * Math.cos(angle)), round(RING * Math.sin(angle))];
        return (
          <g key={name} className="fp-sent" style={{ '--i': i }}>
            <path d={`M${x} ${y}H${x + 20}`} />
            <circle cx={x} cy={y} r="3.6" />
            <text x={x + 28} y={y + 4.5}>{name}</text>
          </g>
        );
      })}
    </svg>
  );
}
