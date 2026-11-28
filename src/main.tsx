import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // Neue Versionen werden im Hintergrund geladen; der Lernstand ist jederzeit gespeichert.
  registerSW({ immediate: true });
}

// Alte Zwischenspeicher der Vorgängerversion (1.x) entfernen.
if ('caches' in window) {
  caches
    .keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('deutsch-lernen-')).map((k) => caches.delete(k))))
    .catch(() => undefined);
}

// Den Browser bitten, die Daten dauerhaft zu behalten (wird nicht überall unterstützt).
navigator.storage?.persist?.().catch(() => undefined);
