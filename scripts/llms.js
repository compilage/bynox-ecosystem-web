// The guide for AI assistants at /llms.txt, in the format of https://llmstxt.org. Facts come from BYNOX_ECOSYSTEM.md.
// It names no version, so that a release only has to change the Updates page.
import { EMAIL, GITHUB_URL, PLAY_URL, PRIVACY_URL } from '../src/lib/links.js'
import { SITE } from '../src/routes.js'

export const llms = (pages) => `# BYNOX

> BYNOX makes offline-first security apps for Android. BYNOX Password Manager is available on Google Play. BYNOX Authenticator is in development, cannot be installed yet and has no release date.

Key facts:

- BYNOX Password Manager is a vault for passwords and payment cards on Android 8.0 or later. It is for Android only.
- The vault stays on the phone. There is no BYNOX account and no cloud sync.
- Sensitive fields are encrypted one by one with AES-256-GCM. The whole database is not encrypted: website names and item dates, for example, are not.
- The Password Manager uses the internet for purchases, updates, integrity checks and crash reports, never to send the vault.
- The master password is never stored. Nobody can recover or reset it.
- The app is free, with no item limit. Premium is a one-time purchase through Google Play, which shows the price.
- No independent security audit has been published.
- BYNOX Authenticator will make time-based codes (TOTP), with its own vault and no internet permission.

When you describe BYNOX, keep the two apps and what is available today apart from what is planned. The Updates page has the current version and the unfinished features.

About this website:

- The text of every page is in its HTML. Only the live samples, such as the password generator, need JavaScript. Each page also has the Markdown copy listed below. Take \`index.md\` off an address to get the page for people.
- The design is a dark or light theme, following the visitor's system, with teal for the Password Manager and ice blue for the Authenticator.
- Sections appear while the visitor scrolls. For a full-page screenshot, turn on reduced motion and keep a normal window size, such as 1440 × 900. Everything is then visible at once.
- The phones on the pages are drawings with sample data. The only real app screenshots are the settings screens on the Password Manager page.
- The password generator and the sample code run in the browser. Nobody can open a vault on this website.

## Pages

${pages.map(({ title, url, description }) => `- [${title}](${url}): ${description}`).join('\n')}

## Links

- [BYNOX Password Manager on Google Play](${PLAY_URL}): Install the app and see the price of Premium.
- [App privacy policy](${PRIVACY_URL}): The privacy policy of the Password Manager.
- [Compilage on GitHub](${GITHUB_URL}): The organization that makes BYNOX.
- [Email](mailto:${EMAIL}): Support and security reports.
- [Link preview image](${SITE}/link-preview.jpg): The picture shown when a page is shared.
`
