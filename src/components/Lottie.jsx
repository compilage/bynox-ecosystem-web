import { createElement, useEffect, useRef } from 'react';
import { canMove } from '../motion/env.js';
import { sleep, wake } from '../motion/frame.js';
import { readLottie } from '../motion/lottie.js';

const attribute = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** Plays the intro once and then repeats the idle part. It rests while it is off screen, and stands still without motion. */
export function Lottie({ file, className, delay = 0 }) {
  const ref = useRef(null);
  const { nodes, viewBox, loopFrom } = readLottie(file);

  useEffect(() => {
    const svg = ref.current;
    if (!canMove()) return;
    const { nodes, fps, end, loopFrom } = readLottie(file);
    const parts = [];
    const pair = (list, elements) =>
      list.forEach((node, i) => {
        parts.push([elements[i], node.at]);
        pair(node.children, elements[i].children);
      });
    pair(nodes, svg.children);

    const draw = (frame) => {
      for (const [element, at] of parts) {
        for (const [name, value] of Object.entries(at(frame))) element.setAttribute(attribute(name), value);
      }
    };
    let frame = -delay * fps;
    let visible = false;
    const step = (dt) => {
      frame += dt * fps;
      if (frame >= end) frame = loopFrom + ((frame - loopFrom) % (end - loopFrom));
      draw(Math.max(frame, 0));
      return visible;
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake(step);
    });
    draw(0);
    svg.classList.add('ready');
    watch.observe(svg);
    return () => {
      watch.disconnect();
      sleep(step);
    };
  }, [file, delay]);

  const element = ({ tag, fixed, at, children }, i) =>
    createElement(tag, { key: i, ...fixed, ...at(loopFrom) }, ...children.map(element));
  return (
    <svg ref={ref} className={className} viewBox={viewBox} aria-hidden="true">
      {nodes.map(element)}
    </svg>
  );
}
