import { useState } from 'react';
import { Link } from 'react-router';
import { Answers } from '../art/Answers.jsx';
import { Icon } from '../components/Icon.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Questions } from '../components/Parts.jsx';
import { QUESTIONS, TOPICS } from '../content/questions.js';
import { EMAIL } from '../lib/links.js';

const FILTERS = { all: 'Everything', ...TOPICS };

export default function Support() {
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('all');

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = QUESTIONS.filter((item) => {
    const text = `${item.q} ${item.a} ${TOPICS[item.topic]}`.toLowerCase();
    return (topic === 'all' || item.topic === topic) && words.every((word) => text.includes(word));
  });

  const groups = Object.entries(TOPICS)
    .map(([id, name]) => ({ id, name, items: found.filter((item) => item.topic === id) }))
    .filter(({ items }) => items.length);

  return (
    <Page>
      <PageHeader kicker="Support" title="How can we help?" lead="Search the answers, or write to us." art={<Answers />} />

      <section className="section-tight answers" id="answers">
        <div className="wrap">
          <div className="search" role="search" data-enter="" style={{ '--d': 380 }}>
            <div className="field">
              <label htmlFor="search">Search the answers</label>
              <input id="search" type="search" value={search} placeholder="new phone, price…" autoComplete="off" onChange={(event) => setSearch(event.target.value)} />
            </div>
            <div className="gen-togs" role="group" aria-label="Topic">
              {Object.entries(FILTERS).map(([value, label]) => (
                <button key={value} className="gen-tog" type="button" aria-pressed={topic === value} onClick={() => setTopic(value)}>{label}</button>
              ))}
            </div>
            <p className="hint" role="status">{found.length === 1 ? '1 answer' : `${found.length} answers`}</p>
          </div>
          {/* Results change while typing, so they never wait for a reveal. */}
          {groups.map(({ id, name, items }) => (
            <div key={id} className="two answer-group">
              <h2>{name}</h2>
              <Questions items={items} />
            </div>
          ))}
          {!groups.length && <p className="lead">Nothing matches that. Try one word, or <a href={`mailto:${EMAIL}`}>write to us</a>.</p>}
        </div>
      </section>

      <section className="section-tight" id="contact">
        <div className="wrap contact" data-stagger>
          <div className="card glass">
            <span className="card-icon"><Icon name="file-text" /></span>
            <h2>Write to us</h2>
            <p>Tell us the app version, your Android version, and what you did just before the problem.</p>
            <a className="btn btn-primary" href={`mailto:${EMAIL}`}>Write an email</a>
            <p className="hint">{EMAIL}</p>
          </div>
          <div className="card glass" id="report">
            <span className="card-icon"><Icon name="shield-check" /></span>
            <h2>Report a security problem</h2>
            <p>Describe the steps that show the problem, and please give us a chance to fix it before you share it publicly.</p>
            <a className="btn btn-ghost" href={`mailto:${EMAIL}?subject=Security`}>Email a security report</a>
            <p className="hint"><Link to="/security#limits">Limits we already know about</Link></p>
          </div>
          <div className="notice">
            <Icon name="triangle-alert" />
            <p>Never send your master password, a backup file or a screenshot of your vault. We will not ask for them.</p>
          </div>
        </div>
      </section>
    </Page>
  );
}
