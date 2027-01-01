import { useState } from 'react';
import { Icon } from '../components/Icon.jsx';

const DAYS = 35;
const CHANGED = new Set([1, 2, 4, 5, 8, 9, 10, 13, 16, 17, 21, 22, 24, 28, 29, 30, 34]); // days on which the sample vault changed
const PLANS = {
  Daily: () => true,
  Weekly: (day) => day % 7 === 1,
  Monthly: (day) => day === 1 || day === 31,
};
const KEEP = 2; // the app's default

/** What each day of the sample did: 'kept', 'removed', 'same' when nothing had changed, or nothing. */
function run(plan) {
  const days = Array(DAYS + 1).fill('');
  const files = [];
  let changed = false;
  for (let day = 1; day <= DAYS; day++) {
    changed ||= CHANGED.has(day);
    if (!PLANS[plan](day)) continue;
    if (changed) files.push(day);
    days[day] = changed ? 'removed' : 'same';
    changed = false;
  }
  for (const day of files.slice(-KEEP)) days[day] = 'kept';
  return { days: days.slice(1), written: files.length, same: days.filter((kind) => kind === 'same').length };
}

/** Backups: five weeks of automatic backups, by the rules of the app. */
export function BackupCalendar() {
  const [plan, setPlan] = useState('Daily');
  const { days, written, same } = run(plan);
  return (
    <div className="calendar glass hud dim reveal">
      <div className="gen-togs" role="group" aria-label="How often">
        {Object.keys(PLANS).map((name) => (
          <button key={name} className="gen-tog" type="button" aria-pressed={plan === name} onClick={() => setPlan(name)}>{name}</button>
        ))}
      </div>
      <div className="bc-days" aria-hidden="true">
        {days.map((kind, i) => (
          <span key={i} className="bc-day" data-kind={kind} data-changed={CHANGED.has(i + 1) ? '' : undefined} style={{ '--i': i }}>
            {i + 1}
            {(kind === 'kept' || kind === 'removed') && <Icon name="file-text" />}
          </span>
        ))}
      </div>
      <p className="bc-sum" role="status">Example of five weeks: {written} files written, the newest {KEEP} kept{same > 0 && `, and ${same} days without a file because nothing had changed`}.</p>
      <p className="bc-legend" aria-hidden="true">
        <span data-changed="">Vault changed</span>
        <span data-kind="kept">Kept</span>
        <span data-kind="removed">Removed later</span>
        <span data-kind="same">Nothing new</span>
      </p>
    </div>
  );
}
