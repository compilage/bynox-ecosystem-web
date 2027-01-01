import { useEffect, useLayoutEffect } from 'react';
import { canMove } from './env.js';
import { sleep, wake } from './frame.js';

/*
 * One drawing turns into the next when the page changes. The old drawing is cut into short strokes, each stroke
 * flies to its place in the new drawing, and then the new drawing takes over. It works for any SVG made of lines,
 * shapes and text, so a new drawing needs nothing but `held()` and `turning()` (see art/useDrawing.js).
 * All places are measured from the top of the page, so they stay right while the page scrolls.
 */
const MOVE = 0.8; // seconds of one flight
const SWEEP = 0.28; // seconds between the first and the last stroke that leaves
const FADE = 0.3;
const SECTORS = 30;
const SHAPES = 'path, circle, ellipse, rect, line, text';

const clamp = (value) => Math.min(Math.max(value, 0), 1);
const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));

let old = null; // the drawing that was left: { strokes, copies, path, at }
let latest = null; // the same, kept for StrictMode, which starts every effect twice
let flight = null; // what is on screen now

/** True while a new drawing should start finished, because the old one is about to turn into it. */
export const turning = () => old !== null && old.path !== location.pathname && performance.now() - old.at < 2000;
/** True while a drawing waits for the strokes to arrive. */
export const held = () => turning() || flight !== null;

/* ---------- From a drawing to strokes ---------- */

/** The corners of a path made of straight lines and small dots. Null if it has larger curves. */
function corners(d) {
  const lines = [];
  let line = [];
  let [x, y] = [0, 0];
  for (const [, type, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const n = (rest.match(/-?[\d.]+/g) ?? []).map(Number);
    const kind = type.toLowerCase();
    const by = type === kind; // small letters count from the last point
    if (kind === 'z') {
      if (line.length) line.push(...line.slice(0, 2));
      continue;
    }
    if (kind === 'a' && by && n.length === 7 && n[0] < 10) n.splice(0, 5);
    else if (!'mlhv'.includes(kind)) return null;
    const size = kind === 'h' || kind === 'v' ? 1 : 2;
    for (let i = 0; i < n.length; i += size) {
      if (kind !== 'v') x = n[i] + (by ? x : 0);
      if (kind !== 'h') y = n[i + size - 1] + (by ? y : 0);
      if (kind === 'm' && i === 0) lines.push((line = []));
      line.push(x, y);
    }
  }
  return lines;
}

function outline(el) {
  if (el.tagName === 'text') {
    const { x, y, width, height } = el.getBBox();
    return [[x, y + height * 0.55, x + width, y + height * 0.55]];
  }
  const d = el.tagName === 'path' && el.getAttribute('d');
  if (d === null || d === '') return [];
  const straight = d && corners(d);
  if (straight) return straight;
  const length = el.getTotalLength();
  if (!length) return []; // such as a circle that has not grown yet
  const steps = Math.min(Math.max(Math.ceil(length / 5), 2), 60);
  return [Array.from({ length: steps + 1 }, (_, i) => el.getPointAtLength((length * i) / steps)).flatMap(({ x, y }) => [x, y])];
}

/** The color of a line and its strength. Of a gradient it is the first color, at the average strength. */
function paint(value) {
  if (!value.startsWith('url')) return [value, 1];
  const stops = [...(document.getElementById(value.match(/#([^")]+)/)?.[1])?.querySelectorAll('stop') ?? [])].map((stop) => getComputedStyle(stop));
  return stops.length ? [stops[0].stopColor, stops.reduce((sum, { stopOpacity }) => sum + Number(stopOpacity), 0) / stops.length] : ['none', 0];
}

/** Every line of the drawings as { points, length, ink }, where `ink` is [color, opacity, width, whether it stands for a word]. */
function read(roots) {
  const lines = [];
  for (const root of roots) {
    const box = root.getBoundingClientRect();
    const view = root.viewBox.baseVal;
    const scale = box.width / view.width;
    const [left, top] = [box.left + window.scrollX - view.x * scale, box.top + window.scrollY - view.y * scale];
    const fromScreen = root.getScreenCTM().inverse();
    const opacities = new Map([[root, 1]]);
    const opacity = (el) => {
      if (!opacities.has(el)) opacities.set(el, opacity(el.parentElement) * Number(getComputedStyle(el).opacity));
      return opacities.get(el);
    };

    for (const el of root.querySelectorAll(SHAPES)) {
      if (el.closest('defs')) continue;
      const alpha = opacity(el);
      if (alpha < 0.06) continue;
      const style = getComputedStyle(el);
      const text = el.tagName === 'text';
      const filled = text || style.stroke === 'none';
      if (filled && style.fill.startsWith('url')) continue;
      const [color, strength] = paint(filled ? style.fill : style.stroke);
      if (color === 'none') continue;
      const { a, b, c, d, e, f } = fromScreen.multiply(el.getScreenCTM());
      const size = Math.hypot(a, b) * scale;
      const width = Math.min(Math.max(filled ? 1.6 : parseFloat(style.strokeWidth) * size, 1), 4);
      const ink = [color, Math.round(alpha * strength * (text ? 0.7 : 1) * 10) / 10, Math.round(width * 2) / 2, text];

      for (const flat of outline(el)) {
        const points = [];
        let length = 0;
        for (let i = 0; i < flat.length; i += 2) {
          points.push(left + (a * flat[i] + c * flat[i + 1] + e) * scale, top + (b * flat[i] + d * flat[i + 1] + f) * scale);
          if (i) length += Math.hypot(points[i] - points[i - 2], points[i + 1] - points[i - 1]);
        }
        if (points.length > 2) lines.push({ points, length: Math.max(length, 1.5), ink });
      }
    }
  }
  return lines;
}

/** Cuts the lines into `count` strokes [x1, y1, x2, y2, ink], ordered by direction from the middle, then by distance. */
function cut(lines, count) {
  const total = lines.reduce((sum, { length }) => sum + length, 0);
  if (!total) return null;
  const gap = total / count;
  const strokes = [];
  let before = 0;
  for (const { points, length, ink } of lines) {
    let [i, passed] = [2, 0]; // the part of the line that is being walked
    const at = (far) => {
      for (;;) {
        const [x, y] = [points[i] - points[i - 2], points[i + 1] - points[i - 1]];
        const part = Math.hypot(x, y);
        if (far <= passed + part || i + 2 >= points.length) {
          const t = part ? clamp((far - passed) / part) : 0;
          return [points[i - 2] + x * t, points[i - 1] + y * t];
        }
        passed += part;
        i += 2;
      }
    };
    while (strokes.length < count && (strokes.length + 0.5) * gap <= before + length) {
      const middle = (strokes.length + 0.5) * gap - before;
      strokes.push([...at(Math.max(middle - gap / 2, 0)), ...at(Math.min(middle + gap / 2, length)), ink]);
    }
    before += length;
  }
  while (strokes.length < count) strokes.push(strokes.at(-1)); // rounding can lose the last one

  const middle = [0, 1].map((n) => strokes.reduce((sum, s) => sum + s[n], 0) / count);
  const far = (s) => Math.hypot(s[0] - middle[0], s[1] - middle[1]);
  const angle = (s) => Math.atan2(s[1] - middle[1], s[0] - middle[0]);
  strokes.sort((s, t) => angle(s) - angle(t));
  const size = Math.ceil(count / SECTORS);
  return Array.from({ length: SECTORS }, (_, i) => strokes.slice(i * size, (i + 1) * size).sort((s, t) => far(s) - far(t))).flat();
}

const amount = () => (window.innerWidth < 600 ? 390 : 660);

/* ---------- The flight ---------- */

/** Strokes with the same ink are drawn in one go. */
function byInk(strokes) {
  const groups = new Map();
  strokes.forEach(({ 4: ink }, i) => {
    const key = ink.join();
    if (!groups.has(key)) groups.set(key, { ink, members: [] });
    groups.get(key).members.push(i);
  });
  return [...groups.values()];
}

/** A canvas over the page that covers all the given strokes. */
function sheet(...sets) {
  const all = sets.flat();
  const edge = (pick, n, out) => pick(...all.map((s) => pick(s[n], s[n + 2]))) + out;
  const left = Math.max(edge(Math.min, 0, -40), 0);
  const top = Math.max(edge(Math.min, 1, -40), 0);
  const width = Math.min(edge(Math.max, 0, 40), document.documentElement.clientWidth) - left;
  const height = edge(Math.max, 1, 40) - top;
  const canvas = document.createElement('canvas');
  const sharp = Math.min(window.devicePixelRatio, 2);
  canvas.width = width * sharp;
  canvas.height = height * sharp;
  canvas.style.cssText = `left:${left}px;top:${top}px;width:${width}px;height:${height}px`;
  const pen = canvas.getContext('2d');
  pen.setTransform(sharp, 0, 0, sharp, -left * sharp, -top * sharp);
  pen.lineCap = 'round';
  return { canvas, draw(strokes, groups, strength, words = strength) {
    for (const { ink, members } of groups) {
      const shown = ink[3] ? words : strength;
      if (shown <= 0) continue;
      [pen.strokeStyle, , pen.lineWidth] = ink;
      pen.globalAlpha = ink[1] * shown;
      pen.beginPath();
      for (const i of members) {
        const s = strokes[i];
        pen.moveTo(s[0], s[1]);
        pen.lineTo(s[2], s[3]);
      }
      pen.stroke();
    }
  }, clear: () => pen.clearRect(left, top, width, height) };
}

function land() {
  if (!flight) return;
  const { step, layer, roots } = flight;
  if (step) sleep(step);
  layer.remove();
  for (const root of roots) root.style.opacity = '';
  flight = null;
}

/** Before the drawing leaves the page. */
function leave(roots, path) {
  let strokes;
  const copies = [];
  if (flight?.now) strokes = flight.now.map((s, i) => [...s.slice(0, 4), flight.to[i][4]]); // left in the middle of a flight
  else {
    strokes = cut(read(roots), amount());
    for (const root of roots) {
      const { left, top, width, height } = root.getBoundingClientRect();
      const copy = root.cloneNode(true);
      copy.classList.add('turned');
      copy.style.cssText = `position:absolute;inset:auto;margin:0;left:${left + window.scrollX}px;top:${top + window.scrollY}px;width:${width}px;height:${height}px`;
      copies.push(copy);
    }
  }
  land();
  old = strokes && { strokes, copies, path, at: performance.now() };
  latest = old;
}

/** Puts the old drawing back where it was, in the same frame in which the new page appears. */
function hold(roots) {
  land();
  if (!turning()) return;
  const layer = document.createElement('div');
  layer.className = 'turn';
  layer.setAttribute('aria-hidden', 'true');
  layer.append(...old.copies);
  if (!old.copies.length) {
    const page = sheet(old.strokes);
    page.draw(old.strokes, byInk(old.strokes), 1);
    layer.append(page.canvas);
  }
  document.body.append(layer);
  for (const root of roots) {
    root.style.opacity = 0;
    root.classList.add('turned');
  }
  flight = { layer, roots };
}

/** The new drawing is ready and finished, but not visible yet. */
function fly(roots) {
  const from = old?.strokes;
  const copies = old?.copies;
  const wanted = turning();
  old = null;
  if (!flight) return;
  const seen = roots.some((root) => { const { top, bottom } = root.getBoundingClientRect(); return bottom > 0 && top < window.innerHeight; });
  const to = wanted && seen && cut(read(roots), from.length);
  if (!to) return land();

  const { layer } = flight;
  const [fromInks, toInks] = [byInk(from), byInk(to)];
  const page = sheet(from, to);
  layer.replaceChildren(...copies, page.canvas);
  const now = from.map((s) => s.slice(0, 4));
  // Each stroke arrives the short way round, never upside down.
  const ends = to.map((t, i) => {
    const s = from[i];
    const same = (s[2] - s[0]) * (t[2] - t[0]) + (s[3] - s[1]) * (t[3] - t[1]) >= 0;
    return same ? t : [t[2], t[3], t[0], t[1]];
  });
  const last = SWEEP + MOVE;
  let time = copies.length ? -0.1 : 0; // the copy gives way to its strokes first
  const start = time;

  const step = (dt) => {
    time += dt;
    for (let i = 0; i < now.length; i++) {
      const [s, e, n] = [from[i], ends[i], now[i]];
      const way = smooth((time - (i / now.length) * SWEEP) / MOVE);
      const bend = Math.sin(way * Math.PI) * 0.16;
      for (let p = 0; p < 4; p += 2) {
        const [x, y] = [e[p] - s[p], e[p + 1] - s[p + 1]];
        n[p] = s[p] + x * way - y * bend;
        n[p + 1] = s[p + 1] + y * way + x * bend;
      }
    }
    const mix = smooth((time - 0.2) / (last - 0.4));
    const shown = copies.length ? clamp((time - start) / 0.12) : 1;
    const gone = clamp((time - last) / FADE);
    page.clear();
    // A stroke over its own word would cross it out, so it comes after the old words and goes before the new ones.
    const words = (copies.length ? clamp((time - 0.06) / 0.14) : 1) * clamp((last - time) / 0.2);
    page.draw(now, fromInks, (1 - mix) * shown, (1 - mix) * words);
    page.draw(now, toInks, mix * (1 - gone ** 3), mix * words);
    for (const copy of copies) copy.style.opacity = 1 - clamp((time - start) / 0.17);
    for (const root of roots) root.style.opacity = smooth(gone * 1.4);
    if (gone < 1) return true;
    land();
    return false;
  };
  Object.assign(flight, { step, now, to });
  wake(step);
}

/** The flight is decoration. If something in it fails, the page still changes, only without it. */
function safely(act) {
  try {
    act();
  } catch (error) {
    console.warn('The drawings could not turn into each other.', error);
    old = null;
    land();
  }
}

/** For the element that holds a page's drawing. `selector` finds the SVGs that take part. */
export function useTurn(ref, selector) {
  useLayoutEffect(() => {
    const roots = [...ref.current.querySelectorAll(selector)];
    const path = location.pathname;
    if (canMove()) safely(() => hold(roots));
    return () => {
      if (!canMove()) land();
      else if (location.pathname !== path) safely(() => leave(roots, path));
      else {
        // Still on this page: StrictMode starts the effects again, so the old drawing is needed again.
        land();
        old = latest;
      }
    };
  }, [ref, selector]);

  // The drawings start in their own effects, which run before this one.
  useEffect(() => {
    if (canMove()) safely(() => fly([...ref.current.querySelectorAll(selector)]));
  }, [ref, selector]);
}
