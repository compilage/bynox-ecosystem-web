const LINGER = 1400; // milliseconds that a touch still counts after the finger has left

/**
 * Follows the mouse, or a finger, over an area. `leave` is called when it is gone.
 * Scrolling with a finger is never blocked: the browser takes the touch over, and it counts as gone.
 */
export function watchPointer(area, move, leave) {
  let timer = 0;
  const on = (e) => {
    clearTimeout(timer);
    move(e);
  };
  const off = (e) => {
    clearTimeout(timer);
    if (e.pointerType === 'mouse') leave();
    else timer = setTimeout(leave, LINGER);
  };
  area.addEventListener('pointerdown', on);
  area.addEventListener('pointermove', on);
  area.addEventListener('pointerleave', off);
  return () => {
    clearTimeout(timer);
    area.removeEventListener('pointerdown', on);
    area.removeEventListener('pointermove', on);
    area.removeEventListener('pointerleave', off);
  };
}
