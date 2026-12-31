import { useSyncExternalStore } from 'react';

// Pages are also turned into HTML at build time, where there is no window.
const inBrowser = typeof window !== 'undefined';
const query = (text) => (inBrowser ? window.matchMedia(text) : { matches: false });
const reduced = query('(prefers-reduced-motion: reduce)');
const pointer = query('(hover: hover) and (pointer: fine)');
const listeners = new Set();
const KEY = 'motion';

let switchedOff = false;
if (inBrowser) {
  switchedOff = document.documentElement.classList.contains('still');
  reduced.addEventListener('change', () => listeners.forEach((notify) => notify()));
}

export const canMove = () => !reduced.matches && !switchedOff;
export const hasMouse = () => pointer.matches;

/** The footer switch. index.html sets the same classes before the first paint. */
export function switchMotion(on) {
  switchedOff = !on;
  const { classList } = document.documentElement;
  classList.toggle('still', !on);
  classList.toggle('js', on);
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    /* private mode */
  }
  listeners.forEach((notify) => notify());
}

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};
const useValue = (read, atBuild) => useSyncExternalStore(subscribe, read, () => atBuild);

/** Follows the visitor's system setting and the footer switch, even if they change while the page is open. */
export const useCanMove = () => useValue(canMove, true);
export const useSystemReduced = () => useValue(() => reduced.matches, false);

/** False in the prerendered HTML, then true. For parts that only work in a browser. */
export const useInBrowser = () => useValue(() => true, false);
