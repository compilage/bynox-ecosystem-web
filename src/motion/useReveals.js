import { useLayoutEffect } from 'react';

const STAGGER = 70;

/**
 * Scroll reveals for the whole page.
 * .reveal, .reveal-w, .sec-num and .seq get "in" when they enter the screen, once.
 * Items that enter together are staggered as a group, so a late row never waits for an earlier one.
 * Areas outside the screen get "offscreen", which pauses their looping animations.
 */
export function useReveals() {
  useLayoutEffect(() => {
    const timers = [];

    document.querySelectorAll('[data-stagger]').forEach((parent) => {
      for (const child of parent.children) child.classList.add('reveal');
    });

    const reveal = new IntersectionObserver(
      (entries) => {
        const groups = new Map();
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          reveal.unobserve(target);
          const parent = target.parentElement;
          let delay = 0;
          if (parent?.hasAttribute('data-stagger')) {
            const place = groups.get(parent) ?? 0;
            groups.set(parent, place + 1);
            delay = place * STAGGER;
            target.style.setProperty('--d', `${delay}ms`);
          }
          target.classList.add('in');
          // After the entrance, hover effects take over from the reveal transition.
          timers.push(window.setTimeout(() => target.classList.add('settled'), delay + 1100));
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll('.reveal, .reveal-w, .sec-num').forEach((el) => {
      if (!el.classList.contains('in')) reveal.observe(el);
    });

    // Longer sequences wait until most of the drawing is visible.
    const sequence = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          sequence.unobserve(target);
          target.classList.add('in');
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll('.seq').forEach((el) => sequence.observe(el));

    const pause = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting)),
      { rootMargin: '120px' },
    );
    document.querySelectorAll('main > *').forEach((el) => pause.observe(el));

    return () => {
      reveal.disconnect();
      sequence.disconnect();
      pause.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
}
