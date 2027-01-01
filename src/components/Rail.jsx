import { Link } from 'react-router';

const STOPS = [
  ['hero', 'Home', 'Home'],
  ['philosophy', 'Why', 'Why BYNOX'],
  ['offline', 'How', 'How it works'],
  ['apps', 'Apps', 'The apps'],
  ['protection', 'Protection', 'Protection'],
  ['security', 'Security', 'Security'],
  ['status', 'Availability', 'Availability'],
];

export function Rail({ active }) {
  return (
    <aside className="rail" aria-label="Section navigation">
      {STOPS.map(([id, label, name]) => (
        <Link key={id} to={`#${id}`} data-label={label} aria-label={name} className={active === id ? 'on' : undefined} />
      ))}
    </aside>
  );
}
