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
- `src/content/`: questions and answers, and the Free and Premium table
- `src/motion/`: motion logic. `frame.js` is one shared loop that stops when nothing moves
- `src/styles/00` to `07`: the approved styles, unchanged. `08-pages.css` adds the inner pages and this site's own parts

To add a page, add it to `src/routes.js`, `src/main.jsx` and `src/prerender.jsx`, and wrap it in `<Page>`.

## The shield on Home

`src/assets/bynox_lottie_onboard_1.json` is played by `src/motion/lottie.js`, a small player for simple Lottie
files: shapes, solid fills and strokes, trim paths and eased keyframes. The file needs an `idle` marker where its
loop starts. If a new file uses anything else, the build stops with an error.

## Motion

All motion follows the visitor's reduced-motion setting, and the footer has a switch to turn it off.

## Build

`npm run build` makes finished HTML for each page, such as `dist/security/index.html`, and a `404.html`. Text
and links show before any JavaScript loads, and direct links work on ordinary static hosting. The site expects
to be served from the root of a domain. The one-time code demo needs HTTPS or localhost.
