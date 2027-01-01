import { Icon } from '../components/Icon.jsx';

/** From 0 to 1 on a scale of seconds from 10 to 3,600, where each step feels equally long. */
const onScale = (seconds) => Math.log(seconds / 10) / Math.log(360);

const LOCKS = [['10 s', 10], ['5 min', 300], ['1 h', 3600]];

// Each drawing shows the range or the result of its feature. They are samples, so assistive technology skips them.
const PICTURES = {
  Generator: (
    <div className="tb-length">
      <p className="tb-sample">R7#mQw!x9Kd%Tz4v</p>
      <span className="tb-track"><i style={{ '--to': (16 - 4) / (64 - 4) }}></i></span>
      <p className="tb-ends"><span>4</span><span>64</span></p>
    </div>
  ),
  'Security Center': (
    <svg className="tb-gauge" viewBox="0 0 120 66" fill="none">
      <path className="tb-arc" d="M10 60A50 50 0 0 1 110 60" />
      <path className="tb-arc tb-score" d="M10 60A50 50 0 0 1 110 60" pathLength="1" />
      <text x="60" y="56" textAnchor="middle">84</text>
    </svg>
  ),
  Unlocking: (
    <div className="tb-tries">
      {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ '--i': i }}><Icon name="x" /></i>)}
      <span className="tb-off"><Icon name="lock" /></span>
    </div>
  ),
  'Auto-lock': (
    <div className="tb-length">
      <span className="tb-track"><i style={{ '--to': onScale(300) }}></i></span>
      <p className="tb-marks">{LOCKS.map(([name, seconds]) => <span key={name} style={{ left: `${onScale(seconds) * 100}%` }}>{name}</span>)}</p>
    </div>
  ),
  Search: (
    <p className="tb-scripts">{['Aa', 'हिन्दी', '中文', '日本語', '한국어'].map((word) => <span key={word}>{word}</span>)}</p>
  ),
  Activity: (
    <div className="tb-days">
      {[14, 30, 90].map((days) => <p key={days}><span>{days} days</span><i style={{ '--to': days / 90 }}></i></p>)}
    </div>
  ),
};

/** Password Manager: the smaller tools, each with an instrument that shows what it does. */
export function Toolbench({ items }) {
  return (
    <ul className="toolbench" data-stagger>
      {items.map(([name, text]) => (
        <li key={name} className="glass-soft">
          <h3>{name}</h3>
          <p>{text}</p>
          <div className="tb-picture" aria-hidden="true">{PICTURES[name]}</div>
        </li>
      ))}
    </ul>
  );
}
