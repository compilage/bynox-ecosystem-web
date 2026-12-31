import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { canMove } from './env.js';

const STORE = 'scroll';
let positions = {};
let place = null; // the history entry on screen

/** Call once at start. Remembers how far each history entry was scrolled, also across a refresh. */
export function rememberPlaces() {
  history.scrollRestoration = 'manual';
  try {
    positions = JSON.parse(sessionStorage.getItem(STORE)) ?? {};
  } catch {
    /* private mode */
  }
  window.addEventListener('scroll', () => place && (positions[place.id] = window.scrollY), { passive: true });
  window.addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(positions));
    } catch {
      /* private mode */
    }
  });
}

/** New pages open at the top, links to a section land on it, and Back returns to the old position. */
export function usePlace() {
  const { key, pathname, hash } = useLocation();
  const type = useNavigationType();

  useLayoutEffect(() => {
    const id = pathname + key;
    if (place?.id === id) return;
    const first = place === null;
    const samePage = place?.pathname === pathname;
    place = { id, pathname };

    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (type === 'POP' && positions[id] !== undefined) window.scrollTo(0, positions[id]);
    else if (target) {
      target.scrollIntoView({ behavior: samePage && canMove() ? 'smooth' : 'instant' });
      // Keyboard focus goes along, so Tab continues from the section.
      if (!first) {
        if (!target.matches('a, button, input')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    } else if (!first) window.scrollTo({ top: 0, behavior: samePage && canMove() ? 'smooth' : 'instant' });

    if (!first && !samePage && !target) document.getElementById('main').focus({ preventScroll: true });
  }, [key, pathname, hash, type]);
}
