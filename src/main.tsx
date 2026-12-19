import '@fontsource/young-serif/latin-400.css';
import '@fontsource-variable/figtree/wght.css';
import 'lenis/dist/lenis.css';
import './index.css';
import { StrictMode, startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

const raiz = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Em produção o HTML já vem pronto (scripts/prerender.mjs) e o React só o liga.
// Dentro de startTransition ele faz isso em fatias curtas, sem travar a tela.
if (raiz.firstElementChild) startTransition(() => void hydrateRoot(raiz, app));
else createRoot(raiz).render(app);
