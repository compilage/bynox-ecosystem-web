import { useMemo } from 'react';
import { Link } from 'react-router';
import { useReadingPlace } from '../motion/useReadingPlace.js';
import { Page } from './Page.jsx';
import { PageHeader } from './PageHeader.jsx';

/** The list beside the text. It follows the reading, so it is kept apart and the text never renders again. */
function Contents({ sections }) {
  const ids = useMemo(() => sections.map(([id]) => id), [sections]);
  const [list, active] = useReadingPlace(ids);
  return (
    <nav className="doc-nav" aria-label="On this page" ref={list}>
      <span className="doc-line"></span>
      {sections.map(([id, title], i) => (
        <Link key={id} to={`#${id}`} aria-current={i === active ? 'true' : undefined} data-read={i < active ? '' : undefined}>{title}</Link>
      ))}
    </nav>
  );
}

/**
 * The privacy policy and the terms. `sections` are [id used in the address, title, text] and must not change
 * between renders. `updated` is the date for machines and for people.
 */
export function LongText({ title, lead, art, updated, sections }) {
  return (
    <Page>
      <PageHeader kicker="BYNOX Password Manager" title={title} lead={lead} art={art}>
        <p className="hint">Last updated <time dateTime={updated[0]}>{updated[1]}</time></p>
      </PageHeader>
      <div className="section-tight answers">
        <div className="wrap doc" data-enter="" style={{ '--d': 420 }}>
          <Contents sections={sections} />
          <div className="prose">
            {sections.map(([id, heading, body]) => (
              <section key={id} id={id}>
                <h2>{heading}</h2>
                {body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
