import { useEffect, useRef } from 'react';
import { canMove } from '../motion/env.js';
import { sleep, wake, watchScroll } from '../motion/frame.js';
import { watchPointer } from '../motion/pointer.js';
import { held, turning } from '../motion/turn.js';
import { Icon } from './Icon.jsx';

// What the app sends, each through its own opening. An angle of 0 points to the right.
const SENT = [['Crash reports', -0.5], ['App opens', 0], ['Purchase checks', 0.5]];
const VAULT = ['lock', 'credit-card', 'folder', 'user-round'];

const RING = 124;
const STOP = RING - 21; // where a piece of the vault touches the ring
const PHONE = { wide: 33, high: 58 }; // from its middle
const MARKS = 144; // the fine lines of the ring
const OUT = 0.85; // seconds to the ring
const HOLD = 0.1; // at the ring
const BACK = 1.05;
const ROUND = 2.7; // seconds until the same piece tries again
const SEND = { every: 1.8, takes: 1.5 };
const WAY = RING + 20; // a signal ends at its label

const round = (value) => Math.round(value * 10) / 10;
const clamp = (value) => Math.min(Math.max(value, 0), 1);
const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));
const chance = (n) => Math.abs(Math.sin(n * 127.1 + 11.7) * 43758.5453) % 1;
/** The shortest way between two angles. */
const between = (a, b) => Math.abs(((a - b + Math.PI * 3) % (Math.PI * 2)) - Math.PI);

/** From the middle of the phone to its edge. */
const edge = (angle) => Math.min(PHONE.wide / Math.abs(Math.cos(angle)), PHONE.high / Math.abs(Math.sin(angle)));
/** Somewhere on the ring, but not at an opening. */
const aim = (n) => 0.95 + chance(n) * (Math.PI * 2 - 1.9);

/** The ring as two paths: the lines at rest, and the ones that just stopped something. `hits` are [angle, seconds ago]. */
function ring(hits, grown = 1) {
  let [calm, lit] = ['', ''];
  for (let i = 0; i < MARKS; i++) {
    const angle = (i / MARKS) * Math.PI * 2;
    const open = Math.min(...SENT.map(([, at]) => between(angle, at)));
    if (open < 0.085 || i / MARKS > grown) continue;
    let shift = 0;
    let light = 0;
    for (const [at, ago] of hits) {
      const near = Math.exp(-((between(angle, at) / 0.3) ** 2));
      light += near * Math.exp(-ago * 2.6);
      shift += near * 18 * Math.exp(-ago * 4.2) * Math.cos(ago * 15);
    }
    const half = (i % 6 ? 3.6 : 6) + light * 4;
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const [from, to] = [RING + shift - half, RING + shift + half];
    const line = `M${round(c * from)} ${round(s * from)}L${round(c * to)} ${round(s * to)}`;
    if (light > 0.14) lit += line;
    else calm += line;
  }
  return [calm, lit];
}

/**
 * The privacy policy as a drawing. Three signals leave the phone through openings in the ring.
 * Pieces of the vault are stopped by the ring, which bends and lights up, and go back. They try to reach the pointer.
 */
export function DataGate() {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    const [calm, lit] = svg.querySelectorAll('.dg-calm, .dg-lit');
    const pieces = [...svg.querySelectorAll('.dg-piece')];
    const signals = [...svg.querySelectorAll('.dg-signal')];
    const labels = [...svg.querySelectorAll('.dg-label')];

    const drawRing = (...state) => {
      const [a, b] = ring(...state);
      calm.setAttribute('d', a);
      lit.setAttribute('d', b);
    };
    const drawPiece = (el, angle, far, tilt) => {
      el.setAttribute('transform', `translate(${round(Math.cos(angle) * far)} ${round(Math.sin(angle) * far)}) rotate(${round(tilt)})`);
      el.setAttribute('opacity', round(smooth((far - edge(angle) + 4) / 16)));
    };
    const drawSignal = (i, way) => {
      const angle = SENT[i][1];
      const at = (d) => {
        const on = Math.min(Math.max(d, 0), RING);
        return [round(Math.cos(angle) * on + Math.max(d - RING, 0)), round(Math.sin(angle) * on)];
      };
      const [x, y] = at(way);
      const [tailX, tailY] = at(way - 20);
      signals[i].firstChild.setAttribute('d', `M${tailX} ${tailY}L${x} ${y}`);
      signals[i].lastChild.setAttribute('cx', x);
      signals[i].lastChild.setAttribute('cy', y);
      signals[i].setAttribute('opacity', round(Math.min(smooth((way - edge(angle)) / 12), smooth((WAY - way) / 8 + 0.25))));
    };
    svg.classList.add('ready');

    // One still moment: two pieces at the ring, two on their way, and every signal outside.
    if (!canMove()) {
      const still = [[2.25, STOP], [3.75, 82], [5.05, STOP], [1.25, 84]];
      drawRing([[2.25, 0], [5.05, 0]]);
      pieces.forEach((el, i) => drawPiece(el, ...still[i], 0));
      SENT.forEach((_, i) => drawSignal(i, RING + 12));
      return;
    }

    const head = svg.closest('section');
    const flights = VAULT.map((_, i) => ({ angle: aim(i), round: -1 }));
    let hits = [];
    let pointer = null; // its direction, while it is near
    let time = turning() ? 7 : 0; // finished, if another drawing turns into it
    let visible = false;

    const step = (dt) => {
      if (held() && dt) return visible;
      time += dt;
      hits = hits.map(([angle, ago]) => [angle, ago + dt]).filter(([, ago]) => ago < 1.6);

      flights.forEach((flight, i) => {
        const since = time - 1.5 - i * (ROUND / VAULT.length);
        if (since < 0) return drawPiece(pieces[i], 0, 0, 0);
        const count = Math.floor(since / ROUND);
        if (count !== flight.round) {
          flight.round = count;
          flight.hit = false;
          flight.angle = aim(count * 7.3 + i * 2.1);
          if (pointer !== null) {
            const wanted = pointer + (chance(time) - 0.5) * 0.5;
            if (SENT.every(([, at]) => between(wanted, at) > 0.28)) flight.angle = wanted;
          }
        }
        const now = since - count * ROUND;
        if (now < OUT) drawPiece(pieces[i], flight.angle, STOP * (now / OUT) ** 1.5, 0);
        else {
          if (!flight.hit) hits.push([flight.angle, 0]);
          flight.hit = true;
          const back = clamp((now - OUT - HOLD) / BACK);
          drawPiece(pieces[i], flight.angle, STOP * (1 - back) ** 1.7, Math.sin(back * Math.PI) * (i % 2 ? 26 : -26));
        }
      });

      SENT.forEach((_, i) => {
        const since = time - 1.9 - i * SEND.every;
        const now = since < 0 ? 0 : since % (SEND.every * SENT.length);
        const done = clamp(now / SEND.takes);
        drawSignal(i, done === 1 ? 0 : WAY * (1 - (1 - done) ** 1.6));
        labels[i].toggleAttribute('data-lit', now > SEND.takes * 0.72 && now < SEND.takes + 0.9);
      });

      const grown = smooth((time - 0.3) / 1.3);
      drawRing(hits, grown);
      return visible;
    };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake(step);
    });
    step(0);
    watch.observe(svg);

    const move = (e) => {
      const box = svg.getBoundingClientRect();
      const { x, y, width } = svg.viewBox.baseVal;
      const [px, py] = [((e.clientX - box.left) * width) / box.width + x, ((e.clientY - box.top) * width) / box.width + y];
      pointer = Math.hypot(px, py) < RING * 2 ? Math.atan2(py, px) : null;
    };
    const leave = () => (pointer = null);
    // The page can move away under a pointer that rests.
    const stop = watchScroll(leave);
    const letGo = watchPointer(head, move, leave);
    return () => {
      watch.disconnect();
      stop();
      sleep(step);
      letGo();
    };
  }, []);

  const { wide, high } = PHONE;
  return (
    <svg ref={ref} className="gate" viewBox="-146 -146 426 292" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="dg-glow">
          <stop offset="0" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="dg-glow" r="128" fill="url(#dg-glow)" />
      <g className="cs-rings">
        <circle className="rr r1" r="143" />
      </g>
      <path className="dg-calm" />
      <path className="dg-lit" />

      {SENT.map(([name, angle], i) => {
        const [x, y] = [round(RING * Math.cos(angle)), round(RING * Math.sin(angle))];
        return (
          <g key={name} className="dg-label" style={{ '--i': i }}>
            <path d={`M${x + 4} ${y}H${x + 20}`} />
            <circle cx={x} cy={y} r="3.6" />
            <text x={x + 28} y={y + 4.5}>{name}</text>
          </g>
        );
      })}
      {SENT.map(([name]) => (
        <g key={name} className="dg-signal" opacity="0"><path /><circle r="3.8" /></g>
      ))}
      {VAULT.map((icon) => (
        <g key={icon} className="dg-piece" opacity="0">
          <rect x="-14" y="-14" width="28" height="28" rx="8.5" />
          <svg x="-7.5" y="-7.5" width="15" height="15"><Icon name={icon} className="dg-icon" /></svg>
        </g>
      ))}

      <g className="dg-phone">
        <rect x={-wide} y={-high} width={wide * 2} height={high * 2} rx="13" />
        <path d={`M-7 ${-high + 9}h14`} />
        <svg x="-10" y="-22" width="20" height="20"><Icon name="vault" className="dg-icon" /></svg>
        <text y="14" textAnchor="middle">Your vault</text>
        <path className="dg-rows" d="M-18 28h36M-18 38h24" />
      </g>
    </svg>
  );
}
