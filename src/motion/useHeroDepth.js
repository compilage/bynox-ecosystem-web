import { useEffect } from 'react';
import { canMove, hasMouse } from './env.js';
import { follow, sleep, wake } from './frame.js';

/**
 * Pointer parallax and scroll-away depth for the hero.
 * Every layer moves by its own --pf factor. The whole instrument also leans towards
 * the pointer, and its rings turn as the page scrolls.
 */
export function useHeroDepth(ref) {
  useEffect(() => {
    const hero = ref.current;
    if (!hero || !canMove()) return;

    const copy = hero.querySelector('.hero-copy');
    const stage = hero.querySelector('.core-stage');
    const layers = [...hero.querySelectorAll('.pz')].map((el) => ({
      el,
      depth: Number(getComputedStyle(el).getPropertyValue('--pf')),
      turns: el.classList.contains('cs-rings'),
    }));
    const wide = window.matchMedia('(min-width: 981px)');
    const now = { x: 0, y: 0, scroll: 0 };
    const goal = { x: 0, y: 0, scroll: 0 };

    const step = (dt) => {
      now.x = follow(now.x, goal.x, 5, dt);
      now.y = follow(now.y, goal.y, 5, dt);
      now.scroll = follow(now.scroll, goal.scroll, 14, dt);
      const { x, y, scroll } = now;
      const depth = wide.matches ? scroll : 0;

      copy.style.transform = depth ? `translate3d(0, ${depth * 44}px, 0)` : '';
      copy.style.opacity = depth ? String(1 - depth * 0.85) : '';
      stage.style.transform = `translate3d(0, ${depth * 22}px, 0) perspective(1100px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg)`;
      for (const { el, depth: f, turns } of layers) {
        el.style.transform = `translate3d(${x * f}px, ${y * f}px, 0)${turns ? ` rotate(${scroll * 90}deg)` : ''}`;
      }
      return x !== goal.x || y !== goal.y || scroll !== goal.scroll;
    };

    const onScroll = () => {
      goal.scroll = Math.min(window.scrollY / 700, 1);
      if (goal.scroll !== now.scroll) wake(step);
    };
    const onMove = (e) => {
      const box = hero.getBoundingClientRect();
      goal.x = ((e.clientX - box.left) / box.width - 0.5) * 2;
      goal.y = ((e.clientY - box.top) / box.height - 0.5) * 2;
      wake(step);
    };
    const onLeave = () => {
      goal.x = goal.y = 0;
      wake(step);
    };

    const mouse = hasMouse();
    window.addEventListener('scroll', onScroll, { passive: true });
    wide.addEventListener('change', onLeave);
    if (mouse) {
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
    }
    onScroll();
    return () => {
      sleep(step);
      window.removeEventListener('scroll', onScroll);
      wide.removeEventListener('change', onLeave);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [ref]);
}
