import { Icon } from './Icon.jsx';
import { Words } from './Words.jsx';

/** Reveals wait for scrolling. Parts of a page's first section enter with the page header instead, without waiting for a script. */
const enter = (first, delay) => (first ? { 'data-enter': '', style: { '--d': delay } } : { className: 'reveal' });

/** One part of an inner page, with the same heading as on Home. `side` puts the heading beside the content. */
export function Section({ id, kicker, title, lead, side, first, extra, children }) {
  return (
    <section className="section-tight" id={id}>
      <div className={side ? 'wrap two' : 'wrap'}>
        <div className="section-head">
          <p {...enter(first, 300)} className={first ? 'kicker' : 'kicker reveal'}>{kicker}</p>
          <h2 className={first ? 'mask mask-ready' : 'reveal-w'}>
            <Words text={title} from={first ? 5 : 0} step={first ? 70 : 45} />
          </h2>
          {lead && <p {...enter(first, 460)} className={first ? 'lead' : 'lead reveal'}>{lead}</p>}
          {extra}
        </div>
        {side ? <div>{children}</div> : children}
      </div>
    </section>
  );
}

/** The first cell of each row is its heading. "Yes" and "No" get an icon next to the word. */
export function Table({ label, head, rows, first }) {
  const marks = { Yes: 'check', No: 'x' };
  return (
    <div {...enter(first, 520)} className={first ? 'glass hud dim' : 'glass hud dim reveal'}>
      <div className="table-wrap" tabIndex={0} role="region" aria-label={label}>
        <table className="table">
          <thead>
            <tr>
              {head.map((name) => (
                <th key={name} scope="col">{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {cells.map((cell, i) => (
                  <td key={i} className={marks[cell] && `mark mark-${cell.toLowerCase()}`}>
                    {marks[cell] && <Icon name={marks[cell]} className="icon icon-sm" />}
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Short facts as plain text on the page background. */
export function Facts({ items, first }) {
  return (
    <dl className={items.length % 4 ? 'facts' : 'facts facts-4'} data-stagger={first ? undefined : ''}>
      {items.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({ items, first }) {
  return (
    <ol className="steps" data-stagger={first ? undefined : ''}>
      {items.map(([title, text], i) => (
        <li key={title} {...(first && enter(first, 520 + i * 70))}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Details({ items }) {
  return (
    <dl className="details">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Questions({ items }) {
  return (
    <div className="faq">
      {items.map(({ q, a }) => (
        <details key={q}>
          <summary>
            {q}
            <Icon name="chevron-down" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Things that are not finished, as plain lines. */
export function OpenList({ items }) {
  return (
    <ul className="open-list" data-stagger>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
