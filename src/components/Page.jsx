import { usePlace } from '../motion/usePlace.js';
import { useReveals } from '../motion/useReveals.js';

/** Wraps every page. Starts its reveals and sets the scroll position and keyboard focus. Titles are set in App. */
export function Page({ className, children }) {
  useReveals();
  usePlace();
  return (
    <main id="main" className={className} tabIndex={-1}>
      {children}
    </main>
  );
}
