import { useEffect, useRef } from 'react';
import { canMove } from '../motion/env.js';
import { follow, sleep, wake } from '../motion/frame.js';

const WORDS = ['Offline-first', 'No account', 'No cloud sync', 'Backups you control', 'Yours alone'];
const COPIES = 4; // enough to fill very wide screens without a gap
const LOOP_SECONDS = 42;

/** The strip runs at a steady pace and speeds up a little while the visitor scrolls. */
export function Ticker() {
  const track = useRef(null);

  useEffect(() => {
    const el = track.current;
    if (!canMove()) return;
    let x = 0;
    let boost = 0;
    let lastScroll = window.scrollY;
    let visible = false;

    const step = (dt) => {
      const speed = Math.abs(window.scrollY - lastScroll) / Math.max(dt, 0.001);
      lastScroll = window.scrollY;
      boost = follow(boost, Math.min(speed / 350, 5), 5, dt);
      const loop = el.scrollWidth / COPIES;
      x = (x + (loop / LOOP_SECONDS) * (1 + boost) * dt) % loop;
      el.style.transform = `translate3d(${-x}px, 0, 0)`;
      return visible;
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      lastScroll = window.scrollY;
      if (visible) wake(step);
    });
    watch.observe(el.parentElement);
    return () => {
      watch.disconnect();
      sleep(step);
    };
  }, []);

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" ref={track}>
        {Array.from({ length: COPIES }, (_, copy) =>
          WORDS.map((word) => [<span key={`${copy}${word}`}>{word}</span>, <i key={`${copy}${word}-dot`} />]),
        )}
      </div>
    </div>
  );
}
