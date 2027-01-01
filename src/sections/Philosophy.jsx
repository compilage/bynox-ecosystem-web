import { WordSweep } from '../components/WordSweep.jsx';

export function Philosophy() {
  return (
    <section className="section" id="philosophy">
      <div className="wrap phil-grid">
        <div className="phil-copy">
          <div className="sec-num" aria-hidden="true">01</div>
          <p className="kicker reveal">Why BYNOX</p>
          <WordSweep
            parts={[
              { text: 'Security that works for' },
              { text: 'you', accent: true },
              { text: '— not for a platform.' },
            ]}
          />
          <p className="lead reveal">Every decision starts with one question: <strong style={{ color: 'var(--ink)' }}>does this keep control in your hands?</strong></p>
          <p className="reveal">That is why your vault is protected on the phone you hold, and why we say plainly what BYNOX can and cannot do.</p>
        </div>
        <figure className="quote-card glass prism hud reveal reveal-r">
          <blockquote>“Your security should not depend on <em>someone else's server</em>.”</blockquote>
          <figcaption>The idea behind every BYNOX app</figcaption>
        </figure>
      </div>
    </section>
  );
}
