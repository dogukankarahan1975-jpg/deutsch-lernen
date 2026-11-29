import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './index.css';
import App from './App';
import { loadContent } from './content';

const root = createRoot(document.getElementById('root')!);

// Bis die Stufen-Pakete geladen sind, bleibt die Anzeige „Yükleniyor…“ aus index.html stehen.
loadContent().then(
  () => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  },
  (err: unknown) => {
    console.error('Inhalte konnten nicht geladen werden', err);
    root.render(<LoadError />);
  },
);

/** Wird nur gezeigt, wenn die Inhalte nicht geladen werden konnten (z. B. erster Start ohne Internet). */
function LoadError() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-bg px-6 text-center">
      <p className="text-2xl font-bold text-petrol">Almanca Öğreniyorum</p>
      <p className="text-lg text-ink">Dersler yüklenemedi.</p>
      <p className="text-base text-muted">İnternet bağlantını kontrol et ve tekrar dene. Öğrendiklerin kaybolmaz.</p>
      <button
        type="button"
        className="min-h-14 rounded-2xl bg-petrol px-8 text-lg font-semibold text-white"
        onClick={() => window.location.reload()}
      >
        Tekrar dene
      </button>
    </div>
  );
}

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
