# BYNOX website

The public website for BYNOX Password Manager and the upcoming BYNOX Authenticator. Built with React and Vite.

```
npm install
npm run dev      # local server
npm run lint
npm run build    # output in dist/
```

The design follows `BYNOX_WEB_DESIGN_SYSTEM.md` (version 2.0) and the approved one-page site `bynox-website/`.
Product facts come only from `BYNOX_ECOSYSTEM.md`.

## Where things are

- `src/routes.js`: every page, with its title, description and place in the top bar
- `src/pages/`: one file per page
- `src/sections/`: the parts of Home, plus the background and footer
- `src/components/`: shared parts
- `src/blocks/`: sections with a layout of their own, such as the backup calendar and the unlock steps
- `src/art/`: the drawing at the top of each inner page. `useDrawing.js` runs them. For a new release, add its mountain
  in `Ridges.jsx`
- `src/content/`: questions and answers, and the Free and Premium table
- `src/motion/`: motion logic. `frame.js` is one shared loop that stops when nothing moves, and
  `turn.js` turns the drawing of one page into the drawing of the next
- `src/styles/00` to `07`: the approved styles, with small changes for speed. `08-pages.css` adds the inner pages and this site's own parts,
  and `09-showcase.css` the apps on Home and small movements. `10-art.css` styles the drawings

`src/pages/Privacy.jsx` is the privacy policy that Google Play links to. When the app collects something new, change it and
its date first, together with the Data safety form in Play Console.
`src/pages/Terms.jsx` holds the terms. The app opens both pages, and its offline copies must say the same.

To add a page, add it to `src/routes.js`, `src/main.jsx` and `src/prerender.jsx`, and wrap it in `<Page>`.

## The drawn apps

Each app has one drawn phone, used on Home and on its own page. On Home it has a few facts and a link to the page. Details belong on the app pages.

- `src/components/AppScreens.jsx`: the home screens of both apps. The Password Manager is drawn after screenshots of
  version 3.0.0, the Authenticator after its code, both with sample data. Update them when the apps change
- `src/components/SettingsScreens.jsx`: the PIN, autofill and language screens on the Password Manager page
- `src/components/Phones.jsx`: the phones around them, and the stage on the app pages, where
  the phone turns to face the cursor (`Stage3D.jsx`)
- `src/styles/09-showcase.css`: the layout, and the apps' own colors for the light and the dark theme
- `src/content/authenticator.js`: what the Authenticator can do and what is left. The Authenticator page lists it, and the
  line under "Availability" on Home counts it
- `merriweather.woff2` and `roboto-slab.woff2` in `src/assets/fonts/` are the apps' fonts, cut down to basic Latin letters.
  Text in the drawn screens can only use those

## Motion

To keep scrolling smooth:

- Use `watchScroll` from `frame.js` instead of a scroll listener, so the page reads its position once per frame.
- Animate `transform` and `opacity` only, and avoid `backdrop-filter` and blend modes on large areas.
- Do not change the accent variables on a large element while scrolling. Crossfade two finished layers instead.

All motion follows the visitor's reduced-motion setting, and the footer has a switch to turn it off.

## Build

`npm run build` makes finished HTML for each page, such as `dist/security/index.html`, and a `404.html`. Text
and links show before any JavaScript loads, and direct links work on ordinary static hosting. The site expects
to be served from the root of a domain. The one-time code demo needs HTTPS or localhost.

The build also writes `sitemap.xml`, `robots.txt` and the link preview tags of each page. They use the address in
`SITE` in `src/routes.js`. The preview image is `public/link-preview.jpg` (1200 × 630).

For AI assistants it writes `llms.txt`, a short guide to the site (https://llmstxt.org), and `index.md` beside each
`index.html`, a Markdown copy of that page. The copies come from the finished pages, so they need no work of their own.
The guide's text is in `scripts/llms.js`: change it when a main fact changes, for example when BYNOX Authenticator is
released.

## Publishing

`main` is published to https://bynox.compilage.com by `.github/workflows/deploy.yml`. Work happens on branches and
reaches `main` through a reviewed pull request. `CLAUDE.md` has the rules.
