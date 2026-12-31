import { useState } from 'react';
import { Icon } from './Icon.jsx';

const randomCode = () => String(Math.floor(Math.random() * 1e6)).padStart(6, '0');

/** A sample authenticator row. When its ring runs out, the digits roll to a new sample code. */
export function CodeRow({ icon, name, first, ice, ring = '' }) {
  const [code, setCode] = useState(first);
  return (
    <div className="p-row">
      <span className={ice ? 'p-ico ice' : 'p-ico'}>
        <Icon name={icon} />
      </span>
      <span className="p-meta">
        <span className="p-t">{name}</span>
        <span className="p-code">
          {[...`${code.slice(0, 3)} ${code.slice(3)}`].map((digit, i) => (
            <span className="dg" key={`${i}${code}`} style={{ '--i': i }}>
              {digit}
            </span>
          ))}
        </span>
      </span>
      <svg className={ice ? 'p-ring ice' : 'p-ring'} viewBox="0 0 24 24" aria-hidden="true">
        <circle className="bg" cx="12" cy="12" r="9" />
        <circle className={`fg ${ring}`.trim()} cx="12" cy="12" r="9" onAnimationIteration={() => setCode(randomCode())} />
      </svg>
    </div>
  );
}
