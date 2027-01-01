import { useEffect, useRef } from 'react';
import { canMove } from '../motion/env.js';
import { follow, sleep, wake } from '../motion/frame.js';
import { watchPointer } from '../motion/pointer.js';
import { held, turning } from '../motion/turn.js';

const FRAME = 1 / 65; // fast screens do not need more drawings than this
const AROUND = 60; // how far outside the drawing the pointer still counts

export const round = (value) => Math.round(value * 10) / 10;
export const clamp = (value) => Math.min(Math.max(value, 0), 1);
export const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));
export const easeOut = (value) => 1 - (1 - clamp(value)) ** 3;
/** Sets an attribute only when it changes. The browser would lay the drawing out again for the same value too. */
export const put = (el, name, value) => {
  if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value);
};
/** The same "random" number from 0 to 1 for the same n. */
export const chance = (n) => Math.abs(Math.sin(n * 127.1 + 11.7) * 43758.5453) % 1;
/** 1 in the middle, and down to 0 at about twice the width. */
export const bell = (distance, width) => Math.exp(-((distance / width) ** 2));

/**
 * Runs a drawing at the top of a page. `setup(svg)` returns `draw({ time, dt, x, y, near })`: the seconds since the
 * start, the pointer in the drawing's own units, and how present the pointer is, from 0 to 1.
 * It rests off screen. When another drawing turns into it, it starts as it looks at `still`. Without motion it is drawn once, as it looks at the second `still`.
 */
export function useDrawing(setup, still) {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    const draw = setup(svg);
    const pen = { time: 0, dt: 0, x: 0, y: 0, near: 0 };
    svg.classList.add('ready');
    if (!canMove()) {
      draw({ ...pen, time: still });
      return;
    }

    const head = svg.closest('section');
    const goal = { x: 0, y: 0, near: 0 };
    let waited = FRAME;
    let visible = false;

    const step = (dt) => {
      if (held()) return visible;
      waited += dt;
      if (waited < FRAME) return visible;
      pen.dt = Math.min(waited, 0.05);
      pen.time += pen.dt;
      waited = 0;
      pen.x = follow(pen.x, goal.x, 8, pen.dt);
      pen.y = follow(pen.y, goal.y, 8, pen.dt);
      pen.near = follow(pen.near, goal.near, 5, pen.dt);
      draw(pen);
      return visible;
    };
    if (turning()) {
      pen.time = still;
      draw(pen);
    } else step(0);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake(step);
    });
    watch.observe(svg);

    const move = (e) => {
      const box = svg.getBoundingClientRect();
      const { x, y, width, height } = svg.viewBox.baseVal;
      goal.x = ((e.clientX - box.left) * width) / box.width + x;
      goal.y = ((e.clientY - box.top) * height) / box.height + y;
      // Comes in where it is, not from its last place.
      if (pen.near < 0.02) [pen.x, pen.y] = [goal.x, goal.y];
      const inside = goal.x > x - AROUND && goal.x < x + width + AROUND && goal.y > y - AROUND && goal.y < y + height + AROUND;
      goal.near = inside ? 1 : 0;
    };
    const leave = () => (goal.near = 0);
    const letGo = watchPointer(head, move, leave);
    return () => {
      watch.disconnect();
      sleep(step);
      letGo();
    };
  }, [setup, still]);

  return ref;
}
