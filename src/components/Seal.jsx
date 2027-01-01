import { useEffect, useRef } from 'react';
import { canMove } from '../motion/env.js';
import { follow, sleep, wake } from '../motion/frame.js';
import { watchPointer } from '../motion/pointer.js';
import { held, turning } from '../motion/turn.js';
import { Icon } from './Icon.jsx';

const LINES = 7; // in each band
const POINTS = 168; // in each line
const MIDDLE = 88; // where the two bands meet
const WAVES = 12;
const SIDES = [['Your part', -0.42, 1], ['Our part', 0.42, -1]];
const EDGE = 124;
const FRAME = 1 / 65; // the seal turns slowly, so fast screens do not need more drawings than this

const round = (value) => Math.round(value * 10) / 10;
const clamp = (value) => Math.min(Math.max(value, 0), 1);
const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));

/** What each point needs, worked out once: its angle, its direction, and where it is on the fast and the slow wave. */
const CIRCLE = Array.from({ length: POINTS }, (_, i) => {
  const angle = (i / POINTS) * Math.PI * 2;
  return [angle, ...[1, WAVES, WAVES / 2].flatMap((n) => [Math.cos(n * angle), Math.sin(n * angle)])];
});

/**
 * One band of wavy rings, in tenths of a unit so that the path has short whole numbers.
 * `side` is 1 or -1, `apart` is its distance from the other band, `near` is [angle, strength].
 */
function band(side, turn, apart, [at, strength]) {
  const calm = 10 * (1 - apart / 60);
  const middle = 10 * (MIDDLE + side * apart);
  const [slowC, slowS] = [Math.cos(turn) * 5, side * Math.sin(turn) * 5];
  const places = CIRCLE.map(([angle, c, s, , , c6, s6]) => [
    calm * (strength ? 1 + strength * 0.55 * Math.exp(4 * (Math.cos(angle - at) - 1)) : 1),
    c6 * slowC + s6 * slowS,
    c,
    s,
  ]);
  let path = '';
  for (let line = 0; line < LINES; line++) {
    const phase = side * ((line / LINES) * Math.PI + turn);
    const [fastC, fastS] = [Math.cos(phase) * 20, Math.sin(phase) * 20];
    for (let i = 0; i < POINTS; i++) {
      const [size, slow, c, s] = places[i];
      const far = middle + (CIRCLE[i][3] * fastC - CIRCLE[i][4] * fastS + slow) * size;
      path += `${i ? 'L' : 'M'}${Math.round(c * far)} ${Math.round(s * far)}`;
    }
    path += 'Z';
  }
  return path;
}

/**
 * The woven line pattern that is printed on contracts. One band is the visitor's part and the other is ours.
 * They arrive apart, weave into one seal, and the weave opens towards the pointer.
 */
export function Seal() {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    const bands = svg.querySelectorAll('.seal-band');
    const draw = (turn, apart, near) => SIDES.forEach(([, , side], i) => bands[i].setAttribute('d', band(side, turn, apart, near)));
    svg.classList.add('ready');

    if (!canMove()) {
      draw(0.6, 0, [0, 0]);
      return;
    }

    const head = svg.closest('section');
    const eye = { at: 0, goalAt: 0, near: 0, goal: 0 };
    let time = turning() ? 3 : 0; // finished, if another drawing turns into it
    let drawn = -1;
    let visible = false;

    const step = (dt) => {
      if (held() && dt) return visible;
      time += dt;
      // The shortest way round to the pointer.
      const turn = Math.atan2(Math.sin(eye.goalAt - eye.at), Math.cos(eye.goalAt - eye.at));
      eye.at = follow(eye.at, eye.at + turn, 6, dt);
      eye.near = follow(eye.near, eye.goal, 4, dt);
      if (time - drawn < FRAME) return visible;
      drawn = time;
      draw(time * 0.35, 30 * (1 - smooth((time - 0.4) / 1.6)), [eye.at, eye.near]);
      return visible;
    };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake(step);
    });
    step(0);
    watch.observe(svg);

    const move = (e) => {
      const box = svg.getBoundingClientRect();
      const { x, y, width } = svg.viewBox.baseVal;
      const [px, py] = [((e.clientX - box.left) * width) / box.width + x, ((e.clientY - box.top) * width) / box.width + y];
      eye.goalAt = Math.atan2(py, px);
      if (!eye.goal && eye.near < 0.02) eye.at = eye.goalAt;
      eye.goal = Math.hypot(px, py) < EDGE * 2 ? 1 : 0;
    };
    const leave = () => (eye.goal = 0);
    const letGo = watchPointer(head, move, leave);
    return () => {
      watch.disconnect();
      sleep(step);
      letGo();
    };
  }, []);

  return (
    <svg ref={ref} className="seal" viewBox="-146 -146 426 292" fill="none" aria-hidden="true">
      <g className="cs-rings">
        <circle className="rr r1" r="140" />
      </g>
      <circle className="seal-edge" r={EDGE} />
      {SIDES.map(([name, angle], i) => {
        const [x, y] = [round(EDGE * Math.cos(angle)), round(EDGE * Math.sin(angle))];
        return (
          <g key={name} className={i ? 'seal-ours' : 'seal-yours'}>
            <path className="seal-band" transform="scale(0.1)" />
            <g className="seal-label" style={{ '--i': i }}>
              <path d={`M${x + 4} ${y}H${x + 24}`} />
              <circle cx={x} cy={y} r="3.6" />
              <text x={x + 32} y={y + 4.5}>{name}</text>
            </g>
          </g>
        );
      })}
      <g className="seal-core">
        <circle r="42" />
        <svg x="-17" y="-17" width="34" height="34"><Icon name="file-text" className="seal-icon" /></svg>
      </g>
    </svg>
  );
}
