import { useEffect, useRef, useState } from 'react';
import { useCanMove } from '../motion/env.js';

const PERIOD = 30;
const STILL = { left: 18, round: 0 };

/**
 * Seconds left in the current 30-second period of the real clock, and how many periods began since the page opened.
 * It ticks once per second, only while its element is in view, and stands still with reduced motion.
 */
export function useSampleClock() {
  const ref = useRef(null);
  const moving = useCanMove();
  const [time, setTime] = useState(STILL);

  useEffect(() => {
    if (!moving) return;
    const first = Math.floor(Date.now() / 1000 / PERIOD);
    let timer = 0;
    const tick = () => {
      const now = Date.now();
      const seconds = Math.floor(now / 1000);
      setTime({ left: PERIOD - (seconds % PERIOD), round: Math.floor(seconds / PERIOD) - first });
      timer = window.setTimeout(tick, 1000 - (now % 1000) + 5);
    };
    const watcher = new IntersectionObserver(([{ isIntersecting }]) => {
      window.clearTimeout(timer);
      if (isIntersecting) tick();
    });
    watcher.observe(ref.current);
    return () => {
      watcher.disconnect();
      window.clearTimeout(timer);
    };
  }, [moving]);

  return [ref, moving ? time : STILL];
}
