import { useEffect, useRef } from 'react';
import { hasMouse, useCanMove } from '../motion/env.js';
import { follow, sleep, wake, watchScroll } from '../motion/frame.js';

// Close to the phone a small move turns it clearly. Far away it turns further, but never past these angles.
const MOST = { x: 24, y: 15 };
const angle = (distance, most) => (most * distance) / (Math.abs(distance) + 320);

/** Faces the visitor, and turns to face the cursor wherever it is on the page, with a soft light under it. */
export function Stage3D({ children }) {
  const ref = useRef(null);
  const moving = useCanMove();

  useEffect(() => {
    if (!moving || !hasMouse()) return;
    const stage = ref.current;
    const inner = stage.firstElementChild;
    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let cursor = null;
    let inView = false;

    const step = (dt) => {
      now.x = follow(now.x, goal.x, 6, dt);
      now.y = follow(now.y, goal.y, 6, dt);
      inner.style.transform = `rotateX(${-now.y}deg) rotateY(${now.x}deg)`;
      return now.x !== goal.x || now.y !== goal.y;
    };
    const aim = () => {
      if (!inView) return;
      if (cursor) {
        const box = stage.getBoundingClientRect();
        const x = cursor.x - box.left;
        const y = cursor.y - box.top;
        goal.x = angle(x - box.width / 2, MOST.x);
        goal.y = angle(y - box.height / 2, MOST.y);
        inner.style.setProperty('--gx', `${x + 30}px`);
        inner.style.setProperty('--gy', `${y + 30}px`);
      } else {
        goal.x = goal.y = 0;
      }
      wake(step);
    };
    const move = (e) => {
      if (e.pointerType === 'touch') return;
      cursor = { x: e.clientX, y: e.clientY };
      aim();
    };
    const leave = () => {
      cursor = null;
      aim();
    };

    const watcher = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      aim();
    });
    watcher.observe(stage);
    const unwatch = watchScroll(aim);
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      watcher.disconnect();
      unwatch();
      sleep(step);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      inner.style.transform = '';
    };
  }, [moving]);

  return (
    <div className="stage3d seq" ref={ref}>
      <div className="stage3d-in">{children}</div>
    </div>
  );
}
