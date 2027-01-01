import { Icon } from './Icon.jsx';
import { useSampleCode } from './useSampleCode.jsx';

/** A sample authenticator row. */
export function CodeRow({ icon, name, first, ice, ring }) {
  const { digits, countdown } = useSampleCode(first, { ice, ring });
  return (
    <div className="p-row">
      <span className={ice ? 'p-ico ice' : 'p-ico'}>
        <Icon name={icon} />
      </span>
      <span className="p-meta">
        <span className="p-t">{name}</span>
        {digits}
      </span>
      {countdown}
    </div>
  );
}
