import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { canMove } from './env.js';
import { follow, sleep, wake, watchScroll } from './frame.js';

const SHARE = 90; // the least scrolling, in pixels, that a section is marked for

/** The place on the page, without the movement of an entrance that is still running. */
function topOf(el) {
  let top = 0;
  for (let at = el; at; at = at.offsetParent) top += at.offsetTop;
  return top;
}

/**
 * Connects a list of links with the sections they lead to. The line beside the list fills while the visitor reads,
 * and the returned number is the section being read.
 *
 * The last sections can be too short to reach the top of the screen, so the end of the scrolling is shared among them.
 * A section chosen by its link stays marked until the visitor scrolls on.
 */
export function useReadingPlace(ids) {
  const list = useRef(null);
  const chosen = useRef(null);
  const [active, setActive] = useState(0);
  const { hash, key } = useLocation();

  // Set before the first frame of the scrolling to that section.
  useEffect(() => {
    const index = ids.indexOf(hash.slice(1));
    chosen.current = index < 0 ? null : { index, arrived: false };
  }, [ids, hash, key]);

  useEffect(() => {
    const nav = list.current;
    const line = nav.querySelector('.doc-line');
    const links = [...nav.querySelectorAll('a')];
    const sections = ids.map((id) => document.getElementById(id));
    let goals = []; // the scroll position that each link leads to
    let starts = []; // the one from which its section is marked
    let rows = []; // the place of each link in the list
    let end = 0;
    let y = 0;
    let now = null;

    const measure = () => {
      end = document.documentElement.scrollHeight - window.innerHeight;
      goals = sections.map((el) => Math.min(topOf(el) - parseFloat(getComputedStyle(el).scrollMarginTop), end));
      // From the last one up, each gets some scrolling of its own.
      starts = [...goals];
      for (let i = starts.length - 1, next = end; i > 0; i--) next = starts[i] = Math.min(starts[i], next - SHARE);
      rows = links.map((link) => ({ top: link.offsetTop, height: link.offsetHeight }));
    };

    /** The section being read, and how much of it is done. */
    const place = () => {
      const pick = chosen.current;
      if (pick) {
        const there = Math.abs(y - goals[pick.index]) < 3;
        if (there) pick.arrived = true;
        if (there || !pick.arrived) return [pick.index, 0.5];
        chosen.current = null;
      }
      const index = Math.max(starts.findLastIndex((start) => start <= y + 2), 0);
      const next = starts[index + 1] ?? end;
      return [index, Math.min(Math.max((y - starts[index]) / Math.max(next - starts[index], 1), 0), 1)];
    };

    const step = (dt) => {
      const [index, done] = place();
      const goal = rows[index].top + rows[index].height * done;
      now = now === null || !canMove() ? goal : follow(now, goal, 12, dt);
      if (Math.abs(goal - now) < 0.1) now = goal;
      line.style.setProperty('--y', `${now.toFixed(1)}px`);
      line.style.setProperty('--read', (now / (nav.offsetHeight || 1)).toFixed(4));
      setActive(index);
      return now !== goal;
    };
    const update = () => {
      measure();
      wake(step);
    };
    // Scrolling by hand on the way to a chosen section lets go of it.
    const release = () => {
      if (chosen.current && !chosen.current.arrived) chosen.current = null;
    };

    measure();
    const size = new ResizeObserver(update);
    size.observe(document.body);
    window.addEventListener('resize', update);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchmove', release, { passive: true });
    const stop = watchScroll((next) => {
      y = next;
      wake(step);
    });
    return () => {
      size.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchmove', release);
      stop();
      sleep(step);
    };
  }, [ids]);

  return [list, active];
}
