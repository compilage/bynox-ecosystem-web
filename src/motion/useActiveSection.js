import { useEffect, useState } from 'react';

/** Returns the id of the section in the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState('hero');
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-38% 0px -52% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, []);
  return active;
}
