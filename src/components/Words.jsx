import { Fragment } from 'react';

/** Splits text into masked words. Each word slides up from behind its own edge. */
export function Words({ text, from = 0, step = 70 }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      <span className="wm">
        <span className="wm-in" style={{ '--d': `${(from + i) * step}ms` }}>
          {word}
        </span>
      </span>{' '}
    </Fragment>
  ));
}
