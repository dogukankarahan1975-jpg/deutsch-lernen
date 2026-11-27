// views-main.js – Startseite, Lernen (Einheiten mit 10 Schritten),
// Wiederholen (Wiederholungsplan) und Wissenstest.
import { h, bi, btn, header, say, openSheet, closeSheet, shuffle, trBox, bar } from './ui.js';
import { sentence, clickText, openWord } from './words-ui.js';
import { ctx } from './ctx.js';
import * as store from './store.js';
import { renderExercise, errorCard } from './exercises.js';
import { nextStep, unitState, prereqsMet, UNIT_STATUS } from './curriculum.js';
import { newItem, introduce, review, dueItems, reason, nextText, status as srsStatus, startOfDay, DAY } from './srs.js';
import { RULES, CATEGORIES, STATUS, isRecurring } from './errors.js';

const ART = { m: 'der', f: 'die', n: 'das', pl: 'die' };

// ---------- Startseite ----------
export function homeView(root) {
  const p = store.get();
  const step = nextStep(p, ctx.content);
  const due = dueItems(p.srs, Date.now(), 999).length;
  const resume = !!p.placementRun;
  const go = () => {
    if (resume || step.type === 'placement') return ctx.go('#/einstufung');
    if (step.type === 'review') return ctx.go('#/wiederholen');
    if (step.type === 'unit') return ctx.go(`#/einheit/${step.id}${step.alt ? '?alt=1' : ''}`);
    if (step.type === 'test') return ctx.go(`#/einheit/${step.id}?modus=test`);
    if (step.type === 'transfer') return ctx.go(`#/einheit/${step.id}?modus=transfer`);
    return ctx.go('#/alltag');
  };
  const card = h('section', { class: 'card next', 'aria-label': 'Heute für dich' },
    h('div', { class: 'next-lab' }, 'Heute für dich · Bugün senin için'),
    h('div', { class: 'next-title' }, h('span', { class: 'next-ic' }, resume ? '🧭' : step.icon || (step.type === 'review' ? '🔁' : step.type === 'placement' ? '🧭' : '🗣️')),
      bi(resume ? 'Einstufung fortsetzen' : step.de, resume ? 'Seviye belirlemeye devam et' : step.tr, 'big')),
    h('div', { class: 'next-why' }, h('b', {}, 'Warum? · Neden? '), bi(resume ? 'Du hast schon angefangen. Mach da weiter, wo du aufgehört hast.' : step.whyDe, resume ? 'Zaten başladın. Kaldığın yerden devam et.' : step.whyTr)),
    btn('▶️', 'Starten', 'Başla', go, 'primary big'));
  const tile = (icon, de, tr, hash, badge, cls = '') => h('button', { class: `tile ${cls}`, type: 'button', onclick: () => ctx.go(hash) },
    h('span', { class: 'tile-ic', 'aria-hidden': 'true' }, icon), h('span', { class: 'de' }, de), h('span', { class: 'tr' }, tr), badge ? h('span', { class: 'tile-badge' }, badge) : null);
  root.append(
    h('header', { class: 'top home-top' },
      h('div', { class: 'brand' }, h('span', { 'aria-hidden': 'true' }, '🇩🇪'), ' Deutsch lernen'),
      h('button', { class: 'nav', type: 'button', 'aria-label': 'Einstellungen / Ayarlar', onclick: () => ctx.go('#/einstellungen') }, '⚙️')),
    h('main', { class: 'page' },
      card,
      h('div', { class: 'tiles' },
        tile('🗣️', 'Sprechen', 'Konuşma', '#/sprechen', null, 'accent'),
        tile('📖', 'Lesen', 'Okuma', '#/lesen'),
        tile('✍️', 'Schreiben', 'Yazma', '#/schreiben'),
        tile('🎓', 'Lernen', 'Öğren', '#/lernen'),
        tile('🔁', 'Wiederholen', 'Tekrar', '#/wiederholen', due ? String(due) : null),
        tile('📈', 'Mein Fortschritt', 'İlerlemem', '#/fortschritt'),
        tile('🏠', 'Mein Alltag', 'Günlük hayatım', '#/alltag', null, 'wide'))));
}

// ---------- Lernen: Liste ----------
export function learnView(root) {
  const p = store.get();
  const { units, order, areas } = ctx.content.units;
  const byId = ctx.unitsById;
  const groups = {};
  for (const id of order) {
    const u = byId.get(id);
    (groups[u.area] = groups[u.area] || []).push(u);
  }
  const done = units.filter((u) => unitState(p, u.id).status === 'beherrscht').length;
  root.append(header('Lernen', 'Öğren'), h('main', { class: 'page' },
    h('div', { class: 'card' }, bi(`${done} von ${units.length} Einheiten geschafft`, `${units.length} üniteden ${done} tanesi tamam`), bar(done, units.length, 'Einheiten'),
      bi('Die Reihenfolge ist für dich geplant. Du kannst aber jede Einheit öffnen.', 'Sıra senin için planlandı. Ama her üniteyi açabilirsin.', 'muted small')),
    btn('🎯', 'Wissenstest', 'Bilgi testi', () => ctx.go('#/wissenstest')),
    Object.keys(groups).sort().map((a) => h('section', {},
      h('h2', { class: 'sec' }, areas[a].de, h('span', { class: 'tr' }, ` · ${areas[a].tr}`)),
      groups[a].map((u) => {
        const st = unitState(p, u.id);
        const s = UNIT_STATUS[st.status] || UNIT_STATUS.neu;
        const locked = !prereqsMet(p, u) && st.status === 'neu';
        return h('button', { class: 'item', type: 'button', onclick: () => {
          if (locked) {
            const missing = u.prereq.filter((x) => unitState(p, x).status !== 'beherrscht' && unitState(p, x).status !== 'test').map((x) => byId.get(x));
            openSheet(h('div', {}, bi('Tipp: Lerne zuerst diese Einheit:', 'İpucu: Önce bu üniteyi öğren:'),
              missing.map((m) => btn(m.icon, m.title, m.titleTr, () => { closeSheet(); ctx.go(`#/einheit/${m.id}`); }, 'primary')),
              btn('▶️', 'Trotzdem öffnen', 'Yine de aç', () => { closeSheet(); ctx.go(`#/einheit/${u.id}`); })), { title: u.title });
            return;
          }
          ctx.go(`#/einheit/${u.id}${st.status === 'test' ? '?modus=test' : ''}`);
        } },
          h('span', { class: 'item-ic' }, u.icon),
          h('span', { class: 'item-main' }, h('span', { class: 'de' }, u.title), h('span', { class: 'tr' }, u.titleTr),
            h('span', { class: 'muted small' }, locked ? '🔒 ' : `${s.icon} `, s.de, ' · ', s.tr)),
          h('span', { class: 'item-go' }, '›'));
      })))));
}

// ---------- Einheit ----------
const STEPS = [
  ['Lernziel', 'Hedef'], ['Vorwissen', 'Ön bilgi'], ['Neue Wörter', 'Yeni kelimeler'], ['Erklärung', 'Açıklama'], ['Beispiele', 'Örnekler'],
  ['Übungen', 'Alıştırmalar'], ['Selbst anwenden', 'Kendin kullan'], ['Fehleranalyse', 'Hata analizi'], ['Wiederholung planen', 'Tekrar planı'], ['Abschlusskontrolle', 'Son kontrol'],
];

export function unitView(root, id, params) {
  const u = ctx.unitsById.get(id);
  if (!u) { root.append(header('Lernen', 'Öğren', '#/lernen'), h('main', { class: 'page' }, bi('Diese Einheit gibt es nicht.', 'Bu ünite yok.'))); return; }
  const p = store.get();
  const st = p.units[id] = p.units[id] || { status: 'neu' };
  const mode = params.get('modus') || 'normal';
  const alt = params.get('alt') === '1' || st.status === 'wiederholen';
  if (mode === 'normal' && st.status === 'neu') st.status = 'begonnen';
  st.lastDate = Date.now();
  st.attempts = (st.attempts || 0) + (mode === 'normal' ? 1 : 0);
  store.save();
  const run = { step: mode === 'normal' ? 0 : 9, sub: 0, exIdx: 0, results: [], rules: new Set(), applyRes: null, finalRes: [], useAlt: alt };
  const head = h('div');
  const main = h('main', { class: 'page' });
  root.append(head, main);

  function render() {
    head.replaceChildren(header(u.title, u.titleTr, '#/lernen'));
    main.replaceChildren();
    if (mode === 'normal') {
      main.append(h('div', { class: 'prog' }, bar(run.step + 1, 10, 'Schritt'), h('div', { class: 'prog-lbl' }, `Schritt ${run.step + 1} von 10: ${STEPS[run.step][0]}`, h('span', { class: 'tr' }, ` · ${STEPS[run.step][1]}`))));
    }
    [stGoal, stPrior, stWords, stExplain, stExamples, stExercises, stApply, stErrors, stReview, stFinal][run.step]();
    window.scrollTo(0, 0);
  }
  const nextBtn = (fn = () => { run.step++; run.sub = 0; run.exIdx = 0; render(); }) => btn('➜', 'Weiter', 'Devam', fn, 'primary next');

  function stGoal() {
    const term = u.term ? h('div', { class: 'term', hidden: true }, bi(`Fachwort: „${u.term.de}“ – musst du nicht lernen.`, `Terim: „${u.term.tr}“ – öğrenmen gerekmiyor.`, 'muted')) : null;
    main.append(h('div', { class: 'card' }, h('div', { class: 'hero-ic' }, u.icon),
      h('div', { class: 'lab' }, '🎯 Was lerne ich? · Ne öğreniyorum?'), bi(u.goal, u.goalTr, 'big'),
      h('div', { class: 'lab' }, '❓ Warum? · Neden?'), bi(u.why, u.whyTr),
      run.useAlt ? bi('Heute erklären wir es anders als beim letzten Mal.', 'Bugün geçen seferden farklı açıklıyoruz.', 'note') : null,
      term ? h('button', { class: 'linkbtn', type: 'button', onclick: (e) => { term.hidden = false; e.currentTarget.remove(); } }, '🏷️ Fachwort zeigen · Terimi göster') : null, term,
      bi('Dauer: etwa 10–15 Minuten. Du kannst jederzeit aufhören.', 'Süre: yaklaşık 10–15 dakika. İstediğin zaman bırakabilirsin.', 'muted small')),
      nextBtn());
  }

  function stPrior() {
    const pre = (u.prereq || []).map((x) => ctx.unitsById.get(x)).filter(Boolean);
    const card = h('div', { class: 'card' }, h('div', { class: 'lab' }, '🧱 Das kennst du schon · Bunu zaten biliyorsun'));
    if (!pre.length) {
      card.append(bi('Für diese Einheit brauchst du kein Vorwissen. Wir fangen hier an.', 'Bu ünite için ön bilgiye ihtiyacın yok. Buradan başlıyoruz.'));
      main.append(card, nextBtn());
      return;
    }
    card.append(h('ul', {}, pre.map((x) => h('li', {}, (UNIT_STATUS[unitState(p, x.id).status] || UNIT_STATUS.neu).icon, ' ', x.title, h('span', { class: 'tr' }, ` · ${x.titleTr}`)))));
    const pat = pre.map((x) => (x.patterns || [])[0]).filter(Boolean)[0];
    main.append(card);
    if (pat) {
      main.append(bi('Kurz aufwärmen: Weißt du das noch?', 'Kısa ısınma: Bunu hatırlıyor musun?', 'big'));
      main.append(renderExercise(patternEx(pat), { onDone: (r) => { record(r, `warm:${pat.id}`); run.step++; render(); } }));
      main.append(h('button', { class: 'linkbtn', type: 'button', onclick: () => { run.step++; render(); } }, 'Überspringen · Atla'));
    } else main.append(nextBtn());
  }

  function stWords() {
    const list = u.words.map((wid) => ctx.dict.get(wid)).filter(Boolean);
    main.append(h('div', { class: 'card' }, bi('Neue und wichtige Wörter. Tippe auf ein Wort für mehr Infos.', 'Yeni ve önemli kelimeler. Daha fazla bilgi için kelimeye dokun.'),
      h('div', { class: 'wordcards' }, list.map((e) => {
        const label = e.pos === 'n' ? `${ART[e.g]} ${e.de}` : e.de;
        return h('div', { class: 'wordcard' },
          h('button', { class: 'wc-main', type: 'button', onclick: () => openWord(e.de, false) },
            e.emoji ? h('span', { class: 'wc-emoji', 'aria-hidden': 'true' }, e.emoji) : null,
            h('span', { class: 'wc-de' }, e.pos === 'n' ? h('span', { class: `art-${e.g}` }, ART[e.g] + ' ') : null, e.de),
            h('span', { class: 'wc-tr', lang: 'tr' }, e.tr)),
          say(label));
      }))), nextBtn());
  }

  function stExplain() {
    const steps = run.useAlt && u.explainAlt ? u.explainAlt : u.explain;
    const s = steps[run.sub];
    const card = h('div', { class: 'card explain' },
      h('div', { class: 'prog-lbl small' }, `${run.sub + 1} / ${steps.length}`),
      s.pic ? h('div', { class: 'ex-pic', 'aria-hidden': 'true' }, s.pic) : null,
      (s.de || []).map((x) => x.wrong
        ? h('div', { class: 'sent wrong' }, h('span', { class: 'x' }, '❌ '), h('s', {}, x.de), h('span', { class: 'muted small' }, ' – so nicht · böyle değil'))
        : sentence(x.de, { tr: x.tr, parts: x.parts })),
      s.list ? h('ul', { class: 'plist' }, s.list.map((l) => h('li', {}, l))) : null,
      h('div', { class: 'expl-text' }, clickText(s.text)),
      trBox(s.textTr, 'Auf Türkisch erklären', 'Türkçe açıkla', s.compare ? h('div', { class: 'compare' }, h('b', {}, '🇹🇷↔🇩🇪 '), s.compare) : null));
    main.append(card);
    const row = h('div', { class: 'row gap' });
    if (u.explainAlt && u.explainAlt.length) {
      row.append(btn('🔄', run.useAlt ? 'Erste Erklärung' : 'Andere Erklärung', run.useAlt ? 'İlk açıklama' : 'Başka açıklama', () => { run.useAlt = !run.useAlt; run.sub = 0; render(); }));
    }
    main.append(row, nextBtn(() => { if (run.sub < steps.length - 1) { run.sub++; render(); } else { run.step++; run.sub = 0; render(); } }));
  }

  function stExamples() {
    main.append(h('div', { class: 'card' }, bi('Hör dir die Beispiele an. Mit 🧩 siehst du, wie der Satz gebaut ist.', 'Örnekleri dinle. 🧩 ile cümlenin nasıl kurulduğunu görürsün.'),
      u.examples.map((x) => sentence(x.de, { tr: x.tr, parts: x.parts }))), nextBtn());
  }

  function stExercises() {
    const exs = u.exercises;
    if (run.exIdx >= exs.length) { run.step++; render(); return; }
    main.append(h('div', { class: 'prog-lbl small' }, `Übung ${run.exIdx + 1} von ${exs.length} · Alıştırma`));
    main.append(renderExercise(exs[run.exIdx], { unit: id, focus: u.focus, onDone: (r) => {
      run.results.push(r);
      record(r, `u:${id}:ex:${run.exIdx}`);
      run.exIdx++;
      render();
    } }));
  }

  function stApply() {
    main.append(bi('Jetzt du! Benutze, was du gelernt hast.', 'Şimdi sen! Öğrendiklerini kullan.', 'big'));
    main.append(renderExercise(u.apply, { unit: id, focus: u.focus, onDone: (r) => {
      run.applyRes = r;
      (r.errors || []).forEach((x) => run.rules.add(x));
      record(r, `u:${id}:apply`);
      run.step++;
      render();
    } }));
  }

  function stErrors() {
    const rs = run.results;
    const c = { selbst: rs.filter((r) => r.correct && r.help === 0).length, tipp: rs.filter((r) => r.correct && r.help === 1).length, hilfe: rs.filter((r) => !r.correct || r.help >= 2).length };
    const rules = [...run.rules];
    const card = h('div', { class: 'card' },
      bi('So lief es:', 'Nasıl geçti:', 'big'),
      h('ul', { class: 'facts' },
        h('li', {}, `✅ Ganz allein richtig: ${c.selbst} · Tek başına doğru`),
        h('li', {}, `💡 Nach einem Tipp: ${c.tipp} · İpucuyla`),
        h('li', {}, `🤝 Mit Hilfe / noch nicht: ${c.hilfe} · Yardımla / henüz değil`)));
    if (rules.length) {
      card.append(bi('In deiner eigenen Antwort haben wir das gefunden:', 'Kendi cevabında şunları bulduk:'));
      rules.forEach((rule) => {
        const r = p.errors[rule];
        card.append(errorCard({ rule, note: r && r.ex[0] ? r.ex[0].n : null }, 'orange'),
          r ? h('div', { class: 'muted small' }, `Status: ${STATUS[r.status].de} · ${STATUS[r.status].tr} (${r.count}×)`) : null);
      });
    } else if (run.applyRes) {
      card.append(bi('In deiner eigenen Antwort haben wir keine bekannten Fehler gefunden. 👍', 'Kendi cevabında bilinen bir hata bulmadık. 👍', 'ok'));
    }
    card.append(bi('Ein einzelner Fehler ist normal. Erst wenn ein Fehler öfter vorkommt, üben wir ihn gezielt.', 'Tek bir hata normaldir. Bir hata sık olursa onu hedefli çalışırız.', 'muted small'));
    main.append(card, nextBtn());
  }

  function stReview() {
    const now = Date.now();
    let nw = 0, np = 0;
    for (const wid of u.words) {
      const k = `w:${wid}`;
      if (!p.srs[k] && ctx.dict.get(wid)) { p.srs[k] = introduce(newItem(k, 'word', wid, {}, now), now); nw++; }
    }
    for (const pat of u.patterns || []) {
      const k = `p:${pat.id}`;
      if (!p.srs[k]) { p.srs[k] = introduce(newItem(k, 'pattern', pat.id, { unit: id }, now), now); np++; }
    }
    syncErrorItems(p);
    store.save();
    main.append(h('div', { class: 'card' }, h('div', { class: 'hero-ic' }, '📅'),
      bi(`Ab morgen wiederholen wir: ${u.words.length} Wörter und ${(u.patterns || []).length} Satzmuster aus dieser Einheit.`, `Yarından itibaren tekrar ediyoruz: bu üniteden ${u.words.length} kelime ve ${(u.patterns || []).length} cümle kalıbı.`),
      nw + np === 0 ? bi('(Sie sind schon in deinem Wiederholungsplan.)', '(Zaten tekrar planında.)', 'muted small') : null,
      trBox('Hafıza, bir şeyi aralıklarla tekrar edince daha iyi tutar. Doğru bildiğin şeyleri daha seyrek, zorlandığın şeyleri daha sık tekrar ediyoruz: önce 1 gün sonra, sonra 3 gün sonra, sonra daha uzun aralıklarla.', 'Warum wiederholen?', 'Neden tekrar?'),
      bi('Das Gedächtnis behält Dinge besser, wenn man sie mit Pausen wiederholt: zuerst nach 1 Tag, dann nach 3 Tagen, dann immer länger.', null, 'muted')),
      nextBtn());
  }

  function stFinal() {
    let items = u.final.map((x, i) => ({ x, i }));
    if (mode === 'transfer') items = items.filter((o) => o.x.transfer);
    if (run.exIdx === 0 && !run.finalIntro) {
      run.finalIntro = true;
      const txt = mode === 'test'
        ? ['Kurztest: Wenn du das ohne Hilfe schaffst, überspringen wir diese Einheit.', 'Kısa test: Bunu yardımsız yaparsan bu üniteyi atlıyoruz.']
        : mode === 'transfer'
          ? ['Neue Situation – ohne Tipps. Kannst du das Gelernte jetzt anders benutzen?', 'Yeni durum – ipucu yok. Öğrendiğini şimdi farklı kullanabiliyor musun?']
          : ['Zum Schluss: ohne Tipps. So sehen wir, was du wirklich allein kannst.', 'Son olarak: ipucu yok. Böylece gerçekten tek başına neler yapabildiğini görüyoruz.'];
      main.append(h('div', { class: 'card' }, h('div', { class: 'hero-ic' }, mode === 'transfer' ? '🔁' : '🏁'), bi(txt[0], txt[1], 'big'), mode !== 'normal' ? bi(u.goal, u.goalTr, 'muted') : null),
        btn('▶️', 'Los', 'Başla', () => render(), 'primary big'));
      return;
    }
    if (run.exIdx >= items.length) return finalResult(items);
    const { x, i } = items[run.exIdx];
    main.append(h('div', { class: 'prog-lbl small' }, `${run.exIdx + 1} / ${items.length}`, x.transfer ? ' · 🔁 neue Situation · yeni durum' : ''));
    main.append(renderExercise(x, { noHints: true, unit: id, focus: u.focus, onDone: (r) => {
      run.finalRes.push({ ...r, transfer: !!x.transfer });
      record(r, `u:${id}:final:${i}`, { final: true, transfer: !!x.transfer });
      run.exIdx++;
      render();
    } }));
  }

  function finalResult(items) {
    const ok = run.finalRes.filter((r) => r.correct && r.help === 0).length;
    const pass = ok / Math.max(1, items.length) >= 0.66;
    const now = Date.now();
    if (mode === 'transfer') {
      st.transferAt = now;
      st.transferOk = pass;
      p.transfer[`u:${id}`] = { d: now, ok: pass };
    } else if (pass) {
      st.status = 'beherrscht';
      st.masteredAt = st.masteredAt || now;
      st.finalScore = ok / items.length;
      if (mode === 'test') { st.viaTest = true; addUnitToSrs(p, u); }
    } else {
      st.status = mode === 'test' ? 'neu' : 'wiederholen';
      st.finalScore = ok / items.length;
    }
    store.save();
    const nxt = nextStep(p, ctx.content);
    main.append(h('div', { class: 'card summary' }, h('div', { class: 'hero-ic' }, pass ? '🎉' : '💪'),
      bi(`${ok} von ${items.length} ganz allein richtig.`, `${items.length} sorudan ${ok} tanesi tamamen tek başına doğru.`, 'big'),
      pass
        ? bi(mode === 'transfer' ? 'Super – du kannst es auch in einer neuen Situation!' : 'Geschafft! Diese Einheit kannst du.', mode === 'transfer' ? 'Süper – yeni bir durumda da yapabiliyorsun!' : 'Başardın! Bu üniteyi biliyorsun.', 'ok')
        : bi(mode === 'test' ? 'Kein Problem – dann lernen wir die Einheit zusammen.' : 'Das ist noch schwer. Wir üben es bald noch einmal – mit einer anderen Erklärung.', mode === 'test' ? 'Sorun değil – o zaman üniteyi birlikte öğreniyoruz.' : 'Bu henüz zor. Yakında başka bir açıklamayla tekrar çalışacağız.', 'warn'),
      mode !== 'transfer' && pass ? bi('Wann kommt es wieder? In ein paar Tagen in „Wiederholen“ – und später in einer neuen Situation.', 'Ne zaman tekrar gelecek? Birkaç gün içinde „Tekrar“ bölümünde – ve sonra yeni bir durumda.', 'muted') : null,
      h('div', { class: 'lab' }, '➡️ Als Nächstes · Sıradaki'), bi(nxt.de, nxt.tr),
      h('div', { class: 'row gap' },
        mode === 'test' && !pass ? btn('🎓', 'Einheit lernen', 'Üniteyi öğren', () => ctx.go(`#/einheit/${id}?r=${Date.now()}`), 'primary') : null,
        btn('🏠', 'Zur Startseite', 'Ana sayfa', () => ctx.go('#/home'), pass || mode !== 'test' ? 'primary' : ''))));
  }

  function record(r, k, extra = {}) {
    store.recordAttempt({ skill: r.skill, unit: id, k, help: r.help, correct: !!r.correct, self: !!r.selfReport, ...extra });
  }

  render();
}

function addUnitToSrs(p, u) {
  const now = Date.now();
  for (const wid of u.words) { const k = `w:${wid}`; if (!p.srs[k] && ctx.dict.get(wid)) p.srs[k] = introduce(newItem(k, 'word', wid, {}, now), now); }
  for (const pat of u.patterns || []) { const k = `p:${pat.id}`; if (!p.srs[k]) p.srs[k] = introduce(newItem(k, 'pattern', pat.id, { unit: u.id }, now), now); }
}

/** Übung aus einem Satzmuster. */
function patternEx(pat) {
  if (pat.opts) return { type: 'choice', q: pat.q, opts: pat.opts, a: pat.opts.indexOf(pat.a), expl: pat.full || null, skill: 'grammatik', keepOrder: true };
  return { type: 'type', q: pat.q, a: pat.a, strictCase: !!pat.strictCase, expl: pat.full || null, skill: 'grammatik' };
}

/** Wiederkehrende Fehler kommen als Karte in den Wiederholungsplan. */
export function syncErrorItems(p) {
  for (const r of Object.values(p.errors)) {
    const k = `e:${r.rule}`;
    const ex = r.ex.find((x) => x.c);
    if (isRecurring(r) && ex && !p.srs[k]) {
      p.srs[k] = newItem(k, 'error', r.rule, { o: ex.o, c: ex.c });
      p.srs[k].history.push({ d: Date.now(), q: 1, help: 0, ok: false });
      p.srs[k].due = Date.now();
    } else if (p.srs[k] && ex) {
      p.srs[k].meta = { o: ex.o, c: ex.c };
    }
  }
}

function patternById(pid) {
  for (const u of ctx.content.units.units) for (const pat of u.patterns || []) if (pat.id === pid) return pat;
  return null;
}

/** Übung für einen Wiederholungs-Eintrag. */
export function srsExercise(item) {
  const p = store.get();
  if (item.type === 'word') {
    const e = ctx.dict.get(item.ref);
    if (!e) return null;
    const label = e.pos === 'n' ? `${ART[e.g]} ${e.de}` : e.de;
    const writing = p.placement?.areas?.schreiben?.level ?? 2;
    const pool = shuffle(ctx.dict.entries.filter((x) => x.id !== e.id && x.pos === e.pos && x.tr !== e.tr)).slice(0, 3);
    if (item.reps < 2 || writing <= 1) {
      return { type: 'choice', skill: 'wortschatz', instr: 'Was bedeutet das Wort?', instrTr: 'Bu kelime ne demek?', pic: null, q: label, opts: [e.tr, ...pool.map((x) => x.tr)], a: 0, expl: e.ex ? `${e.ex} – ${e.exTr || ''}` : null };
    }
    if (writing <= 2) {
      return { type: 'choice', skill: 'wortschatz', instr: 'Wie heißt das auf Deutsch?', instrTr: 'Almancası ne?', pic: e.emoji || null, q: `🇹🇷 ${e.tr}`, opts: [label, ...pool.map((x) => (x.pos === 'n' ? `${ART[x.g]} ${x.de}` : x.de))], a: 0 };
    }
    return { type: 'type', skill: 'wortschatz', instr: 'Schreib das deutsche Wort.', instrTr: 'Almanca kelimeyi yaz.', pic: e.emoji || null, q: `🇹🇷 ${e.tr}${e.pos === 'n' ? ' (mit der/die/das)' : ''}`, a: e.pos === 'n' ? [label, e.de] : [e.de], hint: `Es beginnt mit „${e.de.slice(0, 2)}…“`, hintTr: `„${e.de.slice(0, 2)}…“ ile başlıyor` };
  }
  if (item.type === 'pattern') {
    const pat = patternById(item.ref);
    return pat ? patternEx(pat) : null;
  }
  if (item.type === 'error') {
    const r = RULES[item.ref];
    if (!r || !item.meta?.c) return null;
    return { type: 'choice', skill: 'grammatik', instr: 'Welcher Satz ist richtig?', instrTr: 'Hangi cümle doğru?', q: null, opts: [item.meta.c, item.meta.o], a: 0, expl: r.de, explTr: r.tr };
  }
  return null;
}

// ---------- Wiederholen ----------
export function reviewView(root, params) {
  const p = store.get();
  syncErrorItems(p);
  const practice = params.get('ueben') === '1';
  let items = practice
    ? Object.values(p.srs).filter((i) => i.history.length).sort((a, b) => (srsStatus(a) === 'unsicher' ? -1 : 0) - (srsStatus(b) === 'unsicher' ? -1 : 0) || a.due - b.due).slice(0, 10)
    : dueItems(p.srs, Date.now(), 20);
  items = items.filter((i) => srsExercise(i));
  root.append(header(practice ? 'Üben' : 'Wiederholen', practice ? 'Alıştırma' : 'Tekrar'));
  const main = h('main', { class: 'page' });
  root.append(main);
  if (!items.length) {
    const future = Object.values(p.srs).filter((i) => i.history.length).sort((a, b) => a.due - b.due)[0];
    main.append(h('div', { class: 'card' }, h('div', { class: 'hero-ic' }, '🎉'),
      bi('Heute ist nichts zu wiederholen.', 'Bugün tekrar edilecek bir şey yok.', 'big'),
      future ? bi(`Nächste Wiederholung: ${nextText(future).de}.`, `Sonraki tekrar: ${nextText(future).tr}.`) : bi('Lerne zuerst eine Einheit – dann kommen hier Wörter und Sätze zum Wiederholen.', 'Önce bir ünite öğren – sonra burada tekrar edilecek kelimeler ve cümleler çıkar.'),
      Object.keys(p.srs).length ? btn('💪', 'Trotzdem üben', 'Yine de çalış', () => ctx.go('#/wiederholen?ueben=1')) : btn('🎓', 'Zum Lernen', 'Öğrenmeye git', () => ctx.go('#/lernen'), 'primary'),
      practice ? null : bi('Üben ohne Termin verändert deinen Wiederholungsplan nicht.', 'Plansız çalışmak tekrar planını değiştirmez.', 'muted small')));
    return;
  }
  let i = 0;
  const stats = { ok: 0, tip: 0, no: 0 };
  const next = () => {
    main.replaceChildren();
    if (i >= items.length) {
      main.append(h('div', { class: 'card summary' }, h('div', { class: 'hero-ic' }, '✅'), bi('Fertig für heute!', 'Bugünlük bitti!', 'big'),
        h('ul', { class: 'facts' }, h('li', {}, `✅ Allein richtig: ${stats.ok}`), h('li', {}, `💡 Mit Tipp: ${stats.tip}`), h('li', {}, `🔁 Kommt bald wieder: ${stats.no}`)),
        bi('Was du noch nicht sicher kannst, kommt bald wieder. Was gut klappt, kommt seltener.', 'Henüz emin olmadığın şeyler yakında tekrar gelir. İyi bildiklerin daha seyrek gelir.', 'muted'),
        btn('🏠', 'Zur Startseite', 'Ana sayfa', () => ctx.go('#/home'), 'primary')));
      return;
    }
    const item = items[i];
    const why = reason(item);
    main.append(h('div', { class: 'prog-lbl small' }, `${i + 1} / ${items.length}`),
      practice ? null : h('div', { class: 'why' }, '🔁 ', h('b', {}, 'Warum heute? · Neden bugün? '), bi(why.de, why.tr, 'small')));
    const ex = srsExercise(item);
    main.append(renderExercise(ex, {
      onResult: (r, fb) => {
        if (!practice) {
          review(item, r.correct, r.help);
          store.recordAttempt({ skill: r.skill, k: `s:${item.id}`, help: r.help, correct: !!r.correct, srs: true });
          const nt = nextText(item);
          fb.append(h('div', { class: 'muted small' }, `📅 Nächstes Mal: ${nt.de} · Bir dahaki sefer: ${nt.tr}`));
        } else store.recordAttempt({ skill: r.skill, k: `s:${item.id}`, help: r.help, correct: !!r.correct, practice: true });
        if (r.correct && r.help === 0) stats.ok++; else if (r.correct) stats.tip++; else stats.no++;
        store.save();
      },
      onDone: () => { i++; next(); },
    }));
  };
  next();
}

// ---------- Wissenstest ----------
export function knowledgeTestView(root) {
  const p = store.get();
  const mastered = ctx.content.units.units.filter((u) => unitState(p, u.id).status === 'beherrscht');
  root.append(header('Wissenstest', 'Bilgi testi', '#/lernen'));
  const main = h('main', { class: 'page' });
  root.append(main);
  if (!mastered.length) {
    main.append(h('div', { class: 'card' }, bi('Hier prüfst du später ohne Hilfe, was du gelernt hast. Schließe zuerst eine Einheit ab.', 'Burada daha sonra öğrendiklerini yardımsız kontrol edersin. Önce bir ünite bitir.'), btn('🎓', 'Zum Lernen', 'Öğrenmeye git', () => ctx.go('#/lernen'), 'primary')));
    return;
  }
  const pool = shuffle(mastered.flatMap((u) => u.final.map((x, i) => ({ u, x, i })))).slice(0, 6);
  let k = 0;
  let ok = 0;
  const next = () => {
    main.replaceChildren();
    if (k >= pool.length) {
      main.append(h('div', { class: 'card summary' }, h('div', { class: 'hero-ic' }, '🎯'), bi(`${ok} von ${pool.length} ohne Hilfe richtig.`, `${pool.length} sorudan ${ok} tanesi yardımsız doğru.`, 'big'),
        bi('Das zeigt, was du wirklich allein kannst – auch Tage nach dem Lernen.', 'Bu, öğrendikten günler sonra bile gerçekten tek başına neler yapabildiğini gösterir.', 'muted'),
        btn('🏠', 'Zur Startseite', 'Ana sayfa', () => ctx.go('#/home'), 'primary')));
      return;
    }
    const { u, x, i } = pool[k];
    main.append(h('div', { class: 'prog-lbl small' }, `${k + 1} / ${pool.length} · ${u.icon} ${u.title}`));
    main.append(renderExercise(x, { noHints: true, unit: u.id, focus: u.focus, onDone: (r) => {
      if (r.correct && r.help === 0) ok++;
      store.recordAttempt({ skill: r.skill, unit: u.id, k: `u:${u.id}:final:${i}`, help: r.help, correct: !!r.correct, test: true, transfer: !!x.transfer });
      k++;
      next();
    } }));
  };
  next();
}
