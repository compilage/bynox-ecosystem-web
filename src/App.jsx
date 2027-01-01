import { Fragment, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Header } from './components/Header.jsx';
import { IconSprite } from './components/Icon.jsx';
import { useCanMove } from './motion/env.js';
import { useSpotlight } from './motion/useSpotlight.js';
import { routeFor } from './routes.js';
import { Atmosphere } from './sections/Atmosphere.jsx';
import { Footer } from './sections/Footer.jsx';

/** `pages` maps each path to its component: lazy in the browser, ready-made when prerendering. */
export default function App({ pages }) {
  const { pathname } = useLocation();
  useSpotlight();
  useEffect(() => {
    document.title = routeFor(pathname).title;
  }, [pathname]);

  return (
    <>
      <IconSprite />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Atmosphere />
      <Header />
      {/* A changed motion setting restarts the page's motion with the new rules. */}
      <Fragment key={useCanMove()}>
        <Suspense fallback={<main id="main" className="page-loading" />}>
          <Routes>
            {Object.entries(pages).map(([path, Page]) => (
              <Route key={path} path={path} element={<Page />} />
            ))}
          </Routes>
        </Suspense>
      </Fragment>
      <Footer />
    </>
  );
}
