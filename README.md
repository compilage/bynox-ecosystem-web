# Bynox website

The public website for Bynox Password Manager and the upcoming Bynox Authenticator. Built with React, Vite
and [Motion](https://motion.dev).

```
npm install
npm run dev      # local server
npm run lint
npm run build    # output in dist/
```

## Where things are

- `src/components/`: one file per page section
- `src/styles/tokens.css`: colours, type and spacing for both themes
- `src/lib/links.js`: navigation, store and contact links
- `src/lib/seal.js`: AES-256-GCM helper for the two on-page demos, which only encrypt fixed sample text

Animations show something the app does, such as locking or a failed integrity check. They respect the
visitor's reduced motion setting.
