import { useEffect, useRef } from 'react';
import { canMove } from '../motion/env.js';
import { follow, sleep, wake } from '../motion/frame.js';

/** Words light up one after another as the visitor scrolls. Parts marked "accent" use the gradient. */
export function WordSweep({ parts }) {
  const ref = useRef(null);

  useEffect(() => {
    const heading = ref.current;
    const words = [...heading.querySelectorAll('.w')];
    const paint = (p) =>
      words.forEach((w, i) => w.style.setProperty('--p', `${Math.round(Math.min(Math.max(p - i, 0), 1) * 100)}%`));

    if (!canMove()) return paint(words.length);

    let now = 0;
    let goal = 0;
    const step = (dt) => {
      now = follow(now, goal, 9, dt);
      paint(now * (words.length + 1));
      return now !== goal;
    };
    const measure = () => {
      const vh = window.innerHeight;
      goal = Math.min(Math.max((vh * 0.86 - heading.getBoundingClientRect().top) / (vh * 0.55), 0), 1);
      if (goal !== now) wake(step);
    };
    paint(0);
    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      sleep(step);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <h2 className="ws" ref={ref}>
      {parts.map(({ text, accent }, i) => {
        const words = text.split(' ').map((word, j) => (
          <span key={j}>
            <span className="w">{word}</span>{' '}
          </span>
        ));
        return accent ? <em key={i}>{words}</em> : <span key={i}>{words}</span>;
      })}
    </h2>
  );
}
