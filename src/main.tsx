import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { LEGACY_HOME_LINKS } from './data/siteRoutes';
import './styles/global.css';

const legacyPage = window.location.pathname === '/' && LEGACY_HOME_LINKS[window.location.hash];
if (legacyPage) {
  window.location.replace(legacyPage);
} else {
  const root = createRoot(document.getElementById('root')!);
  // Commit the route before the browser captures its first frame.
  flushSync(() => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
}
