// ui.js – kleine DOM-Helfer: Elemente, zweisprachige Texte, Vorlese-Knopf,
// Hinweise, Fenster von unten (Sheets) und Bestätigungsfenster.
import { tts } from './speech.js';
import { ctx } from './ctx.js';

// Leere Werte (null/undefined/false) beim Einfügen ignorieren –
// sonst würde der Browser das Wort „null“ als Text anzeigen.
if (typeof Element !== 'undefined' && !Element.prototype.__safeAppend) {
  for (const m of ['append', 'prepend', 'replaceChildren']) {
    const orig = Element.prototype[m];
    Element.prototype[m] = function (...nodes) { return orig.apply(this, nodes.filter((n) => n != null && n !== false)); };
  }
  Element.prototype.__safeAppend = true;
}

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      el.addEventListener(k.slice(2), v);
      if (k === 'onclick') el.dataset.h = '1';
    } else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(3)) {
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

/** Deutsch groß, Türkisch klein darunter. */
export function bi(de, tr, cls = '') {
  return h('div', { class: `bi ${cls}` }, h('div', { class: 'de' }, de), tr ? h('div', { class: 'tr', lang: 'tr' }, tr) : null);
}

/** Knopf mit Symbol, deutschem Text und türkischer Unterzeile. */
export function btn(icon, de, tr, onclick, cls = '') {
  return h('button', { class: `btn ${cls}`, onclick, type: 'button' },
    icon ? h('span', { class: 'ic', 'aria-hidden': 'true' }, icon) : null,
    h('span', { class: 'lbl' }, h('span', { class: 'de' }, de), tr ? h('span', { class: 'tr', lang: 'tr' }, tr) : null));
}

/** 🔊-Knopf. Ohne Sprachausgabe wird nichts angezeigt. */
export function say(text, { slow = false, label = 'Vorlesen', cls = '' } = {}) {
  if (!tts.supported) return null;
  const b = h('button', {
    class: `say ${cls}`, type: 'button', 'aria-label': `${label}: ${text}`, title: label,
    onclick: async (e) => {
      e.stopPropagation();
      b.classList.add('on');
      await tts.speak(text, { slow });
      b.classList.remove('on');
    },
  }, slow ? '🐢' : '🔊');
  return b;
}

export function toast(msg, ms = 2500) {
  const t = h('div', { class: 'toast', role: 'status' }, msg);
  document.body.append(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, ms);
}

let sheetEl = null;
/** Fenster von unten öffnen. */
export function openSheet(content, { title } = {}) {
  closeSheet();
  const close = h('button', { class: 'sheet-close', type: 'button', 'aria-label': 'Schließen / Kapat', onclick: closeSheet }, '✕');
  const body = h('div', { class: 'sheet-body' }, content);
  const panel = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title || 'Info' },
    h('div', { class: 'sheet-head' }, title ? h('div', { class: 'sheet-title' }, title) : h('span'), close), body);
  sheetEl = h('div', { class: 'overlay', onclick: (e) => { if (e.target === sheetEl) closeSheet(); } }, panel);
  document.body.append(sheetEl);
  document.body.classList.add('noscroll');
  requestAnimationFrame(() => sheetEl && sheetEl.classList.add('show'));
  close.focus({ preventScroll: true });
  return body;
}
export function closeSheet() {
  if (!sheetEl) return;
  sheetEl.remove();
  sheetEl = null;
  document.body.classList.remove('noscroll');
}

/** Bestätigung mit großen Knöpfen (statt window.confirm). */
export function confirmBox(de, tr, yesDe = 'Ja', yesTr = 'Evet') {
  return new Promise((resolve) => {
    const body = openSheet(h('div', {},
      bi(de, tr, 'big'),
      h('div', { class: 'row gap' },
        btn('✔', yesDe, yesTr, () => { closeSheet(); resolve(true); }, 'primary'),
        btn('✕', 'Abbrechen', 'Vazgeç', () => { closeSheet(); resolve(false); }))));
    void body;
  });
}

/** Kopfzeile mit Zurück und Start. */
export function header(titleDe, titleTr, back = '#/home') {
  return h('header', { class: 'top' },
    h('button', { class: 'nav', type: 'button', 'aria-label': 'Zurück / Geri', onclick: () => (back === 'history' ? history.back() : ctx.go(back)) }, '←'),
    h('div', { class: 'top-title' }, h('div', { class: 'de' }, titleDe), titleTr ? h('div', { class: 'tr' }, titleTr) : null),
    h('button', { class: 'nav', type: 'button', 'aria-label': 'Start / Ana sayfa', onclick: () => ctx.go('#/home') }, '🏠'));
}

/** Aufklappbarer Türkisch-Bereich. */
export function trBox(tr, labelDe = 'Auf Türkisch erklären', labelTr = 'Türkçe açıkla', extra = null) {
  if (!tr && !extra) return null;
  const box = h('div', { class: 'trbox', lang: 'tr', hidden: true }, tr ? h('p', {}, tr) : null, extra);
  const b = h('button', { class: 'trbtn', type: 'button', 'aria-expanded': 'false', onclick: () => {
    box.hidden = !box.hidden;
    b.setAttribute('aria-expanded', String(!box.hidden));
    b.classList.toggle('on', !box.hidden);
  } }, '🇹🇷 ', h('span', {}, labelDe), h('small', {}, ` · ${labelTr}`));
  return h('div', { class: 'trwrap' }, b, box);
}

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fmtDate(ts) {
  const d = new Date(ts);
  return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
}

/** Fortschrittsbalken mit Text (nicht nur Farbe). */
export function bar(value, max, label) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return h('div', { class: 'bar', role: 'img', 'aria-label': `${label || ''} ${value} von ${max}` },
    h('div', { class: 'bar-fill', style: `width:${Math.min(100, pct)}%` }));
}
