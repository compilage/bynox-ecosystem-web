import { Icon } from './Icon.jsx';
import { CodeTabs, Device, VaultTabs } from './Phones.jsx';
import { useSampleCode } from './useSampleCode.jsx';

// The steps of the showcase: 0 vault, 1 Security Center, 2 autofill, 3 codes, 4 scan, 5 both apps.
const TITLES = ['BYNOX Vault', 'Security Center', 'Sign in', 'Authenticator', 'Add account'];

// Rows that live through the whole story. For each step: [distance from the top, face], or "off" where the row is hidden.
const ROWS = [
  {
    icon: 'globe',
    login: ['mail.example.com', 'alex.m · sign-in'],
    code: ['Mail', '482915'],
    star: true,
    at: [[82, 'login'], [110, 'login', 'off'], [194, 'login'], [48, 'code'], [290, 'code', 'off'], [48, 'code']],
  },
  {
    icon: 'credit-card',
    login: ['Travel card', 'Credit · ending 4421'],
    star: true,
    at: [[140, 'login'], [168, 'login', 'off'], [252, 'login', 'off'], [106, 'login', 'off'], [348, 'login', 'off'], [106, 'login', 'off']],
  },
  {
    icon: 'globe',
    login: ['shop.example.com', 'alex.m · sign-in'],
    code: ['Shop', '077341'],
    ring: 'fg-2',
    at: [[198, 'login'], [226, 'login', 'off'], [310, 'login', 'off'], [106, 'code'], [348, 'code', 'off'], [106, 'code']],
  },
  {
    icon: 'credit-card',
    login: ['Everyday card', 'Debit · ending 1180'],
    at: [[256, 'login'], [284, 'login', 'off'], [368, 'login', 'off'], [164, 'login', 'off'], [406, 'login', 'off'], [164, 'login', 'off']],
  },
  {
    icon: 'hard-drive',
    code: ['Cloud files', '903872'],
    ring: 'fg-3',
    at: [[256, 'code', 'off'], [256, 'code', 'off'], [256, 'code', 'off'], [256, 'code', 'off'], [232, 'code'], [164, 'code']],
  },
];

const FINDINGS = [['lock', 'Weak passwords', 2], ['copy', 'Reused passwords', 1], ['clock', 'Old passwords', 3]];

// A pattern that looks like a QR code. It holds no data.
const QR = Array.from({ length: 15 * 15 }, (_, i) => [i % 15, Math.floor(i / 15)]).filter(([x, y]) => {
  const corner = (a, b) => x >= a && x < a + 5 && y >= b && y < b + 5;
  if (corner(0, 0) || corner(10, 0) || corner(0, 10)) return false;
  return (x * 7 + y * 11 + x * y * 3) % 5 < 2;
});

function View({ on, className = '', children }) {
  return (
    <div className={`sp-view ${className}`} data-on={on}>
      {children}
    </div>
  );
}

function StoryRow({ icon, login, code, star, ring, at, step, order }) {
  const [top, face, off] = at[step];
  const { digits, countdown } = useSampleCode(code?.[1] ?? '', { ice: true, ring });
  return (
    <div className="p-row sp-row" data-on={!off} data-face={face} style={{ '--y': `${top}px`, '--n': order }}>
      <span className="p-ico"><Icon name={icon} /></span>
      <span className="sp-faces">
        {login && (
          <span className="p-meta sp-login"><span className="p-t">{login[0]}</span><span className="p-s">{login[1]}</span></span>
        )}
        {code && <span className="p-meta sp-code"><span className="p-t">{code[0]}</span>{digits}</span>}
      </span>
      <span className="sp-end">
        {star && <span className="sp-login"><Icon name="star" className="p-star" /></span>}
        {code && <span className="sp-code">{countdown}</span>}
      </span>
    </div>
  );
}

/** One phone that turns from the Password Manager into the Authenticator. Styles are in 09-showcase.css. */
export function StoryPhone({ step }) {
  const screen = step === 5 ? 3 : step;
  return (
    <Device label="Drawn preview of both apps with sample data, not a real screenshot">
      <div className="p-app sp-app">
        <div className="p-appbar sp-titles">
          {TITLES.map((title, i) => (
            <span key={title} className="p-appbar-t" data-on={screen === i}>{title}</span>
          ))}
          <span className="p-avatar" data-on={screen !== 2}></span>
        </div>

        <div className="sp-body">
          <View on={screen === 0 || screen === 3}>
            <div className="p-search"><Icon name="search" /><span className="sp-swap"><span data-on={screen === 0}>Search your vault…</span><span data-on={screen === 3}>Find a service…</span></span></div>
          </View>
          <View on={screen === 0} className="sp-filter">
            <div className="p-chips">
              <span className="p-chip on">All items</span>
              <span className="p-chip">Logins</span>
              <span className="p-chip">Cards</span>
              <span className="p-chip">Folders</span>
            </div>
          </View>

          <View on={screen === 1} className="sp-center">
            <div className="sp-score">
              <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" /><circle className="sp-arc" cx="60" cy="60" r="52" pathLength="100" /></svg>
              <span><b>86</b>of 100</span>
            </div>
            {FINDINGS.map(([icon, name, count], i) => (
              <div key={name} className="p-row" style={{ '--n': i }}>
                <span className="p-ico"><Icon name={icon} /></span>
                <span className="p-meta"><span className="p-t">{name}</span></span>
                <span className="sp-count">{count}</span>
              </div>
            ))}
          </View>

          <View on={screen === 2} className="sp-form">
            <span className="p-chip sp-site"><Icon name="globe" />mail.example.com</span>
            <span className="sp-field"><i>Username</i><b>alex.m</b></span>
            <span className="sp-field"><i>Password</i><b>••••••••••••</b></span>
            <span className="p-label">Fill from BYNOX</span>
            <span className="sp-button">Sign in</span>
          </View>

          <View on={screen === 4} className="sp-scan sp-ice">
            <div className="sp-finder">
              <svg viewBox="0 0 15 15">
                {[[0, 0], [10, 0], [0, 10]].map(([x, y]) => (
                  <g key={`${x}${y}`}><rect x={x + 0.5} y={y + 0.5} width="4" height="4" className="sp-eye" /><rect x={x + 1.75} y={y + 1.75} width="1.5" height="1.5" /></g>
                ))}
                <path d={QR.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')} />
              </svg>
              <i className="sp-beam" />
            </div>
          </View>

          {ROWS.map((row, i) => (
            <StoryRow key={row.login?.[0] ?? row.code[0]} {...row} step={step} order={i} />
          ))}
        </div>

        <div className="sp-tabs">
          <div data-on={screen < 2}><VaultTabs /></div>
          <div className="sp-ice" data-on={screen > 2}><CodeTabs /></div>
        </div>
      </div>
    </Device>
  );
}
