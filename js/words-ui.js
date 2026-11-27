// words-ui.js – Jedes Wort ist anklickbar (Wörterbuch-Fenster),
// jeder Satz ist analysierbar (Satzbau-Fenster).
import { h, bi, say, openSheet, closeSheet, toast } from './ui.js';
import { tokenize } from './text.js';
import { ctx } from './ctx.js';
import { ROLES, autoAnalyze, fromParts } from './analysis.js';
import * as store from './store.js';
import { newItem, introduce } from './srs.js';
import { tts } from './speech.js';

const POS = {
  n: { de: 'Nomen – ein Ding, eine Person oder ein Ort', tr: 'isim' },
  v: { de: 'Verb – was man tut', tr: 'fiil' },
  adj: { de: 'Wie ist etwas?', tr: 'sıfat' },
  adv: { de: 'Wann? Wo? Wie?', tr: 'zarf' },
  prep: { de: 'Kleines Wort für Ort, Richtung oder Zeit', tr: 'edat' },
  pron: { de: 'Steht für eine Person', tr: 'zamir' },
  art: { de: 'Begleiter vor einem Nomen', tr: 'artikel' },
  konj: { de: 'Verbindet Sätze', tr: 'bağlaç' },
  q: { de: 'Fragewort', tr: 'soru kelimesi' },
  num: { de: 'Zahl', tr: 'sayı' },
  phr: { de: 'Feste Wendung', tr: 'kalıp ifade' },
  part: { de: 'Kleines Wort', tr: 'küçük kelime' },
};
const ART = { m: 'der', f: 'die', n: 'das', pl: 'die' };
const PERS = [['ich', 'ich'], ['du', 'du'], ['er/sie/es', 'er'], ['wir', 'wir'], ['ihr', 'ihr'], ['sie/Sie', 'sie']];

/** Text mit anklickbaren Wörtern. */
export function clickText(text, cls = '') {
  const span = h('span', { class: `ct ${cls}` });
  const toks = tokenize(text);
  let first = true;
  for (const t of toks) {
    if (t.w && /^[0-9]/.test(t.t)) {
      span.append(t.t);
      first = false;
    } else if (t.w) {
      const b = h('button', { class: 'w', type: 'button', 'data-w': t.t, 'data-start': first ? '1' : '' }, t.t);
      b.dataset.h = '1';
      span.append(b);
      first = false;
    } else {
      span.append(t.t);
      if (/[.!?]/.test(t.t)) first = true;
    }
  }
  span.addEventListener('click', (e) => {
    const b = e.target.closest('button.w');
    if (!b) return;
    e.stopPropagation();
    openWord(b.dataset.w, b.dataset.start === '1');
  });
  return span;
}

/** Ein Satz: 🔊 + anklickbare Wörter + Satzbau + Türkisch. */
export function sentence(de, { tr = null, parts = null, note = null, audio = true, analyze = true, cls = '' } = {}) {
  const trEl = tr ? h('div', { class: 'sent-tr', lang: 'tr', hidden: true }, tr) : null;
  const tools = h('div', { class: 'sent-tools' },
    audio ? say(de) : null,
    analyze ? h('button', { class: 'tool', type: 'button', title: 'Satz erklären', 'aria-label': `Satz erklären: ${de}`, onclick: () => openSentence(de, { tr, parts, note }) }, '🧩') : null,
    tr ? h('button', { class: 'tool', type: 'button', title: 'Türkisch', 'aria-label': 'Türkische Übersetzung zeigen', onclick: (e) => { trEl.hidden = !trEl.hidden; e.currentTarget.classList.toggle('on', !trEl.hidden); } }, 'TR') : null);
  return h('div', { class: `sent ${cls}` }, h('div', { class: 'sent-line' }, h('div', { class: 'sent-text' }, clickText(de)), tools), trEl);
}

/** Wörterbuch-Fenster für ein Wort. */
export function openWord(token, sentenceStart = false) {
  const e = ctx.dict.lookup(token, sentenceStart);
  const p = store.get();
  const key = token.toLowerCase();
  p.looked[key] = (p.looked[key] || 0) + 1;
  store.save();
  if (!e) {
    openSheet(h('div', { class: 'word' },
      h('div', { class: 'word-head' }, h('div', { class: 'word-main' }, token), say(token)),
      bi('Dieses Wort ist noch nicht im Wörterbuch.', 'Bu kelime henüz sözlükte yok.'),
      bi('Tipp: Hör es dir an. Frag jemanden oder schau später nach.', 'İpucu: Dinle. Birine sor veya sonra bak.', 'muted')), { title: 'Wort · Kelime' });
    return;
  }
  const art = e.pos === 'n' ? ART[e.g] : null;
  const head = e.pos === 'n' ? `${art} ${e.de}` : e.de;
  const rows = [];
  rows.push(h('div', { class: 'word-tr', lang: 'tr' }, '🇹🇷 ', e.tr));
  if (e.expl) rows.push(h('div', { class: 'word-expl' }, clickText(e.expl)));
  if (e.ex) rows.push(h('div', { class: 'word-sec' }, h('div', { class: 'lab' }, 'Beispiel · Örnek'), sentence(e.ex, { tr: e.exTr, analyze: false })));
  const pos = POS[e.pos];
  if (pos) rows.push(h('div', { class: 'word-sec' }, h('div', { class: 'lab' }, 'Wortart · Kelime türü'), h('div', {}, pos.de, h('span', { class: 'tr' }, ` · ${pos.tr}`))));
  if (e.pos === 'n') {
    const g = { m: 'der', f: 'die', n: 'das', pl: 'die (Mehrzahl)' }[e.g];
    rows.push(h('div', { class: 'word-sec' }, h('div', { class: 'lab' }, 'Begleiter · Artikel'), h('div', {}, h('b', { class: `art-${e.g}` }, g), ' ', e.de),
      h('div', { class: 'tr', lang: 'tr' }, 'Türkçede artikel yok. Kelimeyi hep artikeliyle öğren.')));
    if (e.pl && e.g !== 'pl') rows.push(h('div', { class: 'word-sec' }, h('div', { class: 'lab' }, 'Mehrzahl · Çoğul'), h('div', {}, `die ${e.pl}`, ' ', say(`die ${e.pl}`))));
  }
  if (e.vf) {
    const t = h('table', { class: 'vf' }, h('tbody', {}, PERS.map(([lab, k]) => h('tr', {}, h('td', {}, lab), h('td', {}, h('b', {}, e.vf[k] || '–'))))));
    rows.push(h('div', { class: 'word-sec' }, h('div', { class: 'lab' }, 'Verbformen · Fiil çekimi'), t));
    if (e.vf.p2) {
      const aux = (e.vf.aux || 'haben') === 'sein' ? 'bin' : 'habe';
      const past = `ich ${aux} ${e.vf.p2}`;
      rows.push(h('div', { class: 'word-sec' }, h('div', { class: 'lab' }, 'Über gestern sprechen · Geçmiş'), h('div', {}, h('b', {}, past), ' ', say(past))));
    }
    if (e.vf.sep) rows.push(bi(`Dieses Verb hat zwei Teile: „${e.vf.ich}“ – der Teil „${e.vf.sep}“ geht ans Satzende.`, `Bu fiil ikiye ayrılır: „${e.vf.sep}“ cümlenin sonuna gider.`, 'note'));
    if (e.vf.modal) rows.push(bi('Nach diesem Wort steht das zweite Verb am Ende: „Ich möchte heute einkaufen.“', 'Bu kelimeden sonra ikinci fiil en sona gelir.', 'note'));
  }
  if (e.coll && e.coll.length) rows.push(h('div', { class: 'word-sec' }, h('div', { class: 'lab' }, 'Oft zusammen · Sık kullanılanlar'), h('ul', { class: 'coll' }, e.coll.map((c) => h('li', {}, c, ' ', say(c))))));
  const inSrs = !!p.srs[`w:${e.id}`];
  rows.push(h('button', { class: 'btn small', type: 'button', disabled: inSrs || null, onclick: (ev) => {
    const id = `w:${e.id}`;
    if (!p.srs[id]) {
      p.srs[id] = introduce(newItem(id, 'word', e.id));
      store.save();
      toast('Gemerkt – kommt beim Wiederholen. / Kaydedildi.');
    }
    ev.currentTarget.disabled = true;
  } }, inSrs ? '✔ Schon in deiner Wiederholung · Tekrar listende' : '⭐ Merken zum Wiederholen · Tekrar için kaydet'));
  openSheet(h('div', { class: 'word' },
    h('div', { class: 'word-head' }, e.emoji ? h('span', { class: 'word-emoji', 'aria-hidden': 'true' }, e.emoji) : null,
      h('div', { class: 'word-main' }, art ? h('span', { class: `art-${e.g}` }, art + ' ') : null, e.pos === 'n' ? e.de : head), say(head), tts.supported ? say(head, { slow: true, label: 'Langsam' }) : null),
    rows), { title: 'Wort · Kelime' });
}

/** Satzbau-Fenster. */
export function openSentence(de, { tr = null, parts = null, note = null } = {}) {
  const auto = !parts;
  const segs = parts ? fromParts(parts) : autoAnalyze(de);
  const boxes = h('div', { class: 'segs' }, segs.map((s, i) => h('div', { class: `seg role-${s.r}` },
    h('div', { class: 'seg-n' }, String(i + 1)), h('div', { class: 'seg-t' }, s.t), h('div', { class: 'seg-q' }, ROLES[s.r]?.q || ''), h('div', { class: 'seg-qtr', lang: 'tr' }, ROLES[s.r]?.qtr || ''))));
  const expl = h('ul', { class: 'seg-expl' }, segs.map((s) => h('li', {},
    h('b', {}, s.t), ' = ', s.note || ROLES[s.r]?.de || '', h('div', { class: 'tr', lang: 'tr' }, ROLES[s.r]?.tr || ''))));
  const vi = segs.findIndex((s) => s.r === 'verb');
  const v2 = segs.some((s) => s.r === 'verb2');
  const notes = [];
  if (vi === 1 && segs[0].r !== 'frage') notes.push(bi('Das Verb steht an Platz 2. ✔', 'Fiil 2. yerde. ✔', 'note'));
  if (vi === 0) notes.push(bi('Das Verb steht ganz vorne: Das ist eine Ja/Nein-Frage oder eine Bitte.', 'Fiil en başta: Bu bir evet/hayır sorusu veya rica.', 'note'));
  if (v2) notes.push(bi('Das Verb hat zwei Teile: Teil 1 vorne (Platz 2), Teil 2 ganz am Ende – wie eine Klammer.', 'Fiil iki parçalı: 1. parça önde (2. yer), 2. parça en sonda – parantez gibi.', 'note'));
  if (note) notes.push(bi(note.de || note, note.tr || null, 'note'));
  openSheet(h('div', { class: 'sentence-an' },
    h('div', { class: 'sa-full' }, clickText(de), ' ', say(de)),
    tr ? h('div', { class: 'tr big', lang: 'tr' }, '🇹🇷 ', tr) : null,
    h('div', { class: 'lab' }, 'Die Teile · Parçalar'),
    boxes, expl, notes,
    h('div', { class: 'lab' }, 'Zusammen · Hepsi birlikte'),
    h('div', { class: 'sa-full' }, de, ' ', say(de)),
    auto ? bi('Automatisch erkannt – kann Fehler enthalten.', 'Otomatik analiz – hata içerebilir.', 'muted small') : null), { title: 'Satz erklären · Cümle' });
}

export { closeSheet };
