import { useRef } from 'react';
import { useTurn } from '../motion/turn.js';
import { Words } from './Words.jsx';

/** The top of every inner page. `art` is the drawing beside the text, or above it on phones. */
export function PageHeader({ kicker, title, lead, art, children }) {
  const drawing = useRef(null);
  useTurn(drawing, ':scope > svg');
  return (
    <section className="page-head">
      <div className="wrap">
        <div className="page-art" ref={drawing}>{art}</div>
        <p className="kicker" data-enter>
          {kicker}
        </p>
        <h1 className="mask mask-ready">
          <Words text={title} />
        </h1>
        <p className="lead" data-enter style={{ '--d': 260 }}>
          {lead}
        </p>
        {children && (
          <div className="hero-cta" data-enter style={{ '--d': 380 }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
