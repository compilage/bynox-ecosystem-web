import { useLayoutEffect, useRef } from 'react';

const LARGEST = 0.92;
const LARGEST_PAIR = 0.84;
const MARGIN = 24;

/**
 * Keeps the whole drawn phone in view: it gets as large as its stage allows, on every screen.
 * Sets --k, the scale of one phone, and --pair, the extra scale where two stand side by side.
 * Where the stage is not pinned it grows with the phone instead, and the sizes in the CSS apply.
 */
export function useFittedPhone() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const stage = ref.current;
    const phone = stage.querySelector('.phone');
    const fit = () => {
      const pinned = getComputedStyle(stage.closest('.ap-pin')).position === 'sticky';
      if (!pinned) {
        stage.style.removeProperty('--k');
        stage.style.removeProperty('--pair');
        return;
      }
      const k = Math.min((stage.clientHeight - MARGIN) / phone.offsetHeight, LARGEST);
      const pair = Math.min(stage.clientWidth / (phone.offsetWidth * k * 2.35), LARGEST_PAIR);
      stage.style.setProperty('--k', k.toFixed(3));
      stage.style.setProperty('--pair', pair.toFixed(3));
    };
    fit();
    const sizes = new ResizeObserver(fit);
    sizes.observe(stage);
    return () => sizes.disconnect();
  }, []);

  return ref;
}
