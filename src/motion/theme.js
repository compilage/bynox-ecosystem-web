import { canMove } from './env.js';

const KEY = 'theme';

function apply(next) {
  const root = document.documentElement;
  root.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg-0').trim();
}

function save(next) {
  apply(next);
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* private mode */
  }
}

/** Until the visitor picks a theme, the site follows the system setting. index.html does the same before the first paint. */
export function followSystemTheme() {
  const light = window.matchMedia('(prefers-color-scheme: light)');
  light.addEventListener('change', () => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      /* private mode */
    }
    apply(light.matches ? 'light' : 'dark');
  });
}

/** The new theme opens as a circle from the button. Older browsers get the original crossfade. */
export function toggleTheme(button) {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';

  if (!canMove() || !document.startViewTransition) {
    root.classList.add('theme-morph');
    save(next);
    window.setTimeout(() => root.classList.remove('theme-morph'), 420);
    return;
  }

  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  // Freeze ordinary transitions so the new picture is captured in its final colors.
  root.classList.add('theme-swap');
  const change = document.startViewTransition(() => save(next));
  change.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 620, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {});
  change.finished.finally(() => root.classList.remove('theme-swap'));
}
