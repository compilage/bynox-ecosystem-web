// The app showcase on Home. Each feature is one step of the story, in this order, and the drawn phone follows it.
export const APPS = [
  {
    id: 'manager',
    tab: 'Password Manager',
    short: 'Passwords',
    icon: 'vault',
    name: 'BYNOX Password Manager',
    title: 'One vault for your logins and cards.',
    text: 'Passwords and card numbers are encrypted on your phone, and the vault opens without a connection.',
    steps: [
      { title: 'One organized vault', text: 'Logins, cards, folders and favorites, with search that works offline.' },
      { title: 'Security Center', text: 'Finds weak, reused and old passwords, and scores your vault.' },
      { title: 'Autofill', text: 'Signs you in to apps and websites without typing.' },
    ],
  },
  {
    id: 'codes',
    tab: 'Authenticator',
    icon: 'zap',
    name: 'BYNOX Authenticator',
    unreleased: true,
    title: 'Sign-in codes, made on your phone.',
    text: 'A separate app for the second step of signing in. It is still being built, so you cannot install it yet.',
    steps: [
      { title: 'Live codes', text: 'A fresh code every 30 seconds, with no internet permission.' },
      { title: 'Quick setup', text: 'Scan a QR code, choose an image of one, or type the key.' },
    ],
  },
  {
    id: 'together',
    tab: 'Together',
    icon: 'layers',
    name: 'The ecosystem',
    title: 'Two steps. Two separate vaults.',
    text: 'Your password is the first step of signing in, and a code is the second. Each app looks after one.',
    steps: [{ title: 'Together' }],
    points: [
      { title: 'Nothing shared', text: 'Separate vaults, databases and keys.' },
      { title: 'Built alike', text: 'The same encryption code and design.' },
      { title: 'No sign-up', text: 'No BYNOX account to create.' },
    ],
  },
];

/** The small labels beside the phone: one pair per step. */
export const LABELS = [
  [['wifi-off', 'Works offline', 'In airplane mode'], ['lock', 'Encrypted', 'On your phone']],
  [['smartphone', 'On-device check', 'Nothing uploaded'], ['shield-check', 'Vault score', 'From 0 to 100']],
  [['globe', 'Checks the site', 'Before it fills'], ['zap', 'One tap', 'No typing']],
  [['timer', 'Live countdown', '30-second window'], ['wifi-off', 'Offline codes', 'No connection']],
  [['search', 'Scan to add', 'Camera or image'], ['lock', 'Encrypted', 'Names, secrets']],
  [['layers', 'Same foundation', 'Encryption code'], ['lock', 'Kept apart', 'Separate vaults']],
];
