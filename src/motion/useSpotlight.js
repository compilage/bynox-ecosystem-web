import { useEffect } from 'react';
import { hasMouse } from './env.js';

/** Tells the card under the pointer where the pointer is, for the soft light in 09-showcase.css. */
export function useSpotlight() {
  useEffect(() => {
    if (!hasMouse()) return;
    const move = (e) => {
      const card = e.target.closest?.('.lift');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - box.left}px`);
      card.style.setProperty('--my', `${e.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);
}
