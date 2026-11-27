// store.js – Lernprofil lokal speichern (IndexedDB, Ersatz: localStorage),
// Export und Import. Es werden keine Daten an Server geschickt.

const DB_NAME = 'deutsch-lernen';
const STORE = 'kv';
const KEY = 'profile';
const LS_KEY = 'deutsch-lernen-profile';
export const SCHEMA_VERSION = 1;

let db = null;
let state = null;
let saveTimer = null;
let backend = 'memory';

export function defaultProfile() {
  return {
    schema: SCHEMA_VERSION,
    createdAt: Date.now(),
    settings: { rate: 0.85, fontScale: 1, onboarded: false, micConsent: null, trAlways: false },
    placement: null, // Ergebnis der Einstufung
    placementRun: null, // laufende Einstufung (zum Fortsetzen)
    units: {}, // Status pro Lerneinheit
    srs: {}, // Wiederholungsplan
    errors: {}, // Fehlerdatenbank
    attempts: [], // letzte Antworten (für Fortschritt)
    looked: {}, // nachgeschlagene Wörter
    readDone: {}, // gelesene Texte
    writeDone: {}, // Schreibaufgaben
    dialogs: {}, // Gespräche
    transfer: {}, // Transferaufgaben
    lastActive: Date.now(),
  };
}

function openDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in self)) return reject(new Error('no idb'));
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('blocked'));
  });
}

function idbGet() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly');
    const r = tx.objectStore(STORE).get(KEY);
    r.onsuccess = () => resolve(r.result || null);
    r.onerror = () => reject(r.error);
  });
}

function idbPut(value) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(value, KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function lsGet() {
  try {
    const s = localStorage.getItem(LS_KEY);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}
function lsPut(v) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

/** Fehlende Felder ergänzen (wenn neue Version mehr speichert). */
export function migrate(p) {
  const d = defaultProfile();
  const out = { ...d, ...p };
  out.settings = { ...d.settings, ...(p.settings || {}) };
  for (const k of ['units', 'srs', 'errors', 'looked', 'readDone', 'writeDone', 'dialogs', 'transfer']) {
    if (!out[k] || typeof out[k] !== 'object' || Array.isArray(out[k])) out[k] = {};
  }
  if (!Array.isArray(out.attempts)) out.attempts = [];
  out.schema = SCHEMA_VERSION;
  return out;
}

export async function load() {
  let p = null;
  try {
    db = await openDB();
    p = await idbGet();
    backend = 'indexeddb';
  } catch {
    db = null;
  }
  const ls = lsGet();
  if (!db) backend = ls !== null || storageWorks() ? 'localstorage' : 'memory';
  // neuere Kopie verwenden (Sicherung in localStorage)
  if (ls && (!p || (ls.lastActive || 0) > (p.lastActive || 0))) p = ls;
  state = migrate(p || defaultProfile());
  return state;
}

function storageWorks() {
  try {
    localStorage.setItem('__t', '1');
    localStorage.removeItem('__t');
    return true;
  } catch {
    return false;
  }
}

export function get() {
  return state;
}

export function getBackend() {
  return backend;
}

/** Speichern (gebündelt, damit nicht bei jedem Klick geschrieben wird). */
export function save(immediate = false) {
  if (!state) return Promise.resolve();
  state.lastActive = Date.now();
  clearTimeout(saveTimer);
  const doSave = async () => {
    const copy = JSON.parse(JSON.stringify(state));
    if (db) {
      try {
        await idbPut(copy);
      } catch {
        /* weiter mit localStorage */
      }
    }
    lsPut(copy);
  };
  if (immediate) return doSave();
  return new Promise((resolve) => {
    saveTimer = setTimeout(() => doSave().then(resolve), 300);
  });
}

/** Antwort festhalten (für Fortschritt und Transparenz). */
export function recordAttempt(a) {
  state.attempts.push({ d: Date.now(), ...a });
  if (state.attempts.length > 3000) state.attempts = state.attempts.slice(-3000);
  save();
}

export function exportJSON() {
  return JSON.stringify({ app: 'deutsch-lernen', exportedAt: new Date().toISOString(), profile: state }, null, 1);
}

/** Import prüfen und übernehmen. Wirft Fehler mit verständlicher Meldung. */
export async function importJSON(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Die Datei ist keine gültige Sicherung. / Dosya geçerli bir yedek değil.');
  }
  const p = data && data.app === 'deutsch-lernen' ? data.profile : null;
  if (!p || typeof p !== 'object' || !p.settings) throw new Error('Das ist keine Sicherung dieser App. / Bu, bu uygulamanın yedeği değil.');
  state = migrate(p);
  await save(true);
  return state;
}

export async function reset() {
  state = defaultProfile();
  await save(true);
  return state;
}

/** Browser bitten, die Daten nicht automatisch zu löschen. */
export async function requestPersist() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      const already = await navigator.storage.persisted();
      if (already) return true;
      return await navigator.storage.persist();
    }
  } catch {
    /* nicht unterstützt */
  }
  return false;
}
