import { useEffect, useRef } from 'react';
import { canMove, hasMouse } from '../motion/env.js';
import { follow, sleep, wake } from '../motion/frame.js';

/** Tilts its content towards the pointer, with a soft light that follows it. */
export function Stage3D({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!canMove() || !hasMouse()) return;
    const stage = ref.current;
    const inner = stage.firstElementChild;
    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };

    const step = (dt) => {
      now.x = follow(now.x, goal.x, 7, dt);
      now.y = follow(now.y, goal.y, 7, dt);
      inner.style.transform = `rotateX(${now.y * -8}deg) rotateY(${now.x * 11}deg)`;
      inner.style.setProperty('--gx', `${(now.x + 0.5) * 100}%`);
      inner.style.setProperty('--gy', `${(now.y + 0.5) * 100}%`);
      return now.x !== goal.x || now.y !== goal.y;
    };
    const move = (e) => {
      const box = stage.getBoundingClientRect();
      goal.x = (e.clientX - box.left) / box.width - 0.5;
      goal.y = (e.clientY - box.top) / box.height - 0.5;
      wake(step);
    };
    const leave = () => {
      goal.x = goal.y = 0;
      wake(step);
    };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => {
      sleep(step);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="stage3d seq" ref={ref}>
      <div className="stage3d-in">{children}</div>
    </div>
  );
}
