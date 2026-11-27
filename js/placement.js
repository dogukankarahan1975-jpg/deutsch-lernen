// placement.js – Adaptive Einstufung in 7 Bereichen (Treppen-Verfahren):
// richtig → nächste Aufgabe schwerer, falsch → leichter.
// Jeder Bereich wird getrennt bewertet. Unsichere Bereiche heißen „vorläufig“.
import { h, bi, btn, header, bar, trBox } from './ui.js';
import { ctx } from './ctx.js';
import * as store from './store.js';
import { renderExercise } from './exercises.js';
import { tts, stt } from './speech.js';
import { askMicConsent, micConsentNeeded } from './voice-ui.js';
import { LEVELS, CEFR_HINT, applyPlacement } from './curriculum.js';

// ---------- Logik (rein) ----------
export function newRun(cfg) {
  const areas = {};
  for (const id of cfg.order) {
    const a = cfg.areas[id];
    areas[id] = { level: a.start || 2, asked: [], res: { 1: { c: 0, w: 0 }, 2: { c: 0, w: 0 }, 3: { c: 0, w: 0 }, 4: { c: 0, w: 0 }, 5: { c: 0, w: 0 } }, done: false, items: [], keyboard: 0, cando: null, skipped: null };
  }
  return { started: Date.now(), idx: 0, areas, introShown: {} };
}

export function pickItem(area, st, lastCorrect = null) {
  if (st.done) return null;
  const free = area.items.map((it, i) => ({ it, i })).filter((x) => !st.asked.includes(x.i));
  if (!free.length) return null;
  const exact = free.filter((x) => x.it.level === st.level);
  if (exact.length) return exact[0].i;
  // nächstliegende Stufe (nach Fehler eher leichter, nach Erfolg eher schwerer)
  free.sort((a, b) => {
    const da = Math.abs(a.it.level - st.level), db = Math.abs(b.it.level - st.level);
    if (da !== db) return da - db;
    return lastCorrect === false ? a.it.level - b.it.level : b.it.level - a.it.level;
  });
  return free[0].i;
}

export function update(area, st, itemIdx, correct, max) {
  const lvl = area.items[itemIdx].level;
  st.asked.push(itemIdx);
  st.items.push({ level: lvl, ok: !!correct, unit: area.items[itemIdx].unit || null });
  if (correct) {
    st.res[lvl].c++;
    st.level = Math.min(5, lvl + 1);
  } else {
    st.res[lvl].w++;
    st.level = Math.max(1, lvl - 1);
  }
  const n = st.asked.length;
  if (n >= max) st.done = true;
  if (st.res[1].w >= 2) st.done = true; // Grundlagen fehlen – nicht weiter quälen
  if (st.res[5].c >= 1 && n >= 3) st.done = true;
  if (st.items.length >= 2 && !correct && st.items[st.items.length - 2].ok === false && st.items[st.items.length - 2].level === lvl) st.done = true;
  return st;
}

export function estimate(st) {
  let best = 0;
  for (let L = 1; L <= 5; L++) {
    const r = st.res[L];
    if (r.c >= 1 && r.c >= r.w) best = L;
  }
  return best;
}

export function candoLevel(answers) {
  // answers: { level: 0|1|2 }
  let est = 0;
  for (let L = 1; L <= 5; L++) {
    const v = answers[L];
    if (v === 2) est = L;
    else if (v === 1) { est = Math.max(est, L - 1); break; }
    else break;
  }
  return est;
}

export function buildResult(cfg, run) {
  const areas = {};
  const gaps = new Set();
  for (const id of cfg.order) {
    const st = run.areas[id];
    if (st.skipped) {
      areas[id] = { level: null, n: 0, provisional: true, reasonDe: st.skipped.de, reasonTr: st.skipped.tr };
      continue;
    }
    if (st.cando) {
      areas[id] = { level: candoLevel(st.cando), n: Object.keys(st.cando).length, provisional: true, reasonDe: 'Selbsteinschätzung – nicht geprüft.', reasonTr: 'Kendi değerlendirmen – kontrol edilmedi.' };
      continue;
    }
    const n = st.items.length;
    const level = estimate(st);
    let provisional = n < 4;
    let reasonDe = n < 4 ? 'Wenige Aufgaben – vorläufig.' : null;
    let reasonTr = n < 4 ? 'Az görev – geçici sonuç.' : null;
    if (id === 'sprechen') {
      provisional = true;
      reasonDe = 'Automatische Bewertung von Sprache ist begrenzt – vorläufig.';
      reasonTr = 'Konuşmanın otomatik değerlendirilmesi sınırlıdır – geçici sonuç.';
      if (st.keyboard) { reasonDe += ' Teilweise per Tastatur beantwortet.'; reasonTr += ' Kısmen klavyeyle cevaplandı.'; }
    }
    if (id === 'grammatik') st.items.filter((x) => !x.ok && x.unit).forEach((x) => gaps.add(x.unit));
    areas[id] = { level, n, provisional, reasonDe, reasonTr };
  }
  return { date: Date.now(), areas, gaps: [...gaps] };
}

// ---------- Ansicht ----------
export function placementView(root) {
  const cfg = ctx.content.placement;
  const p = store.get();
  if (!p.placementRun) {
    root.append(header('Einstufung', 'Seviye belirleme'),
      h('main', { class: 'page' },
        h('div', { class: 'card hero' },
          h('div', { class: 'hero-ic' }, '🧭'),
          bi('Was kannst du schon?', 'Neler biliyorsun?', 'big'),
          h('p', { lang: 'tr', class: 'tr-main' }, 'Önce ne bildiğine bakalım. Bu bir sınav değil! 7 kısa bölüm var: konuşma, dinleme, kelimeler, okuma, cümle kurma, günlük durumlar ve yazma. Bilmediğin bir şey olursa „Bilmiyorum“a bas – sorun değil.'),
          bi('Dauer: etwa 15–25 Minuten. Du kannst jederzeit Pause machen und später weitermachen.', 'Süre: yaklaşık 15–25 dakika. İstediğin zaman ara verip sonra devam edebilirsin.', 'muted'),
          h('ol', { class: 'parts' }, cfg.order.map((id) => h('li', {}, cfg.areas[id].icon, ' ', cfg.areas[id].de, h('span', { class: 'tr' }, ` · ${cfg.areas[id].tr}`)))),
          btn('▶️', 'Los geht’s', 'Başla', () => { p.placementRun = newRun(cfg); store.save(); placementView(clear(root)); }, 'primary big'),
          p.placement ? bi('Du hast schon eine Einstufung. Eine neue ersetzt das alte Ergebnis – dein Lernfortschritt bleibt.', 'Zaten bir seviye belirlemen var. Yenisi eski sonucun yerine geçer – öğrenme ilerlemen kalır.', 'muted small') : null)));
    return;
  }
  step(root);
}

function clear(root) { root.replaceChildren(); return root; }

function step(root) {
  clear(root);
  const cfg = ctx.content.placement;
  const p = store.get();
  const run = p.placementRun;
  while (run.idx < cfg.order.length && run.areas[cfg.order[run.idx]].done) run.idx++;
  if (run.idx >= cfg.order.length) return finish(root);
  const id = cfg.order[run.idx];
  const area = cfg.areas[id];
  const st = run.areas[id];
  const head = header(`Einstufung ${run.idx + 1}/${cfg.order.length}`, 'Seviye belirleme', '#/home');
  const main = h('main', { class: 'page' });
  root.append(head, main);
  main.append(h('div', { class: 'prog' }, bar(run.idx, cfg.order.length, 'Teil'), h('div', { class: 'prog-lbl' }, `${area.icon} ${area.de} · ${area.tr}`)));

  // Bereich nicht prüfbar?
  if (id === 'hoeren' && !tts.supported) {
    st.skipped = { de: 'Keine Sprachausgabe auf diesem Gerät – Hören nicht geprüft.', tr: 'Bu cihazda sesli okuma yok – dinleme kontrol edilmedi.' };
    st.done = true;
    store.save();
    return step(root);
  }
  if (!run.introShown[id]) {
    main.append(h('div', { class: 'card' }, h('div', { class: 'hero-ic' }, area.icon), bi(area.de, area.tr, 'big'), bi(area.intro, area.introTr),
      btn('▶️', 'Weiter', 'Devam', async () => {
        if (id === 'sprechen') {
          if (!stt.supported || store.get().settings.micConsent === false) st.useCando = true;
          else if (micConsentNeeded()) { const ok = await askMicConsent(); if (!ok) st.useCando = true; }
        }
        run.introShown[id] = true; store.save(); step(root);
      }, 'primary big')));
    return;
  }
  if (id === 'sprechen' && st.useCando) return candoForm(main, area, st, root);

  const idx = pickItem(area, st, st.items.length ? st.items[st.items.length - 1].ok : null);
  if (idx == null) { st.done = true; store.save(); return step(root); }
  const item = area.items[idx];
  const ex = { ...item.ex };
  const el = renderExercise(ex, {
    noHints: true,
    onDone: (r) => {
      if (id === 'sprechen' && r.skill !== 'sprechen') st.keyboard++;
      update(area, st, idx, r.correct && r.help === 0, area.max || 5);
      store.recordAttempt({ skill: r.skill || id, area: id, k: `pl:${id}:${idx}`, help: r.help, correct: r.correct, placement: true });
      store.save();
      step(root);
    },
  });
  main.append(el, h('button', { class: 'linkbtn skip', type: 'button', onclick: () => {
    update(area, st, idx, false, area.max || 5);
    store.save();
    step(root);
  } }, '🤷 Weiß ich nicht · Bilmiyorum'));
  main.append(h('button', { class: 'linkbtn', type: 'button', onclick: () => ctx.go('#/home') }, '⏸ Pause – später weitermachen · Ara ver'));
}

function candoForm(main, area, st, root) {
  st.cando = st.cando || {};
  const opts = [[2, 'Ja, allein', 'Evet, tek başıma'], [1, 'Mit Mühe', 'Zorlanarak'], [0, 'Nein', 'Hayır']];
  main.append(h('div', { class: 'card' },
    bi('Ohne Mikrofon fragen wir dich selbst. Sei ehrlich – das hilft dir.', 'Mikrofon olmadan sana soruyoruz. Dürüst ol – bu sana yardımcı olur.', 'muted'),
    area.cando.map((c) => h('div', { class: 'cando' }, bi(c.de, c.tr),
      h('div', { class: 'seg3' }, opts.map(([v, de, tr]) => {
        const b = h('button', { type: 'button', class: `opt small ${st.cando[c.level] === v ? 'sel' : ''}`, onclick: () => {
          st.cando[c.level] = v;
          b.parentElement.querySelectorAll('button').forEach((x) => x.classList.remove('sel'));
          b.classList.add('sel');
          store.save();
        } }, de, h('small', {}, tr));
        return b;
      })))),
    btn('✔', 'Fertig', 'Tamam', () => {
      if (Object.keys(st.cando).length < area.cando.length) { main.querySelector('.cando-warn')?.remove(); main.append(bi('Bitte beantworte alle Fragen.', 'Lütfen bütün soruları cevapla.', 'warn cando-warn')); return; }
      st.done = true; store.save(); step(root);
    }, 'primary')));
}

function finish(root) {
  const cfg = ctx.content.placement;
  const p = store.get();
  const result = buildResult(cfg, p.placementRun);
  p.placement = result;
  p.placementRun = null;
  applyPlacement(p, ctx.content, result);
  store.save(true);
  ctx.go('#/profil?neu=1');
}

/** Kompetenzprofil anzeigen. */
export function profileCard(result) {
  const cfg = ctx.content.placement;
  const rows = cfg.order.map((id) => {
    const a = result.areas[id];
    const meta = cfg.areas[id];
    const lvl = a.level;
    const lab = lvl == null ? { de: 'nicht geprüft', tr: 'kontrol edilmedi' } : LEVELS[lvl];
    const cefr = lvl != null && !a.provisional && a.n >= 4 ? `Orientierung: etwa ${CEFR_HINT[lvl]}` : null;
    return h('div', { class: 'prow' },
      h('div', { class: 'prow-head' }, h('span', { class: 'ic' }, meta.icon), h('b', {}, meta.de), h('span', { class: 'tr' }, ` · ${meta.tr}`)),
      lvl != null ? bar(lvl, 5, meta.de) : null,
      h('div', { class: 'prow-val' }, h('b', {}, lab.de), h('span', { class: 'tr' }, ` · ${lab.tr}`), a.provisional ? h('span', { class: 'badge' }, 'vorläufig · geçici') : null),
      cefr ? h('div', { class: 'muted small' }, cefr, ' (keine Prüfung)') : null,
      a.reasonDe ? h('div', { class: 'muted small' }, a.reasonDe, h('span', { class: 'tr' }, ` · ${a.reasonTr}`)) : null);
  });
  const gapUnits = (result.gaps || []).map((g) => ctx.unitsById.get(g)).filter(Boolean);
  return h('div', { class: 'card' },
    bi('Dein Kompetenzprofil', 'Yetkinlik profilin', 'big'),
    rows,
    gapUnits.length ? h('div', { class: 'gaps' }, bi('Hier gibt es Lücken – das üben wir gezielt:', 'Burada eksikler var – bunları hedefli çalışacağız:'), h('ul', {}, gapUnits.map((u) => h('li', {}, u.icon, ' ', u.title, h('span', { class: 'tr' }, ` · ${u.titleTr}`))))) : null,
    trBox('Bu sonuç uygulamanın bir tahminidir, resmî bir sınav (GER/CEFR) değildir. „geçici“ yazan bölümler henüz yeterince kontrol edilemedi. Öğrendikçe ilerlemen „İlerlemem“ bölümünde ayrıca ölçülür.', 'Was bedeutet das?', 'Bu ne demek?'),
    bi('Das ist eine Einschätzung der App – keine offizielle Prüfung.', 'Bu, uygulamanın bir tahminidir – resmî bir sınav değil.', 'muted small'));
}
