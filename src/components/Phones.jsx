import { CodesScreen, VaultScreen } from './AppScreens.jsx';
import { Icon } from './Icon.jsx';
import { Stage3D } from './Stage3D.jsx';

/** The phone around an app screen. */
export function Phone({ label, children }) {
  return <div className="app-phone" role="img" aria-label={label}>{children}</div>;
}

/** The home screen of BYNOX Password Manager in a phone. */
export function VaultPhone() {
  return <Phone label="The home screen of BYNOX Password Manager, drawn with sample data: vault health 92, and tiles for passwords, cards, folders and favourites"><VaultScreen /></Phone>;
}

/** The home screen of BYNOX Authenticator in a phone. */
export function CodesPhone() {
  return <Phone label="The home screen of BYNOX Authenticator, drawn with sample data: a list of accounts with their sign-in codes and countdowns"><CodesScreen /></Phone>;
}

/** A phone that tilts towards the pointer, with three labels beside it. */
export function PhoneStage({ labels, children }) {
  return (
    <div className="showcase-stage">
      <Stage3D>
        <div className="stage-pedestal"></div>
        {children}
        <div className="stage-glare"></div>
        <ul className="stage-labels">
          {labels.map(([icon, text], i) => (
            <li key={text} className={`float-chip fc-${'abc'[i]}`}><Icon name={icon} />{text}</li>
          ))}
        </ul>
      </Stage3D>
      <p className="cs-caption"><Icon name="info" />Illustration · sample data</p>
    </div>
  );
}
