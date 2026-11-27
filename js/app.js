// app.js – Start der App: Inhalte laden, Navigation (Hash-Router), Offline-Modus.
import { ctx } from './ctx.js';
import { Dictionary } from './text.js';
import { initGrammar } from './errors.js';
import * as store from './store.js';
import { tts, stt } from './speech.js';
import { h, bi, btn, closeSheet } from './ui.js';
import { homeView, learnView, unitView, reviewView, knowledgeTestView } from './views-main.js';
import { speakView, repeatView, alltagView, readListView, readView, writeListView, writeView, progressView, profileView, settingsView, privacyView, onboardingView } from './views-more.js';
import { placementView } from './placement.js';
import { dialogueView } from './dialogue.js';

const CONTENT = ['dictionary', 'units', 'placement', 'dialogues', 'texts', 'writing'];

async function loadContent() {
  const data = await Promise.all(CONTENT.map((n) => fetch(`content/${n}.json`).then((r) => {
    if (!r.ok) throw new Error(`content/${n}.json: ${r.status}`);
    return r.json();
  })));
  const [dictionary, units, placement, dialogues, texts, writing] = data;
  ctx.dict = new Dictionary(dictionary);
  ctx.content = { units, placement, dialogues, texts, writing };
  ctx.unitsById = new Map(units.units.map((u) => [u.id, u]));
  initGrammar(ctx.dict);
}

const ROUTES = [
  [/^\/?$/, () => (store.get().settings.onboarded ? homeView : onboardingView)],
  [/^\/home$/, () => homeView],
  [/^\/start$/, () => onboardingView],
  [/^\/einstufung$/, () => placementView],
  [/^\/profil$/, () => profileView],
  [/^\/lernen$/, () => learnView],
  [/^\/einheit\/([\w-]+)$/, () => unitView],
  [/^\/wiederholen$/, () => reviewView],
  [/^\/wissenstest$/, () => knowledgeTestView],
  [/^\/sprechen$/, () => speakView],
  [/^\/nachsprechen$/, () => repeatView],
  [/^\/alltag$/, () => alltagView],
  [/^\/gespraech\/([\w-]+)$/, () => dialogueView],
  [/^\/lesen$/, () => readListView],
  [/^\/lesen\/([\w-]+)$/, () => readView],
  [/^\/schreiben$/, () => writeListView],
  [/^\/schreiben\/([\w-]+)$/, () => writeView],
  [/^\/fortschritt$/, () => progressView],
  [/^\/einstellungen$/, () => settingsView],
  [/^\/datenschutz$/, () => privacyView],
];

function route() {
  closeSheet();
  tts.stop();
  stt.stop();
  const root = document.getElementById('app');
  root.replaceChildren();
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, query] = raw.split('?');
  const params = new URLSearchParams(query || '');
  if (!store.get().settings.onboarded && path !== '/start' && path !== '/einstufung' && path !== '/datenschutz') {
    return onboardingView(root);
  }
  for (const [re, get] of ROUTES) {
    const m = path.match(re);
    if (!m) continue;
    const view = get();
    try {
      if (m[1]) view(root, m[1], params);
      else view(root, params);
    } catch (e) {
      console.error(e);
      showError(root, e);
    }
    window.scrollTo(0, 0);
    document.title = `Deutsch lernen`;
    return;
  }
  homeView(root);
}

function showError(root, e) {
  root.replaceChildren(h('main', { class: 'page' }, h('div', { class: 'card' },
    h('div', { class: 'hero-ic' }, '😕'),
    bi('Hier ist leider ein Fehler passiert.', 'Maalesef bir hata oluştu.', 'big'),
    bi('Dein Lernstand ist sicher gespeichert.', 'Öğrenme durumun güvenle kayıtlı.'),
    h('div', { class: 'muted small' }, String(e && e.message ? e.message : e)),
    btn('🏠', 'Zur Startseite', 'Ana sayfa', () => { location.hash = '#/home'; route(); }, 'primary'))));
}

function registerSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      if (!nw) return;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdate(nw);
      });
    });
  }).catch(() => { /* ohne Offline-Modus weiter */ });
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded || !window.__updateRequested) return;
    reloaded = true;
    location.reload();
  });
}

function showUpdate(worker) {
  if (document.querySelector('.update')) return;
  const b = h('div', { class: 'update', role: 'status' },
    bi('Eine neue Version ist da.', 'Yeni bir sürüm var.', 'small'),
    h('button', { class: 'btn small primary', type: 'button', onclick: () => { window.__updateRequested = true; worker.postMessage('skipWaiting'); } }, 'Neu laden · Yenile'));
  document.body.append(b);
}

async function boot() {
  const root = document.getElementById('app');
  ctx.test = new URLSearchParams(location.search).has('test');
  try {
    await store.load();
    await loadContent();
  } catch (e) {
    console.error(e);
    root.replaceChildren(h('main', { class: 'page' }, h('div', { class: 'card' },
      h('div', { class: 'hero-ic' }, '📶'),
      bi('Die App konnte nicht geladen werden.', 'Uygulama yüklenemedi.', 'big'),
      bi('Bitte prüfe das Internet und versuche es noch einmal. Nach dem ersten Laden funktioniert die App auch offline.', 'Lütfen interneti kontrol et ve tekrar dene. İlk yüklemeden sonra uygulama internetsiz de çalışır.'),
      btn('🔁', 'Nochmal versuchen', 'Tekrar dene', () => location.reload(), 'primary'))));
    return;
  }
  const s = store.get().settings;
  document.documentElement.style.setProperty('--fs', String(s.fontScale || 1));
  tts.init();
  tts.setRate(s.rate || 0.85);
  window.addEventListener('hashchange', route);
  route();
  registerSW();
  if (ctx.test) { window.__store = store; window.__ctx = ctx; }
  window.__appReady = true;
}

window.addEventListener('error', (e) => console.error('Fehler:', e.message));
boot();
