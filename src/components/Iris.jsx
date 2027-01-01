import { useEffect, useRef } from 'react';
import { canMove, hasMouse } from '../motion/env.js';
import { follow, sleep, wake } from '../motion/frame.js';
import { held, turning } from '../motion/turn.js';

const LINES = 34;
const EDGE = 97; // where the lines end, in a drawing 200 wide
const REST = { open: 0.22, turn: 0, grow: 1, time: 0 };

// The points are placed like seeds in a sunflower: even, without rows.
const DOTS = Array.from({ length: 46 }, (_, i) => ({ angle: i * 2.39996, far: Math.sqrt((i + 0.5) / 46) }));
const round = (value) => Math.round(value * 100) / 100;

/** Fine lines that touch a circle and run on to the edge. A bigger circle looks like an iris that opens. */
function blades(radius, turn, direction, grow) {
  const length = Math.sqrt(EDGE ** 2 - radius ** 2) * grow * direction;
  let path = '';
  for (let i = 0; i < LINES; i++) {
    const angle = turn + (i / LINES) * Math.PI * 2;
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    path += `M${round(radius * c)} ${round(radius * s)}l${round(-s * length)} ${round(c * length)}`;
  }
  return path;
}

function shape({ open, turn, grow, time }) {
  const radius = 36 + open * 26;
  return {
    front: blades(radius, turn, 1, grow),
    back: blades(radius + 5, -turn * 0.7, -1, grow),
    dots: DOTS.map(({ angle, far }, i) => {
      const reach = far * (radius - 11) * grow;
      const wave = Math.sin(time * 1.5 - far * 5);
      return { cx: round(reach * Math.cos(angle + turn * 0.4)), cy: round(reach * Math.sin(angle + turn * 0.4)), r: round((1.15 + wave * 0.5 + (i % 7 === 0 ? 0.7 : 0)) * grow) };
    }),
  };
}

/** The middle of the Home instrument: your data is the light inside, and the iris opens as the pointer comes closer. */
export function Iris() {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    if (!canMove()) return;
    const [back, front, ...dots] = svg.querySelectorAll('path, circle');
    const now = turning() ? { ...REST, time: 3 } : { ...REST, grow: 0, open: 1 };
    let near = 0;
    let visible = false;

    const step = (dt) => {
      if (held() && dt) return visible;
      now.time += dt;
      now.grow = Math.max(now.grow, 1 - (1 - Math.min(Math.max(now.time - 0.5, 0) / 1.5, 1)) ** 4);
      const breath = 0.22 + 0.16 * Math.sin(now.time * 0.7);
      now.open = follow(now.open, breath + near * 0.78, 3.2, dt);
      now.turn += dt * (0.05 + near * 0.12);
      const next = shape(now);
      back.setAttribute('d', next.back);
      front.setAttribute('d', next.front);
      dots.forEach((dot, i) => {
        for (const name of ['cx', 'cy', 'r']) dot.setAttribute(name, next.dots[i][name]);
      });
      return visible;
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake(step);
    });
    step(0);
    svg.classList.add('ready');
    watch.observe(svg);

    const hero = svg.closest('section');
    const move = (e) => {
      const box = svg.getBoundingClientRect();
      const distance = Math.hypot(e.clientX - box.left - box.width / 2, e.clientY - box.top - box.height / 2);
      near = Math.min(Math.max(1.5 - distance / box.width, 0), 1);
    };
    const leave = () => (near = 0);
    if (hasMouse()) {
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', leave);
    }
    return () => {
      watch.disconnect();
      sleep(step);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  const { front, back, dots } = shape(REST);
  return (
    <svg ref={ref} className="iris" viewBox="-100 -100 200 200" fill="none" aria-hidden="true">
      <defs>
        {['front', 'back'].map((name) => (
          <radialGradient key={name} id={`iris-${name}`} className={`iris-${name}`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={EDGE}>
            <stop offset="0.36" stopOpacity="0.95" />
            <stop offset="1" stopOpacity="0.04" />
          </radialGradient>
        ))}
      </defs>
      <path d={back} stroke="url(#iris-back)" />
      <path d={front} stroke="url(#iris-front)" />
      {dots.map((dot, i) => (
        <circle key={i} {...dot} />
      ))}
    </svg>
  );
}
