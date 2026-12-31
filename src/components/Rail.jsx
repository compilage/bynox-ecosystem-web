import { Link } from 'react-router';

const STOPS = [
  ['hero', 'Home', 'Home'],
  ['philosophy', 'Philosophy', 'Philosophy'],
  ['offline', 'Architecture', 'Architecture'],
  ['vault', 'Vault', 'Password Manager'],
  ['authenticator', 'Authenticator', 'Authenticator'],
  ['protection', 'Protection', 'Protection'],
  ['security', 'Security', 'Security'],
  ['status', 'Status', 'Release status'],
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
