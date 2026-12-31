/**
 * One shared animation loop.
 * A step receives the seconds since the last frame and returns true while it still has work.
 * When every step is finished the loop stops, so an idle page costs nothing.
 */
const steps = new Set();
let handle = 0;
let last = 0;

function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  for (const step of [...steps]) if (!step(dt)) steps.delete(step);
  handle = steps.size ? requestAnimationFrame(tick) : 0;
}

export function wake(step) {
  steps.add(step);
  if (!handle) {
    last = performance.now();
    handle = requestAnimationFrame(tick);
  }
}

export const sleep = (step) => void steps.delete(step);

/** Moves a value towards a target at the same speed on 60 Hz and 120 Hz screens. */
export const follow = (value, target, speed, dt) =>
  Math.abs(target - value) < 0.0005 ? target : value + (target - value) * (1 - Math.exp(-speed * dt));
