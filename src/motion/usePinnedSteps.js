import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { canMove } from './env.js';

/**
 * Tells a story in steps while its stage is pinned (position: sticky) inside a tall track.
 * Scrolling through the track moves from step to step, and goTo(step) scrolls to one.
 * Where the CSS does not pin the stage (reduced motion, very low screens), goTo changes the step directly.
 * `onProgress` receives the position in steps, for example 2.5 in the middle of the third one.
 */
export function usePinnedSteps(count, onProgress) {
  const track = useRef(null);
  const stage = useRef(null);
  const jump = useRef(null); // the step chosen by hand that the page is still scrolling to, and when it was chosen
  const [step, setStep] = useState(0);

  const measure = useCallback(() => {
    const outer = track.current.getBoundingClientRect();
    const inner = stage.current.getBoundingClientRect();
    return { outer, range: outer.height - inner.height, offset: stage.current.offsetTop - track.current.offsetTop };
  }, []);
  const isPinned = () => getComputedStyle(stage.current).position === 'sticky';

  // A layout effect, so nothing listens any more by the time the stage is gone.
  useLayoutEffect(() => {
    const update = () => {
      if (!isPinned()) return;
      const { range, offset } = measure();
      const at = Math.min(Math.max(offset / range, 0), 1) * count;
      const next = Math.min(Math.floor(at), count - 1);
      onProgress(track.current, at);
      // On the way to a chosen step, the ones in between are skipped.
      if (jump.current && jump.current.step !== next) return;
      jump.current = null;
      setStep(next);
    };
    const release = ({ type }) => {
      if (!jump.current) return;
      // The end of an earlier scroll can arrive just after the choice.
      if (type === 'scrollend' && performance.now() - jump.current.since < 200) return;
      jump.current = null;
      update();
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    for (const type of ['wheel', 'touchstart', 'scrollend']) window.addEventListener(type, release, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      for (const type of ['wheel', 'touchstart', 'scrollend']) window.removeEventListener(type, release);
    };
  }, [count, measure, onProgress]);

  const goTo = (next) => {
    setStep(next);
    if (!isPinned()) return;
    const { outer, range } = measure();
    const top = window.scrollY + outer.top - parseFloat(getComputedStyle(stage.current).top) + ((next + 0.5) / count) * range;
    jump.current = { step: next, since: performance.now() };
    window.scrollTo({ top, behavior: canMove() ? 'smooth' : 'instant' });
  };

  return { track, stage, step, goTo };
}
