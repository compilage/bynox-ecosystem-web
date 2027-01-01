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
- `src/styles/00` to `07`: the approved styles, unchanged. `08-pages.css` adds the inner pages and this site's own parts,
  and `09-showcase.css` the app showcase and small movements

To add a page, add it to `src/routes.js`, `src/main.jsx` and `src/prerender.jsx`, and wrap it in `<Page>`.

## The app showcase on Home

One drawn phone plays both apps while its stage stays in view.

- `src/content/apps.js`: the text, the steps and the labels beside the phone
- `src/components/StoryPhone.jsx`: the phone's screens, and the rows that move from one screen to the next
- `src/motion/usePinnedSteps.js`: turns scrolling, or a tap on a tab or feature, into a step
- `src/styles/09-showcase.css`: the layout and every transition

On very low screens and with reduced motion the stage is not pinned, and its buttons change the step.

## Motion

All motion follows the visitor's reduced-motion setting, and the footer has a switch to turn it off.

## Build

`npm run build` makes finished HTML for each page, such as `dist/security/index.html`, and a `404.html`. Text
and links show before any JavaScript loads, and direct links work on ordinary static hosting. The site expects
to be served from the root of a domain. The one-time code demo needs HTTPS or localhost.
