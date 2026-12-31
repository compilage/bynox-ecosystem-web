import { WordSweep } from '../components/WordSweep.jsx';

export function Philosophy() {
  return (
    <section className="section" id="philosophy">
      <div className="wrap phil-grid">
        <div className="phil-copy">
          <div className="sec-num" aria-hidden="true">01</div>
          <p className="kicker reveal">Our philosophy</p>
          <WordSweep
            parts={[
              { text: 'Security tools should serve' },
              { text: 'the person who uses them', accent: true },
              { text: '— not the platform that hosts them.' },
            ]}
          />
          <p className="lead reveal">BYNOX exists for one reason: security tools should serve the person who uses them — not the platform that hosts them. Every product decision starts from the same question: <strong style={{ color: 'var(--ink)' }}>does this keep control in your hands?</strong></p>
          <p className="reveal">That means privacy by design rather than privacy as a settings page. It means simplicity and reliability over feature sprawl, and security without unnecessary complexity. And it means your sensitive information is protected locally, on hardware you actually hold — not in a region, a datacenter, or a policy you have no say in.</p>
        </div>
        <figure className="quote-card glass prism hud reveal reveal-r">
          <blockquote>“Your security should not depend on <em>someone else's server</em>.”</blockquote>
          <figcaption>The principle every BYNOX product is built around</figcaption>
        </figure>
      </div>
    </section>
  );
}
