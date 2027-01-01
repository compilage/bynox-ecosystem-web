import { Icon } from '../components/Icon.jsx';

/** Security: what can happen on the left, and what the app does about it on the right. `items` are [event, answer, more]. */
export function Reactions({ items }) {
  return (
    <ul className="reactions">
      {items.map(([event, answer, more]) => (
        <li key={event} className="reveal">
          <h3>{event}</h3>
          <span className="re-wire" aria-hidden="true"><i></i><Icon name="shield" /></span>
          <p><strong>{answer}</strong> {more}</p>
        </li>
      ))}
    </ul>
  );
}

/** Security: the known limits, said plainly. */
export function Limits({ items }) {
  return (
    <ul className="limits" data-stagger>
      {items.map(([title, text]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
