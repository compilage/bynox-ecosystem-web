import { Icon } from '../components/Icon.jsx';

/** Security: every connection that leaves the phone, and the one that does not exist. `items` are [what, to whom, text]. */
export function Connections({ items }) {
  return (
    <div className="connections">
      <div className="cn-phone reveal" aria-hidden="true">
        <Icon name="vault" />
        <p>Your vault</p>
        <span>Stays here</span>
      </div>
      <ul>
        {items.map(([name, to, text], i) => (
          <li key={name} className="reveal" style={{ '--i': i }}>
            <h3>{name}</h3>
            <p><span className="cn-to">{to}</span> {text}</p>
          </li>
        ))}
        <li className="cn-none reveal">
          <h3>Your vault</h3>
          <p>There is no such connection. It is never sent.</p>
        </li>
      </ul>
    </div>
  );
}
