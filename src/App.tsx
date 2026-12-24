import { UrusFuture } from './sections/UrusFuture';
import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { getLenisInstance } from './animations/scroll';
import { Footer } from './components/Footer/Footer';
import { Navigation } from './components/Navigation/Navigation';
import { TanishqPreloader } from './components/Preloader/TanishqPreloader';
import { findSitePage, siteTitle } from './data/siteRoutes';
import { PortfolioPage } from './layouts/PortfolioPages';
import { RootLayout } from './layouts/RootLayout';

declare global {
  interface Window {
    __REPLAY_PRELOADER__?: () => void;
  }
}

function enteredFromAnotherPage() {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  if (entry?.type === 'back_forward') return true;
  if (entry?.type === 'reload' || !document.referrer) return false;

  const referrer = new URL(document.referrer);
  return referrer.origin === window.location.origin && referrer.pathname !== window.location.pathname;
}

export function App() {
  const [page] = useState(() => findSitePage(window.location.pathname));
  const [internalArrival] = useState(() => Boolean(window.location.hash) || enteredFromAnotherPage());
  const [replayKey, setReplayKey] = useState(0);
  const [invertedMode, setInvertedMode] = useState(false);

  const handleReplay = useCallback(() => {
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    setReplayKey((prev) => prev + 1);
  }, []);

  useLayoutEffect(() => {
    document.title = siteTitle(page);
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [page]);

  // Dev replay + Easter egg (Shift+I toggles brutalist inverted polarity)
  useEffect(() => {
    if (import.meta.env.DEV && page.kind === 'home') {
      window.__REPLAY_PRELOADER__ = handleReplay;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (import.meta.env.DEV && page.kind === 'home' && event.shiftKey && event.key.toLowerCase() === 'r') {
        handleReplay();
      }
      if (event.shiftKey && event.key.toLowerCase() === 'i') {
        setInvertedMode((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      if (import.meta.env.DEV) {
        delete window.__REPLAY_PRELOADER__;
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleReplay, page.kind]);

  return (
    <RootLayout>
      <div className={invertedMode ? 'invert transition-[filter] duration-300' : ''}>
        <a href="#main" className="skip-to-content sr-only focus:not-sr-only">Skip to content</a>
        <Navigation page={page} />
        <main id="main" tabIndex={-1} className={page.kind === 'home' ? undefined : page.kind === 'project' ? 'portfolio-main--interior portfolio-main--project' : 'portfolio-main--interior'}>
          <PortfolioPage page={page} replayKey={replayKey} />
          {page.kind === 'project' && page.item.id === 'urus' && <UrusFuture />}
        </main>
        <Footer />
      </div>
      {page.kind === 'home' && (!internalArrival || replayKey > 0) && (
        <TanishqPreloader key={replayKey} replay={replayKey !== 0} />
      )}
    </RootLayout>
  );
}

export default App;
