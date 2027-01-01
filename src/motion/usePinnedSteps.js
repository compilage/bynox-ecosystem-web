import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { canMove } from './env.js';
import { follow, sleep, wake, watchScroll } from './frame.js';

/**
 * Tells a story in steps while its stage is pinned (position: sticky) inside a tall track.
 * Scrolling through the track moves from step to step, and goTo(step) scrolls to one.
 * Where the CSS does not pin the stage (reduced motion, very low screens), goTo changes the step directly.
 * `onProgress` receives the position in steps, for example 2.5 in the middle of the third one,
 * or null where the stage is not pinned.
 *
 * Sizes are measured only when they change. While scrolling, one frame reads the scroll position and then
 * writes, so the browser never has to work out styles in the middle of a scroll event.
 */
export function usePinnedSteps(count, onProgress) {
  const track = useRef(null);
  const stage = useRef(null);
  const place = useRef(null); // { start, range } of the pinned part of the page, or null
  const jump = useRef(null); // the step chosen by hand that the page is still scrolling to, and when it was chosen
  const [step, setStep] = useState(0);

  const measure = useCallback(() => {
    const { position, top } = getComputedStyle(stage.current);
    const outer = track.current.getBoundingClientRect();
    place.current = position === 'sticky'
      ? { start: outer.top + window.scrollY - parseFloat(top), range: outer.height - stage.current.offsetHeight }
      : null;
  }, []);

  // A layout effect, so nothing listens any more by the time the stage is gone.
  useLayoutEffect(() => {
    let now = null;
    let y = 0;

    const position = () => {
      const { start, range } = place.current;
      return Math.min(Math.max((y - start) / range, 0), 1) * count;
    };
    const frame = (dt) => {
      if (!place.current) {
        now = null;
        onProgress(track.current, null);
        return false;
      }
      const goal = position();
      now = now === null ? goal : follow(now, goal, 16, dt);
      onProgress(track.current, now);

      const next = Math.min(Math.floor(goal), count - 1);
      // On the way to a chosen step, the ones in between are skipped.
      if (!jump.current || jump.current.step === next) {
        jump.current = null;
        setStep(next);
      }
      return now !== goal;
    };
    const update = () => wake(frame);
    const scrolled = (next) => {
      y = next;
      // Above and below the stage nothing changes.
      if (now === null || (place.current && position() !== now)) update();
    };
    const resize = () => {
      measure();
      update();
    };
    const release = ({ type }) => {
      if (!jump.current) return;
      // The end of an earlier scroll can arrive just after the choice.
      if (type === 'scrollend' && performance.now() - jump.current.since < 200) return;
      jump.current = null;
      update();
    };

    measure();
    const unwatch = watchScroll(scrolled);
    // Content above the stage can change its height too, for example when a font arrives.
    const sizes = new ResizeObserver(resize);
    sizes.observe(document.body);
    window.addEventListener('resize', resize);
    for (const type of ['wheel', 'touchstart', 'scrollend']) window.addEventListener(type, release, { passive: true });
    return () => {
      unwatch();
      sleep(frame);
      sizes.disconnect();
      window.removeEventListener('resize', resize);
      for (const type of ['wheel', 'touchstart', 'scrollend']) window.removeEventListener(type, release);
    };
  }, [count, measure, onProgress]);

  const goTo = (next) => {
    setStep(next);
    measure();
    if (!place.current) return;
    const { start, range } = place.current;
    jump.current = { step: next, since: performance.now() };
    window.scrollTo({ top: start + ((next + 0.5) / count) * range, behavior: canMove() ? 'smooth' : 'instant' });
  };

  return { track, stage, step, goTo };
}
