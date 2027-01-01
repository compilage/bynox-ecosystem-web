import { Icon } from '../components/Icon.jsx';
import { PLANS } from '../content/plans.js';

const names = (test) => PLANS.rows.filter(test).map(([name]) => name);
const FREE = names(([, free]) => free === 'Yes');
const MORE = names(([, free]) => free !== 'Yes');

const List = ({ items }) => (
  <ul>
    {items.map((item) => <li key={item}><Icon name="check" />{item}</li>)}
  </ul>
);

/** Pricing: Premium stands on top of Free. Both lists come from the table on the Password Manager page. */
export function Plans() {
  return (
    <div className="plans" data-enter="" style={{ '--d': 520 }}>
      <div className="pl-plan">
        <h3>Free</h3>
        <p>No item limit and no account.</p>
        <List items={FREE} />
      </div>
      <span className="pl-plus" aria-hidden="true">+</span>
      <div className="pl-plan pl-premium glass prism hud">
        <h3>Premium</h3>
        <p>Everything in Free, and {MORE.length} more features. You pay once, through Google Play.</p>
        <List items={MORE} />
      </div>
    </div>
  );
}
