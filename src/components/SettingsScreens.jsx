import { Glyph, Mist, StatusBar } from './AppScreens.jsx';
import { Icon } from './Icon.jsx';
import { Phone } from './Phones.jsx';

/**
 * Three settings screens of the Password Manager 3.0.0, drawn from its screenshots and its dark theme.
 * Two things differ so that every screen fits: the language rows are a little lower, and the last autofill row is left out.
 */

const at = (i) => ({ '--i': i });

/** The background and the bar at the top. The bar has a line below it where the content scrolls under it. */
function Screen({ id, title, line, children }) {
  return (
    <svg className="app-screen settings" viewBox="0 0 640 1408" aria-hidden="true">
      <defs>
        <Mist id={`${id}-a`}>mist-a</Mist>
        <Mist id={`${id}-b`}>mist-b</Mist>
      </defs>
      <rect width="640" height="1408" className="page" />
      <ellipse cx="330" cy="190" rx="560" ry="420" fill={`url(#${id}-a)`} />
      <ellipse cx="640" cy="900" rx="420" ry="520" fill={`url(#${id}-b)`} />
      {line && <><rect width="640" height="184" className="bar" /><path d="M0 184H640" className="split" /></>}
      <StatusBar scale={1} />
      <circle cx="64" cy="128" r="35" className="tile" />
      <Glyph name="back" x={64} y={128} size={44} tone="ink" />
      <text className="serif ink" x="128" y="143" fontSize="42.5">{title}</text>
      {children}
    </svg>
  );
}

const COLUMNS = [144, 320, 496];
const ROWS = [714, 891, 1068, 1245];
const KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 0].map((key, i) => ({ key, x: COLUMNS[i % 3], y: ROWS[Math.floor(i / 3)] }));
const SAMPLE_PIN = [2, 5, 8, 0, 9, 6];

/** Creating a PIN. A sample PIN is typed again and again. */
function PinScreen() {
  return (
    <Screen id="as-pin" title="PIN unlock">
      <rect x="257" y="201" width="126" height="126" rx="42" className="tile" />
      <rect x="297.5" y="247" width="45" height="35.5" rx="3" className="pin-box" />
      <text className="pin-123 mid" x="321.5" y="272" fontSize="20">123</text>
      <text className="serif ink mid" x="320" y="401" fontSize="45">Create your PIN</text>
      <text className="slab soft mid" x="320" y="450.500" fontSize="29">Choose a PIN to unlock your vault</text>

      <path d="M1 1410V550a62 62 0 0 1 62-62H577a62 62 0 0 1 62 62V1410z" className="pad" />
      {SAMPLE_PIN.map((digit, i) => <circle key={digit} cx={187 + i * 53.2} cy="554" r="11.500" className="dot" />)}
      <g className="typed">
        {SAMPLE_PIN.map((digit, i) => <circle key={digit} cx={187 + i * 53.2} cy="554" r="13" className="dot-on" style={at(i)} />)}
      </g>

      {KEYS.filter(({ key }) => key !== null).map(({ key, x, y }) => (
        <g key={key}>
          <circle cx={x} cy={y} r="73" className="key" />
          {SAMPLE_PIN.includes(key) && <circle cx={x} cy={y} r="73" className="key-on" style={at(SAMPLE_PIN.indexOf(key))} />}
          <text className="serif ink mid" x={x} y={y + 16} fontSize="45">{key}</text>
        </g>
      ))}
      <Glyph name="erase" x={144} y={1245} size={43} tone="quiet" />
      <circle cx="496" cy="1245" r="74" className="solid waiting" />
      <circle cx="496" cy="1245" r="74" className="solid ready" />
      <Glyph name="next" x={496} y={1245} size={43} tone="on-solid" />
    </Screen>
  );
}

function Switch({ x, y, i, checked }) {
  return (
    <g className="switch" style={at(i)}>
      <rect x={x + 1.5} y={y + 1.5} width="89" height="54" rx="27" className="switch-rest" />
      <rect x={x} y={y} width="92" height="57" rx="28.500" className="switch-track" />
      <g className="switch-knob">
        <circle cx={x + 64} cy={y + 28.5} r="21.500" />
        {checked && <path d={`M${x + 55} ${y + 29}l6 6 12-13`} />}
      </g>
    </g>
  );
}

const OPTIONS = [
  { icon: 'save', title: 'Offer Save', lines: ['Ask to save new', 'sign-in'], y: 727 },
  { icon: 'shield', title: 'Fill Protection', lines: ['Fill only from an', 'unlocked vault'], y: 895 },
  { icon: 'touch', title: 'Fill Assist', lines: ['Allow extra help', 'when filling sign-in', 'forms'], y: 1063, off: true },
];

/** Autofill settings. The switches that are on turn on when the screen appears. */
function AutofillScreen() {
  return (
    <Screen id="as-fill" title="Autofill" line>
      <rect x="30" y="202" width="580" height="429" rx="44" className="sheet" />
      <rect x="57" y="254" width="77" height="77" rx="26" className="tile" />
      <Glyph name="stars" x={96} y={291} size={47} />
      <text className="serif ink" x="156" y="260" fontSize="32.500">Autofill service</text>
      <text className="slab soft" x="156" y="306" fontSize="28.500">Fill your saved passwords in</text>
      <text className="slab soft" x="156" y="347" fontSize="28.500">apps and websites.</text>
      <rect x="57" y="377" width="526" height="113" rx="28" className="inset" />
      <text className="slab medium soft" x="78" y="422" fontSize="23.500">Status</text>
      <text className="slab bold good" x="78" y="463" fontSize="27">On and ready</text>
      <Switch x={470} y={405} i={0} checked />
      <rect x="58" y="513" width="524" height="90" rx="45" className="outline" />
      <text className="slab medium brand mid" x="320" y="569" fontSize="28">Open system settings</text>

      <text className="serif soft" x="36" y="703" fontSize="29">Additional options</text>
      <rect x="30" y="727" width="580" height="544" rx="44" className="sheet" />
      {OPTIONS.map(({ icon, title, lines, y, off }, i) => {
        const middle = y + 1 + lines.length * 21;
        return (
          <g key={title}>
            {i > 0 && <path d={`M156 ${y - 2}H609`} className="split" />}
            <rect x="57" y={middle} width="77" height="77" rx="26" className={off ? 'tile gold' : 'tile'} />
            <Glyph name={icon} x={96} y={middle + 38} size={45} />
            <text className="serif ink" x="156" y={y + 52} fontSize="32.500">{title}</text>
            {lines.map((line, n) => <text key={line} className="slab soft" x="156" y={y + 94 + n * 41.5} fontSize="28.500">{line}</text>)}
            {off ? (
              <g className="switch-off">
                <rect x="492.500" y={middle + 11} width="89" height="54" rx="27" />
                <circle cx="519" cy={middle + 38} r="14" />
              </g>
            ) : <Switch x={491} y={middle + 10} i={i + 1} />}
          </g>
        );
      })}
    </Screen>
  );
}

const LANGUAGES = [
  ['English', 'English (United Kingdom)'],
  ['English (US)', 'English (United States)'],
  ['हिन्दी', 'Hindi'],
  ['भोजपुरी', 'Bhojpuri'],
  ['Русский', 'Russian (Russia)'],
  ['한국어', 'Korean (South Korea)'],
  ['简体中文', 'Chinese (China)'],
];

function Radio({ y, i }) {
  return (
    <>
      <circle cx="566" cy={y} r="13.500" className="radio" />
      <g className={i ? 'radio-on' : 'radio-on chosen'} style={at(i)}>
        <circle cx="566" cy={y} r="13.500" />
        <circle cx="566" cy={y} r="7.500" className="radio-dot" />
      </g>
    </>
  );
}

/** Language settings. The choice moves down the list, and "Apply" lights up as soon as it differs from the one in use. */
function LanguageScreen() {
  return (
    <Screen id="as-lang" title="Language" line>
      <text className="serif soft" x="36" y="223" fontSize="29">Choose a language</text>
      <rect x="30" y="247" width="580" height="1006" rx="44" className="sheet" />
      <text className="serif ink" x="57" y="298" fontSize="32.500">System default</text>
      <text className="slab soft" x="57" y="341" fontSize="28.500">Follows your phone’s</text>
      <text className="slab soft" x="57" y="382" fontSize="28.500">language</text>
      <rect x="424" y="310" width="102" height="37" rx="13" className="tag" />
      <text className="slab medium brand mid" x="475" y="337" fontSize="23.500">In use</text>
      <Radio y={328} i={0} />
      {LANGUAGES.map(([name, english], i) => {
        const y = 411 + i * 120;
        return (
          <g key={english}>
            <path d={`M57 ${y}H583`} className="split" />
            <text className="serif ink" x="57" y={y + 51} fontSize="32.500">{name}</text>
            <text className="slab soft" x="57" y={y + 93} fontSize="28.500">{english}</text>
            <Radio y={y + 61} i={i + 1} />
          </g>
        );
      })}
      <rect x="28" y="1283" width="584" height="92" rx="46" className="solid waiting" />
      <rect x="28" y="1283" width="584" height="92" rx="46" className="solid ready" />
      <text className="slab bold on-solid mid" x="320" y="1338.500" fontSize="27.500">Apply</text>
    </Screen>
  );
}

const SETTINGS = [
  { name: 'PIN unlock', label: 'Creating a PIN on a number pad', screen: <PinScreen /> },
  { name: 'Autofill settings', label: 'Autofill settings, with the service, Offer Save and Fill Protection switched on', screen: <AutofillScreen /> },
  { name: 'Languages, in beta', label: 'The language list, with English, Hindi, Bhojpuri, Russian, Korean and Chinese', screen: <LanguageScreen /> },
];

/** Three settings screens beside each other. On phones they are swiped. */
export function SettingsPhones() {
  return (
    <>
      <ul className="screens" data-stagger tabIndex={0} aria-label="Settings screens">
        {SETTINGS.map(({ name, label, screen }) => (
          <li key={name}>
            <div className="screens-phone seq"><Phone label={label}>{screen}</Phone></div>
            <p>{name}</p>
          </li>
        ))}
      </ul>
      <p className="cs-caption screens-caption"><Icon name="info" />Illustration · sample data</p>
    </>
  );
}
