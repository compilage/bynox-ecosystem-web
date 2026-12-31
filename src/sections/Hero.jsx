import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import onboard from '../assets/bynox_lottie_onboard_1.json';
import { Icon } from '../components/Icon.jsx';
import { Lottie } from '../components/Lottie.jsx';
import { Words } from '../components/Words.jsx';
import { useHeroDepth } from '../motion/useHeroDepth.js';

export function Hero() {
  const ref = useRef(null);
  useHeroDepth(ref);

  return (
    <section className="hero" id="hero" ref={ref}>
      <div className="hero-dust" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="chip" data-enter style={{ '--d': 0 }}><span className="status-dot"></span>Offline-first · Privacy by design</span>
            <h1 className="mask mask-ready">
              <Words text="Your Digital Life." />
              <br />
              <span className="grad-text">
                <Words text="Your Control." from={3} />
              </span>
              <br />
              <Words text="Your Rules." from={5} />
            </h1>
            <p className="hero-sub" data-enter style={{ '--d': 430 }}>Meet BYNOX — a privacy-first security ecosystem designed to keep your digital life secure, organized, and under your control. One Android app you can install today, a second in development. One quiet promise: <strong>your data stays yours.</strong></p>
            <div className="hero-cta" data-enter style={{ '--d': 540 }}>
              <Link className="btn btn-primary btn-lg" to="#vault">
                <Icon name="layers" />
                Explore the ecosystem
              </Link>
              <Link className="btn btn-ghost btn-lg" to="#offline">
                <Icon name="eye-off" />
                Why offline matters
              </Link>
            </div>
            <div className="hero-status" data-enter style={{ '--d': 640 }}>
              <span className="chip"><Icon name="wifi-off" />Vault works offline</span>
              <span className="chip"><Icon name="cloud-off" />No cloud sync</span>
              <span className="chip"><Icon name="user-round" />No account</span>
            </div>
          </div>

          <div className="hero-visual" data-enter style={{ '--d': 320 }}>
            <div className="core-stage" aria-hidden="true">
              <div className="cs-glow pz" style={{ '--pf': 6 }}></div>
              <svg className="cs-rings pz" style={{ '--pf': -8 }} viewBox="0 0 520 520" fill="none">
                <circle className="rr r1" cx="260" cy="260" r="236" />
                <circle className="rr r2" cx="260" cy="260" r="196" />
                <circle className="rr r3" cx="260" cy="260" r="156" />
                <circle className="rs" cx="260" cy="260" r="216" />
                <circle className="rs" cx="260" cy="260" r="176" />
                <circle className="rticks" cx="260" cy="260" r="252" />
              </svg>
              <div className="cs-sw pz" style={{ '--pf': -5 }}><div className="cs-sweep"></div></div>
              <div className="cs-ow o1 pz" style={{ '--pf': -14 }}><div className="cs-orbit o1">
                <span className="cs-pos"><span className="cs-chip"><Icon name="wifi-off" /><span><b>Vault</b><i>offline ok</i></span></span></span>
              </div></div>
              <div className="cs-ow o2 pz" style={{ '--pf': -10 }}><div className="cs-orbit o2">
                <span className="cs-pos"><span className="cs-chip"><Icon name="zap" /><span><b>Codes</b><i>on device</i></span></span></span>
              </div></div>
              <div className="cs-ow o3 pz" style={{ '--pf': -7 }}><div className="cs-orbit o3">
                <span className="cs-pos"><span className="cs-chip"><Icon name="cloud-off" /><span><b>No cloud</b><i>no account</i></span></span></span>
              </div></div>
              <div className="cs-pings pz" style={{ '--pf': -8 }}><i className="g1"></i><i className="g2"></i><i className="g3"></i><i className="g4"></i></div>
              <div className="cs-shield pz" style={{ '--pf': 12 }}>
                <Lottie file={onboard} className="lottie" delay={0.45} />
              </div>
            </div>
            <p className="cs-caption"><Icon name="info" />Instrument view · illustrative</p>
          </div>
        </div>
      </div>
      <ScrollCue />
    </section>
  );
}

function ScrollCue() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const onScroll = () => setGone(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={gone ? 'scroll-cue gone' : 'scroll-cue'} aria-hidden="true">
      <span>Scroll</span>
      <i />
    </div>
  );
}
