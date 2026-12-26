import { Component, StrictMode, type PropsWithChildren } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/vollkorn/index.css';
import '@fontsource-variable/onest/index.css';
import App from './App.tsx';
import './style.css';

const root = document.getElementById('root')!;
/** Yayinda sayfa dolu gelir (vite.config.ts, prerender), `npm run dev` icinde kok bostur. */
const readyPage = root.innerHTML;

/**
 * Hazir HTML kod olmadan da ise yarar: menu, arama ve yol tarifi duz HTML. Eski bir tarayicida kod hata verirse
 * React sayfayi bosaltirdi, onun yerine bu HTML geri konur.
 */
class KeepPage extends Component<PropsWithChildren> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <div dangerouslySetInnerHTML={{ __html: readyPage }} /> : this.props.children;
  }
}

const app = (
  <StrictMode>
    <KeepPage>
      <App />
    </KeepPage>
  </StrictMode>
);

if (readyPage) hydrateRoot(root, app);
else createRoot(root).render(app);
