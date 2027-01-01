// The public address, for link previews, the sitemap and search engines.
export const SITE = 'https://bynox.compilage.com'

// Every page. `nav` puts it in the top bar, which holds up to 5 links, and `icon` is for the phone menu.
// `page` is the file in src/pages. scripts/prerender.js writes one HTML
// file per page from this list, so every address works on a plain static host.
export const ROUTES = [
  {
    path: '/',
    page: 'Home',
    title: 'BYNOX: offline-first security apps for Android',
    description:
      'BYNOX makes offline-first security apps for Android: a password manager you can install today, and an authenticator in development.',
  },
  {
    path: '/password-manager',
    page: 'PasswordManager',
    label: 'Password Manager',
    icon: 'vault',
    nav: true,
    title: 'BYNOX Password Manager',
    description:
      'An offline-first Android vault for passwords and payment cards, with autofill, a generator and a Security Center.',
  },
  {
    path: '/authenticator',
    page: 'Authenticator',
    label: 'Authenticator',
    icon: 'zap',
    nav: true,
    title: 'BYNOX Authenticator',
    description: 'An offline Android app for one-time codes, with no internet permission. In development.',
  },
  {
    path: '/security',
    page: 'Security',
    label: 'Security',
    icon: 'shield-check',
    nav: true,
    title: 'Security at BYNOX',
    description: 'How BYNOX encrypts your vault, what stays unencrypted, what uses the network, and the known limits.',
  },
  {
    path: '/backups',
    page: 'Backups',
    label: 'Backups',
    title: 'BYNOX backups',
    description: 'Encrypted backups that refuse to open if a single byte changes, and how to move to a new phone.',
  },
  {
    path: '/pricing',
    page: 'Pricing',
    label: 'Pricing',
    icon: 'credit-card',
    nav: true,
    title: 'BYNOX pricing',
    description: 'BYNOX Password Manager is free. Premium is a one-time purchase through Google Play.',
  },
  {
    path: '/updates',
    page: 'Updates',
    label: 'Updates',
    title: 'BYNOX updates',
    description: 'What changed in BYNOX Password Manager 3.0.0, and what is still being built.',
  },
  {
    path: '/support',
    page: 'Support',
    label: 'Support',
    icon: 'info',
    nav: true,
    title: 'BYNOX support',
    description: 'Search answers about BYNOX Password Manager, BYNOX Authenticator and Premium, or contact us.',
  },
  {
    path: '/privacy',
    page: 'Privacy',
    label: 'Privacy policy',
    title: 'BYNOX Password Manager privacy policy',
    description: 'What BYNOX Password Manager and this website collect, why, who receives it, and how to reach us.',
  },
  {
    path: '/terms',
    page: 'Terms',
    label: 'Terms and conditions',
    title: 'BYNOX Password Manager terms and conditions',
    description: 'The terms for using BYNOX Password Manager: your master password, backups, Premium, refunds and liability.',
  },
]

export const routeFor = (pathname) =>
  ROUTES.find(({ path }) => path === pathname.replace(/(.)\/+$/, '$1')) ?? NOT_FOUND

export const NOT_FOUND = {
  path: '*',
  page: 'NotFound',
  title: 'Page not found: BYNOX',
  description: 'This page does not exist.',
}
