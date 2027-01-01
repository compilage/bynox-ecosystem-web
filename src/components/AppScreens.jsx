import { useSampleClock } from './useSampleClock.js';

/**
 * The home screens of both apps, drawn from the real ones: same layout, sizes, colors, fonts and icons, with sample data.
 * The Password Manager follows screenshots of version 3.0.0, the Authenticator its code. Update them when the apps change.
 */

const GLYPHS = {
  gear: <path d="M19.43 12.98c.04-.32.07-.64.07-.98 0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.09-.16-.26-.25-.44-.25-.06 0-.12.01-.17.03l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.06-.02-.12-.03-.18-.03-.17 0-.34.09-.43.25l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98 0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.09.16.26.25.44.25.06 0 .12-.01.17-.03l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.06.02.12.03.18.03.17 0 .34-.09.43-.25l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zm-1.98-1.71c.04.31.05.52.05.73 0 .21-.02.43-.05.73l-.14 1.13.89.7 1.08.84-.7 1.21-1.27-.51-1.04-.42-.9.68c-.43.32-.84.56-1.25.73l-1.06.43-.16 1.13-.2 1.35h-1.4l-.19-1.35-.16-1.13-1.06-.43c-.43-.18-.83-.41-1.23-.71l-.91-.7-1.06.43-1.27.51-.7-1.21 1.08-.84.89-.7-.14-1.13c-.03-.31-.05-.54-.05-.74s.02-.43.05-.73l.14-1.13-.89-.7-1.08-.84.7-1.21 1.27.51 1.04.42.9-.68c.43-.32.84-.56 1.25-.73l1.06-.43.16-1.13.2-1.35h1.39l.19 1.35.16 1.13 1.06.43c.43.18.83.41 1.23.71l.91.7 1.06-.43 1.27-.51.7 1.21-1.07.85-.89.7.14 1.13zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />,
  key: <g className="line"><circle cx="7" cy="12" r="4.3" strokeWidth="2.7" /><path d="M11 12h11M18.5 12v3.2M15.5 12v2.6" strokeWidth="2.7" /></g>,
  card: <><path className="line" strokeWidth="2" d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" /><path d="M3 8h18v4H3z" /></>,
  folder: <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />,
  heart: <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />,
  guard: <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />,
  home: <path d="M12 2.5L2.5 11H5v9.5h4.5V15a2.5 2.5 0 0 1 5 0v5.5H19V11h2.5z" />,
  find: <g className="line" strokeWidth="1.9"><circle cx="11" cy="11" r="8" /><path d="M17 17l5 5M11 6.5a4.5 4.5 0 0 1 4.5 4.5" /></g>,
  history: <path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6a7 7 0 1 1 2.06 4.94l-1.42 1.42A9 9 0 1 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />,
  menu: <path d="M4 18h16a1 1 0 0 0 0-2H4a1 1 0 0 0 0 2zm0-5h16a1 1 0 0 0 0-2H4a1 1 0 0 0 0 2zM3 7a1 1 0 0 0 1 1h16a1 1 0 0 0 0-2H4a1 1 0 0 0-1 1z" />,
  eye: <path d="M12 6a9.77 9.77 0 0 1 8.82 5.5 9.77 9.77 0 0 1-17.64 0A9.77 9.77 0 0 1 12 6m0-2C7 4 2.73 7.11 1 11.5 2.73 15.89 7 19 12 19s9.27-3.11 11-7.5C21.27 7.11 17 4 12 4zm0 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m0-2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z" />,
  search: <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" />,
  more: <path d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />,
  add: <path d="M18 13h-5v5a1 1 0 0 1-2 0v-5H6a1 1 0 0 1 0-2h5V6a1 1 0 0 1 2 0v5h5a1 1 0 0 1 0 2z" />,
  back: <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />,
  next: <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />,
  erase: <path d="M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H7.07L2.4 12l4.66-7H22v14zm-11.59-2L14 13.41 17.59 17 19 15.59 15.41 12 19 8.41 17.59 7 14 10.59 10.41 7 9 8.41 12.59 12 9 15.59z" />,
  save: <path fillRule="evenodd" d="M17 3H5a2 2 0 0 0-2 2v14c0 1.1.89 2 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm2 16H5V5h14v14zM12 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 6h9v4H6z" />,
  shield: <path className="line" strokeWidth="2" d="M12 2.5L4 5.5v6c0 4.8 3.3 8.8 8 10 4.7-1.2 8-5.2 8-10v-6z" />,
  touch: <path fillRule="evenodd" d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74a4.5 4.5 0 1 0-5 0zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6a1.5 1.5 0 0 0-3 0v10.74l-3.43-.72c-.39-.08-.77.04-1.03.3l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.09-.65-.28-1.3-.89-1.58zM17.5 22h-6.3l-3.3-3.3 4.1.85V7.5h.02V15h1.6l4.5 2.23z" />,
  stars: <><path d="M2 15.5h20v2H2z" /><path className="line" strokeWidth="1.4" d="M4.5 7.5v5M2.3 8.75l4.4 2.5M6.7 8.75l-4.4 2.5M12 7.5v5M9.8 8.75l4.4 2.5M14.2 8.75l-4.4 2.5M19.5 7.5v5M17.3 8.75l4.4 2.5M21.7 8.75l-4.4 2.5" /></>,
};

/** An icon around the point x, y. The icons are drawn on 24 units. */
export function Glyph({ name, x, y, size, tone = 'brand' }) {
  const scale = size / 24;
  return <g className={`gl ${tone}`} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${scale})`}>{GLYPHS[name]}</g>;
}

export function StatusBar({ scale }) {
  return (
    <g transform={`scale(${scale})`} className="ink">
      <text className="slab" x="38" y="47" fontSize="23">9:41</text>
      <circle cx="320" cy="38" r="13" className="lens" />
      <path d="M489 47v-6h4v6zM496 47v-11h4v11zM503 47v-16h4v16zM510 47v-20h4v20zM525 34a19 19 0 0 1 26 0l-13 14z" />
      <rect x="562" y="29" width="32" height="18" rx="5" />
      <rect x="595.5" y="34" width="3" height="8" rx="1.5" />
    </g>
  );
}

export const Mist = ({ id, children }) => (
  <radialGradient id={id}><stop offset="0" className={children} /><stop offset="1" className={children} stopOpacity="0" /></radialGradient>
);

const TILES = [
  ['key', '24', 'Passwords', 30, 530],
  ['card', '3', 'Cards', 332, 530],
  ['folder', '6', 'Folders', 30, 802],
  ['heart', '5', 'Favourites', 332, 802],
];

const NAV = [['home', 'Home', 119], ['find', 'Search', 265], ['history', 'Activity', 411]];

/** Home of the Password Manager 3.0.0. */
export function VaultScreen() {
  return (
    <svg className="app-screen" viewBox="0 0 640 1408" aria-hidden="true">
      <defs>
        <linearGradient id="as-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" className="g1" /><stop offset="1" className="g2" /></linearGradient>
        <Mist id="as-m1">mist-a</Mist>
        <Mist id="as-m2">mist-b</Mist>
      </defs>
      <rect width="640" height="1408" className="page" />
      <ellipse cx="60" cy="200" rx="480" ry="300" fill="url(#as-m1)" />
      <ellipse cx="640" cy="560" rx="440" ry="520" fill="url(#as-m2)" />
      <ellipse cx="0" cy="1330" rx="460" ry="420" fill="url(#as-m1)" />

      <path d="M1 -2H639V147a56 56 0 0 1-56 56H57a56 56 0 0 1-56-56z" className="panel" />
      <StatusBar scale={1} />
      <text className="serif ink" x="36" y="151" fontSize="45">Good morning</text>
      <circle cx="569" cy="134" r="38" className="tile" />
      <Glyph name="gear" x={569} y={134} size={39} tone="ink" />

      <rect x="30" y="236" width="580" height="201" rx="56" className="glass-card" />
      <circle cx="131" cy="336" r="61" className="health-track" />
      <circle cx="131" cy="336" r="61" className="health" pathLength="100" transform="rotate(-90 131 336)" />
      <text className="serif ink mid" x="131" y="351" fontSize="42">92</text>
      <text className="serif ink" x="227" y="314" fontSize="32.5">Vault health</text>
      <text className="slab soft" x="227" y="350" fontSize="24.5">2 issues need</text>
      <text className="slab soft" x="227" y="383" fontSize="24.5">attention.</text>
      <path d="M550 327l10 10-10 10" className="chevron" />

      <text className="slab bold soft" x="36" y="493" fontSize="24">QUICK ACCESS</text>
      {TILES.map(([icon, count, label, x, y]) => (
        <g key={label}>
          <rect x={x} y={y} width="278" height="246" rx="44" className="glass-card" />
          <rect x={x + 27} y={y + 28} width="77" height="77" rx="26" className="tile" />
          <Glyph name={icon} x={x + 65.5} y={y + 66} size={39} />
          <text className="serif ink" x={x + 27} y={y + 170} fontSize="44.5">{count}</text>
          <text className="slab soft" x={x + 27} y={y + 212} fontSize="28.5">{label}</text>
        </g>
      ))}

      <text className="slab bold soft" x="36" y="1105" fontSize="24">SECURITY</text>
      <rect x="30" y="1142" width="580" height="300" rx="48" className="glass-card" />
      <rect x="57" y="1176" width="77" height="77" rx="26" className="tile" />
      <Glyph name="guard" x={95.5} y={1214.5} size={38} />
      <text className="serif ink" x="156" y="1226" fontSize="33">Security Center</text>
      <path d="M557 1204l10 10-10 10" className="chevron" />

      <rect x="37" y="1271" width="566" height="117" rx="58" className="nav-shade" />
      <rect x="37" y="1267" width="566" height="117" rx="58" className="nav-bar" />
      <rect x="46" y="1276" width="146" height="99" rx="49" className="nav-on" />
      {NAV.map(([icon, label, x], i) => (
        <g key={label}>
          <Glyph name={icon} x={x} y={1309} size={38} tone={i ? 'quiet' : 'brand'} />
          <text className={`slab mid ${i ? 'medium soft' : 'bold brand'}`} x={x} y="1356" fontSize="23">{label}</text>
        </g>
      ))}
      <circle cx="544" cy="1326" r="50" className="fab" />
      <Glyph name="add" x={544} y={1326} size={46} tone="white" />
    </svg>
  );
}

// The sample accounts of the app's own previews. A tile cuts long names, as the app does.
const FAVOURITES = [
  { name: 'Example Mail', sub: 'demo@exampl…', code: '482915' },
  { name: 'Sample Travel', sub: 'Personal', code: '077341' },
];
const OTHERS = [
  { name: 'Sample Bank', sub: 'Personal', code: '90387261' },
  { name: 'Demo Notes', sub: 'demo@example.com', code: '271828' },
];

/** The digits in two groups. All characters have the same width, and a new code rolls in digit by digit. */
function Digits({ first, round, x, y }) {
  const code = round ? nextCode(first, round) : first;
  const half = code.length / 2;
  return [...code].map((digit, i) => (
    <text key={`${i}-${round}`} className={round ? 'digit ink roll' : 'digit ink'} style={{ '--i': i }} x={x + (i + (i >= half ? 1 : 0)) * 17.3} y={y} fontSize="28">{digit}</text>
  ));
}

/** Another sample code for every round. It only has to look different. */
function nextCode(first, round) {
  const size = 10 ** first.length;
  return String((Number(first) * 31 + round * 7368787) % size).padStart(first.length, '0');
}

function Ring({ x, y, left }) {
  return (
    <g className={left <= 5 ? 'ring hurry' : 'ring'}>
      <circle cx={x} cy={y} r="17.5" className="ring-track" />
      <circle cx={x} cy={y} r="17.5" className="ring-left" pathLength="30" strokeDasharray={`${left} 30`} transform={`rotate(${-90 - left * 12} ${x} ${y})`} />
      <text className="slab medium ink mid" x={x} y={y + 5} fontSize="14">{left}</text>
    </g>
  );
}

function Monogram({ x, y, name }) {
  return (
    <>
      <rect x={x} y={y} width="44" height="44" rx="16" className="mono-tile" />
      <text className="serif brand mid" x={x + 22} y={y + 30} fontSize="22">{name[0]}</text>
    </>
  );
}

function Names({ x, y, name, sub }) {
  return (
    <>
      <text className="serif ink" x={x} y={y + 17.5} fontSize="16">{name}</text>
      <text className="slab soft" x={x} y={y + 38} fontSize="14">{sub}</text>
    </>
  );
}

function Heading({ y, width, count, children }) {
  return (
    <>
      <text className="slab bold soft eyebrow" x="20" y={y + 16.2} fontSize="12">{children}</text>
      <rect x={28 + width} y={y + 2} width="26" height="20" rx="10" className="count" />
      <text className="slab medium soft mid" x={41 + width} y={y + 16.2} fontSize="12">{count}</text>
    </>
  );
}

/** Home of the Authenticator, in the sizes of its code (dp). Its rings follow the clock, as real ones do. */
export function CodesScreen() {
  const [clock, { left, round }] = useSampleClock();
  return (
    <svg className="app-screen codes" viewBox="0 0 360 792" ref={clock} aria-hidden="true">
      <defs><Mist id="as-m3">mist-c</Mist></defs>
      <rect width="360" height="792" className="page" />
      <circle cx="306" cy="222" r="324" fill="url(#as-m3)" />

      <path d="M.5 -2H359.5V144a36 36 0 0 1-36 36H36.500a36 36 0 0 1-36-36z" className="solid-card" />
      <StatusBar scale={0.5625} />
      <circle cx="38" cy="76" r="21.5" className="round" />
      <Glyph name="menu" x={38} y={76} size={22} tone="ink" />
      <text className="serif ink" x="74" y="84.5" fontSize="24">Authenticator</text>
      <circle cx="322" cy="76" r="21.5" className="round" />
      <Glyph name="eye" x={322} y={76} size={22} tone="ink" />
      <rect x="16.5" y="112.5" width="327" height="51" rx="25.5" className="field" />
      <Glyph name="search" x={42} y={138} size={20} tone="quiet" />
      <text className="slab hint" x="60" y="143.500" fontSize="16">Search accounts</text>

      <Heading y={196} width={83} count="2">FAVOURITES</Heading>
      {FAVOURITES.map(({ name, sub, code }, i) => {
        const x = 16 + i * 170;
        return (
          <g key={name}>
            <rect x={x + 0.5} y="232.5" width="157" height="163" rx="23.5" className="solid-card" />
            <Monogram x={x + 16} y={246} name={name} />
            <Ring x={x + 86} y={268} left={left} />
            <Glyph name="more" x={x + 134} y={268} size={24} tone="ink" />
            <Names x={x + 16} y={300} name={name} sub={sub} />
            <Digits first={code} round={round} x={x + 16} y={375} />
          </g>
        );
      })}

      <Heading y={424} width={127} count="2">OTHER ACCOUNTS</Heading>
      <rect x="16.5" y="460.5" width="327" height="207" rx="23.5" className="solid-card" />
      {OTHERS.map(({ name, sub, code }, i) => {
        const y = 460 + i * 104;
        return (
          <g key={name}>
            {i > 0 && <path d={`M88 ${y}H328`} className="divider" />}
            <Monogram x={32} y={y + 12} name={name} />
            <Names x={88} y={y + 12} name={name} sub={sub} />
            <Digits first={code} round={round} x={88} y={y + 83} />
            <Ring x={272} y={y + 52} left={left} />
            <Glyph name="more" x={320} y={y + 52} size={24} tone="ink" />
          </g>
        );
      })}
      <rect x="192.5" y="696.5" width="151" height="55" rx="27.5" className="fab" />
      <Glyph name="add" x={220} y={724} size={24} tone="white" />
      <text className="slab bold white" x="240" y="729" fontSize="14">Add account</text>
    </svg>
  );
}
