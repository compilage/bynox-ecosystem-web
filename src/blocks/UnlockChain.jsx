import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icon.jsx';
import { Section } from '../components/Parts.jsx';

const PARTS = [['Master password', 'id-card'], ['First key', 'zap'], ['Vault key', 'vault'], ['Your fields', 'layers']];

// What exists after each step, in the order of PARTS: [words, state]. `live` is open in memory, `gone` is wiped.
const STATES = [
  [['Typed', 'live'], ['Not made yet', 'off'], ['Encrypted', 'sealed'], ['Encrypted', 'sealed']],
  [['Not stored', 'off'], ['In memory', 'live'], ['Encrypted', 'sealed'], ['Encrypted', 'sealed']],
  [['Not stored', 'off'], ['Wiped', 'gone'], ['In memory', 'live'], ['Encrypted', 'sealed']],
  [['Not stored', 'off'], ['Wiped', 'gone'], ['In memory', 'live'], ['Open when needed', 'live']],
  [['Not stored', 'off'], ['Wiped', 'gone'], ['Wiped', 'gone'], ['Encrypted', 'sealed']],
];
const ICONS = { live: 'check', sealed: 'lock', gone: 'x', off: 'x' };

/** The parts that change with step `i`. Phones show them under the step, where there is no room for the panel. */
const changes = (i) => PARTS.map(([name], p) => [name, ...STATES[i][p]]).filter(([, words], p) => !i || STATES[i - 1][p][0] !== words);

/** Security: the steps of one unlock, and beside them what is in memory at the step being read. */
export function UnlockChain({ steps }) {
  const list = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = [...list.current.children];
    const watch = new IntersectionObserver(
      (entries) => entries.forEach(({ isIntersecting, target }) => isIntersecting && setActive(items.indexOf(target))),
      { rootMargin: '-42% 0px -57% 0px' },
    );
    items.forEach((item) => watch.observe(item));
    return () => watch.disconnect();
  }, []);

  const panel = (
    <div className="uc-panel glass hud dim" aria-hidden="true" data-enter="" style={{ '--d': 520 }}>
      <p className="uc-title">After step {active + 1}</p>
      {PARTS.map(([name, icon], p) => {
        const [words, state] = STATES[active][p];
        return (
          <p key={name} className="uc-row" data-state={state}>
            <Icon name={icon} />
            <span>{name}</span>
            <b key={words}><Icon name={ICONS[state]} />{words}</b>
          </p>
        );
      })}
    </div>
  );

  return (
    <Section first side id="unlock" kicker="One unlock" title="What happens when you unlock." extra={panel}>
      <ol className="steps uc-steps" ref={list}>
        {steps.map(([title, text], i) => (
          <li key={title} data-enter="" data-active={i === active ? '' : undefined} data-done={i < active ? '' : undefined} style={{ '--d': 520 + i * 70 }}>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="uc-changes" aria-hidden="true">
              {changes(i).map(([name, words, state]) => <span key={name} data-state={state}>{name}: {words.toLowerCase()}</span>)}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
