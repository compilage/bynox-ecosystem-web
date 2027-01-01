import { CodeRow } from './CodeRow.jsx';
import { Icon } from './Icon.jsx';
import { Stage3D } from './Stage3D.jsx';

/** The drawn device. Its screen shows whatever is inside. */
export function Device({ small, label, children }) {
  return (
    <div className="pw-main">
      <div className={small ? 'phone phone-sm' : 'phone'} role="img" aria-label={label}>
        <div className="phone-screen">
          <div className="p-status"><span>9:41</span><span className="p-status-dots"><i></i><i></i><i></i></span></div>
          {children}
        </div>
      </div>
    </div>
  );
}

function Phone({ small, label, title, search, children }) {
  return (
    <Device small={small} label={label}>
      <div className="p-app">
        <div className="p-appbar"><span className="p-appbar-t">{title}</span><span className="p-avatar"></span></div>
        <div className="p-search"><Icon name="search" />{search}</div>
        {children}
      </div>
    </Device>
  );
}

function Row({ icon, title, sub, star }) {
  return (
    <div className="p-row">
      <span className="p-ico"><Icon name={icon} /></span>
      <span className="p-meta"><span className="p-t">{title}</span><span className="p-s">{sub}</span></span>
      {star && <Icon name="star" className="p-star" />}
    </div>
  );
}

const VAULT_TABS = [['vault', 'Vault'], ['folder', 'Folders'], ['wand-sparkles', 'Generate'], ['sliders-horizontal', 'Settings']];
const CODE_TABS = [['zap', 'Codes'], ['search', 'Find'], ['sliders-horizontal', 'Settings']];

function Tabs({ tabs, on }) {
  return (
    <div className="p-tabbar">
      {tabs.map(([icon, label]) => (
        <span key={label} className={label === on ? 'p-tab on' : 'p-tab'}><Icon name={icon} />{label}</span>
      ))}
    </div>
  );
}

export const VaultTabs = () => <Tabs on="Vault" tabs={VAULT_TABS} />;
export const CodeTabs = () => <Tabs on="Codes" tabs={CODE_TABS} />;

function Labels({ items, ice }) {
  return items.map(([icon, title, sub], i) => (
    <div key={title} className={`float-chip fc-${'abc'[i]}${ice ? ' ice' : ''}`}><Icon name={icon} /><span><b>{title}</b><span className="sub">{sub}</span></span></div>
  ));
}

function Stage({ children }) {
  return (
    <div className="showcase-stage">
      <Stage3D>
        <div className="stage-pedestal"></div>
        <div className="stage-glare"></div>
        {children}
      </Stage3D>
      <p className="cs-caption"><Icon name="info" />Illustrative preview · not a real screenshot</p>
    </div>
  );
}

/** The drawn Password Manager. It shows only what version 3.0.0 has: logins, cards and folders. */
export function VaultPhone({ label }) {
  return (
    <Phone label={label} title="BYNOX Vault" search="Search your vault…">
      <div className="p-chips">
        <span className="p-chip on">All items</span>
        <span className="p-chip">Logins</span>
        <span className="p-chip">Cards</span>
        <span className="p-chip">Folders</span>
      </div>
      <span className="p-label">Favorites</span>
      <Row icon="globe" title="mail.example.com" sub="alex.m · sign-in" star />
      <Row icon="credit-card" title="Travel card" sub="Credit · ending 4421" star />
      <span className="p-label">Recent</span>
      <Row icon="globe" title="shop.example.com" sub="alex.m · sign-in" />
      <Row icon="credit-card" title="Everyday card" sub="Debit · ending 1180" />
      <VaultTabs />
    </Phone>
  );
}

export function VaultStage() {
  return (
    <Stage>
      <VaultPhone label="Drawn preview of a vault with sample logins and cards, not a real screenshot" />
      <Labels items={[['wifi-off', 'Airplane mode ok', 'Vault fully usable'], ['lock', 'Local encryption', 'On your phone'], ['zap', 'Autofill', 'Sign in without typing']]} />
    </Stage>
  );
}

/** The drawn Authenticator, which is still in development. */
export function CodesStage() {
  return (
    <Stage>
      <Phone small label="Drawn preview of a list with sample sign-in codes, not a real screenshot" title="Authenticator" search="Find a service…">
        <span className="p-label">Verification codes</span>
        <CodeRow icon="globe" name="Mail" first="482915" ice />
        <CodeRow icon="package" name="Shopping" first="077341" ring="fg-2" />
        <CodeRow icon="hard-drive" name="Cloud files" first="903872" ice ring="fg-3" />
        <CodeTabs />
      </Phone>
      <Labels ice items={[['timer', 'Live countdown', '30-second window'], ['wifi-off', 'Offline codes', 'No connection needed'], ['copy', 'Copy a code', 'Cleared after 60 seconds']]} />
    </Stage>
  );
}
