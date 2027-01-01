import { Link } from 'react-router';
import { Icon } from '../components/Icon.jsx';
import { VaultPhone } from '../components/Phones.jsx';
import { Stage3D } from '../components/Stage3D.jsx';
import { StoryPhone } from '../components/StoryPhone.jsx';
import { Words } from '../components/Words.jsx';
import { APPS, LABELS } from '../content/apps.js';
import { PLAY_URL } from '../lib/links.js';
import { useFittedPhone } from '../motion/useFittedPhone.js';
import { usePinnedSteps } from '../motion/usePinnedSteps.js';

const STEPS = APPS.flatMap((app) => app.steps.map(() => app.id));
const firstStep = (id) => STEPS.indexOf(id);

const ACTIONS = {
  manager: (
    <>
      <a className="btn btn-primary" href={PLAY_URL}><Icon name="download" />Get it on Google Play</a>
      <Link className="btn btn-ghost" to="/password-manager">All features</Link>
    </>
  ),
  codes: <Link className="btn btn-ghost" to="/authenticator"><Icon name="clock" />See its progress</Link>,
  together: <Link className="btn btn-ghost" to="/security"><Icon name="shield-check" />How BYNOX protects you</Link>,
};

// It never changes, so React can skip it between the steps.
const SECOND_PHONE = <VaultPhone label="" />;

/** Everything that follows the scroll position directly: the lines under the tabs, the small bar and the phone's slow turn. */
function showProgress(track, at) {
  const fill = (line, from, length) => {
    const transform = at === null ? '' : `scaleX(${Math.min(Math.max((at - from) / length, 0), 1).toFixed(3)})`;
    if (line.style.transform !== transform) line.style.transform = transform;
  };
  track.querySelectorAll('.ap-line').forEach((line, i) => fill(line, firstStep(APPS[i].id), APPS[i].steps.length));
  fill(track.querySelector('.ap-bars b'), 0, STEPS.length);
  const turn = at === null ? 0 : at / STEPS.length - 0.5;
  track.querySelector('.ap-phones').style.transform = at === null ? '' : `translateY(${(turn * -14).toFixed(2)}px) rotateY(${(turn * 12).toFixed(2)}deg)`;
}

/** Tells the visitor that the page is not stuck: scrolling moves the story. Shown only while the stage is pinned. */
function ScrollHint({ step }) {
  const text = step === 0 ? 'Scroll to explore' : step === STEPS.length - 1 ? 'Scroll to continue' : 'Keep scrolling';
  return (
    <div className="ap-hint" data-first={step === 0} aria-hidden="true">
      <span className="ap-down"><Icon name="chevron-down" /></span>
      <span className="ap-hint-text" key={text}>{text}</span>
      <span className="ap-bars"><b></b></span>
    </div>
  );
}

function Panel({ app, step, current, goTo }) {
  const start = firstStep(app.id);
  const now = APPS.findIndex(({ id }) => id === current);
  const own = APPS.indexOf(app);
  return (
    <div className={app.unreleased ? 'ap-panel ice' : 'ap-panel'} data-place={own === now ? 'on' : own < now ? 'before' : 'after'}>
      <div className="badges">
        <span className="badge badge-teal ap-name"><Icon name={app.icon} className="icon icon-sm" />{app.name}</span>
        {app.id === 'manager' && <span className="badge badge-teal"><Icon name="check" className="icon icon-sm" />Available</span>}
        {app.unreleased && <span className="badge badge-warn"><Icon name="clock" className="icon icon-sm" />In development</span>}
      </div>
      <h3>{app.title}</h3>
      <p>{app.text}</p>
      {app.points ? (
        <ul className="ap-list ap-points">
          {app.points.map(({ title, text }) => (
            <li key={title}><Icon name="check" /><span><b>{title}</b>{text}</span></li>
          ))}
        </ul>
      ) : (
        <ul className="ap-list">
          {app.steps.map(({ title, text }, i) => (
            <li key={title} data-on={step === start + i || (own !== now && i === 0)}>
              <button type="button" aria-current={step === start + i ? 'step' : undefined} onClick={() => goTo(start + i)}>{title}</button>
              <div className="ap-more"><p>{text}</p></div>
            </li>
          ))}
        </ul>
      )}
      <div className="ap-actions">{ACTIONS[app.id]}</div>
    </div>
  );
}

/** One stage for both apps. It stays in view while the page scrolls through its steps. */
export function Apps() {
  const { track, stage, step, goTo } = usePinnedSteps(STEPS.length, showProgress);
  const phones = useFittedPhone();
  const current = STEPS[step];

  return (
    <section className="section" id="apps">
      <div className="wrap">
        <div className="section-head">
          <div className="sec-num" aria-hidden="true">03</div>
          <p className="kicker reveal">The apps</p>
          <h2 className="reveal-w">
            <Words text="Two apps. One clear job each." step={45} />
          </h2>
          <p className="lead reveal">One keeps your passwords and cards. The other makes your sign-in codes.</p>
        </div>

        <div className="ap-track" ref={track} style={{ '--steps': STEPS.length }}>
          <div className="ap-pin glass reveal" ref={stage} data-app={current} data-step={step}>
            <span className="ap-frame hud" aria-hidden="true"></span>
            <span className="ap-frame hud ice" aria-hidden="true"></span>
            <div className="ap-tabs" role="group" aria-label="Choose an app">
              {APPS.map(({ id, tab, short, icon }) => (
                <button key={id} className="ap-tab" type="button" aria-pressed={current === id} onClick={() => goTo(firstStep(id))}>
                  <Icon name={icon} />
                  {short ? <><span className="ap-long">{tab}</span><span className="ap-short">{short}</span></> : tab}
                  <i className="ap-line"></i>
                </button>
              ))}
            </div>

            <div className="ap-copy">
              {APPS.map((app) => (
                <Panel key={app.id} app={app} step={step} current={current} goTo={goTo} />
              ))}
            </div>

            <div className="ap-stage" ref={phones}>
              <Stage3D>
                <div className="stage-glare"></div>
                <div className="ap-phones">
                  <div className="ap-device ap-back" aria-hidden="true">{SECOND_PHONE}</div>
                  <div className="ap-device ap-front"><StoryPhone step={step} /></div>
                </div>
                {LABELS.map((pair, i) =>
                  pair.map(([icon, title, sub], side) => (
                    <div key={`${i}${title}`} className={`float-chip ap-label ${side ? 'ap-right' : ''} ${i === STEPS.length - 1 ? 'ap-middle' : STEPS[i] === 'codes' ? 'ice' : ''}`} data-on={step === i}>
                      <Icon name={icon} /><span><b>{title}</b><span className="sub">{sub}</span></span>
                    </div>
                  )),
                )}
              </Stage3D>
            </div>
            <div className="ap-foot">
              <ScrollHint step={step} />
              <p className="cs-caption ap-caption"><Icon name="info" /><span className="ap-long">Illustrative preview · sample data</span><span className="ap-short">Sample data</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
