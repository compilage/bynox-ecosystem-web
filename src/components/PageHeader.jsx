import { Icon } from './Icon.jsx';
import { Words } from './Words.jsx';

/** The top of every inner page. The dial is the home instrument with one page icon in its core. `art` replaces it with a drawing. */
export function PageHeader({ kicker, title, lead, icon, art, children }) {
  return (
    <section className="page-head">
      <div className="wrap">
        {art && <div className="page-art">{art}</div>}
        {icon && (
          <div className="page-dial" aria-hidden="true">
            <svg className="cs-rings" viewBox="0 0 520 520" fill="none">
              <circle className="rr r1" cx="260" cy="260" r="236" />
              <circle className="rr r3" cx="260" cy="260" r="156" />
              <circle className="rs" cx="260" cy="260" r="196" />
            </svg>
            <div className="cs-core">
              <div className="cs-hex">
                <span className="hex-inner">
                  <Icon name={icon} />
                </span>
              </div>
            </div>
          </div>
        )}
        <p className="kicker" data-enter>
          {kicker}
        </p>
        <h1 className="mask mask-ready">
          <Words text={title} />
        </h1>
        <p className="lead" data-enter style={{ '--d': 260 }}>
          {lead}
        </p>
        {children && (
          <div className="hero-cta" data-enter style={{ '--d': 380 }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
