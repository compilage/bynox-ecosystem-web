import { useState } from 'react';

const randomCode = () => String(Math.floor(Math.random() * 1e6)).padStart(6, '0');

/** A sample code and the ring that counts it down. When the ring runs out, the digits roll to a new code. */
export function useSampleCode(first, { ice, ring = '' } = {}) {
  const [code, setCode] = useState(first);
  return {
    digits: (
      <span className="p-code">
        {[...`${code.slice(0, 3)} ${code.slice(3)}`].map((digit, i) => (
          <span className="dg" key={`${i}${code}`} style={{ '--i': i }}>
            {digit}
          </span>
        ))}
      </span>
    ),
    countdown: (
      <svg className={ice ? 'p-ring ice' : 'p-ring'} viewBox="0 0 24 24" aria-hidden="true">
        <circle className="bg" cx="12" cy="12" r="9" />
        <circle className={`fg ${ring}`.trim()} cx="12" cy="12" r="9" onAnimationIteration={() => setCode(randomCode())} />
      </svg>
    ),
  };
}
