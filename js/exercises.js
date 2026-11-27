// exercises.js – Übungen mit Hilfe-Stufen.
// Stufen: 0 = selbstständig, 1 = nach einem Tipp, 2 = mit Lösung/Hilfe.
// In Tests (noHints) gibt es keinen Tipp und nur einen Versuch.
import { h, bi, btn, say, shuffle, trBox } from './ui.js';
import { clickText, sentence } from './words-ui.js';
import { normSentence, distance, words } from './text.js';
import { tts } from './speech.js';
import { ctx } from './ctx.js';
import { voiceInput } from './voice-ui.js';
import { checkText, severity, RULES, CATEGORIES, recordErrors, markShown } from './errors.js';
import * as store from './store.js';

const DEFAULT_SKILL = { listen: 'hoeren', speak: 'sprechen', type: 'schreiben', dictation: 'schreiben', order: 'grammatik', choice: 'grammatik', match: 'wortschatz' };

export function skillOf(ex) {
  if (ex.skill) return ex.skill;
  if (ex.type === 'free') return ex.mode === 'write' ? 'schreiben' : 'sprechen';
  return DEFAULT_SKILL[ex.type] || 'grammatik';
}

const INSTR = {
  choice: ['Wähle die richtige Antwort.', 'Doğru cevabı seç.'],
  listen: ['Hör zu und wähle.', 'Dinle ve seç.'],
  order: ['Tippe die Wörter in der richtigen Reihenfolge.', 'Kelimelere doğru sırayla dokun.'],
  type: ['Schreib die Antwort.', 'Cevabı yaz.'],
  dictation: ['Hör zu und schreib.', 'Dinle ve yaz.'],
  speak: ['Hör zu und sprich nach.', 'Dinle ve tekrar et.'],
  match: ['Finde die Paare.', 'Eşleri bul.'],
  free: ['Antworte mit deinen eigenen Worten.', 'Kendi kelimelerinle cevap ver.'],
};

/** Antwort mit Lösungen vergleichen. */
export function matches(answer, solutions, { strictCase = false } = {}) {
  const sols = Array.isArray(solutions) ? solutions : [solutions];
  const a = strictCase ? answer.trim().replace(/[.!?]+$/, '').replace(/\s+/g, ' ') : normSentence(answer);
  for (const s of sols) {
    const b = strictCase ? s.trim().replace(/[.!?]+$/, '').replace(/\s+/g, ' ') : normSentence(s);
    if (a === b) return { ok: true, exact: true, sol: s };
  }
  // fast richtig (kleiner Tippfehler)
  for (const s of sols) {
    const b = normSentence(s);
    const d = distance(normSentence(answer), b);
    if (d > 0 && d <= Math.max(1, Math.floor(b.length / 12))) return { ok: false, near: true, sol: s };
  }
  return { ok: false, sol: sols[0] };
}

/** Prüft freie Antworten: Sind die geforderten Inhalte drin? */
export function checkNeed(text, need = []) {
  const n = ' ' + normSentence(text) + ' ';
  const missing = [];
  for (const g of need) {
    const keys = g.any || g;
    const ok = keys.some((k) => n.includes(' ' + k.toLowerCase()));
    if (!ok) missing.push(g);
  }
  return missing;
}

/**
 * Eine Übung anzeigen.
 * opts: { noHints, unit, focus, onDone(result) }
 * result: { correct, help, skill, answer, errors }
 */
export function renderExercise(ex, opts = {}) {
  const root = h('div', { class: `ex ex-${ex.type}`, 'data-type': ex.type });
  const skill = skillOf(ex);
  const state = { tries: 0, help: 0, done: false, hintShown: false };
  const fb = h('div', { class: 'fb', 'aria-live': 'polite' });
  const [ide, itr] = ex.instr ? [ex.instr, ex.instrTr] : INSTR[ex.type] || ['', ''];
  root.append(h('div', { class: 'ex-instr' }, bi(ide, itr)));
  if (ex.pic) root.append(h('div', { class: 'ex-pic', 'aria-hidden': 'true' }, ex.pic));
  if (ex.situation) root.append(h('div', { class: 'ex-sit' }, clickText(ex.situation), ex.situationTr ? h('div', { class: 'tr', lang: 'tr' }, ex.situationTr) : null));

  const hintBtn = (!opts.noHints && (ex.hint || ex.hintTr))
    ? h('button', { class: 'hint-btn', type: 'button', onclick: () => showHint() }, '💡 Tipp', h('small', {}, ' · İpucu'))
    : null;

  function showHint() {
    if (state.hintShown || state.done) return;
    state.hintShown = true;
    state.help = Math.max(state.help, 1);
    if (hintBtn) hintBtn.disabled = true;
    fb.replaceChildren(h('div', { class: 'hint' }, '💡 ', bi(ex.hint || '', ex.hintTr || '')));
  }

  function finish(correct, answer, extra = {}) {
    if (state.done) return;
    state.done = true;
    if (hintBtn) hintBtn.disabled = true;
    root.classList.add('done');
    const result = { correct, help: state.help, skill, answer, ...extra };
    if (opts.onResult) opts.onResult(result, fb);
    const next = h('button', { class: 'btn primary next', type: 'button', onclick: () => opts.onDone && opts.onDone(result) },
      h('span', { class: 'lbl' }, h('span', { class: 'de' }, 'Weiter'), h('span', { class: 'tr' }, 'Devam')), h('span', { class: 'ic' }, '➜'));
    fb.append(next);
    setTimeout(() => next.focus({ preventScroll: false }), 50);
  }

  function praise() {
    const lab = state.help === 0 ? ['Richtig! Ganz allein. 🎉', 'Doğru! Tek başına. 🎉'] : ['Richtig! 👍', 'Doğru! 👍'];
    return h('div', { class: 'ok-box' }, '✅ ', bi(lab[0], lab[1]));
  }
  function explain() {
    return ex.expl || ex.explTr ? h('div', { class: 'expl' }, bi(ex.expl || '', ex.explTr || '')) : null;
  }

  /** Falsche Antwort: Tipp zeigen und nochmal, oder Lösung. */
  function wrong(solutionText, retry) {
    state.tries++;
    if (opts.noHints) {
      fb.replaceChildren(h('div', { class: 'no-box' }, '❌ ', bi('Leider falsch.', 'Maalesef yanlış.')),
        h('div', { class: 'sol' }, bi('Richtig ist:', 'Doğrusu:'), sentence(solutionText, { analyze: true })), explain());
      return finish(false, null);
    }
    if (state.tries === 1) {
      state.help = Math.max(state.help, 1);
      state.hintShown = true;
      if (hintBtn) hintBtn.disabled = true;
      fb.replaceChildren(h('div', { class: 'no-box' }, '🤔 ', bi('Noch nicht ganz. Versuch es noch einmal.', 'Henüz değil. Bir kez daha dene.')),
        ex.hint || ex.hintTr ? h('div', { class: 'hint' }, '💡 ', bi(ex.hint || '', ex.hintTr || '')) : null);
      retry && retry();
      return;
    }
    state.help = 2;
    fb.replaceChildren(h('div', { class: 'no-box' }, '💡 ', bi('So ist es richtig:', 'Doğrusu böyle:')),
      h('div', { class: 'sol' }, sentence(solutionText, { analyze: true })), explain());
    finish(false, null);
  }

  // ---------- Typen ----------
  const body = h('div', { class: 'ex-body' });
  root.append(body);

  if (ex.type === 'choice' || ex.type === 'listen') {
    let qEl = null;
    let listenSkill = skill;
    if (ex.type === 'listen') {
      if (tts.supported) {
        const play = h('button', { class: 'play', type: 'button', onclick: () => tts.speak(ex.say) }, '▶️', h('span', {}, 'Anhören'), h('small', {}, 'Dinle'));
        const slow = h('button', { class: 'play small', type: 'button', onclick: () => tts.speak(ex.say, { slow: true }) }, '🐢', h('span', {}, 'Langsam'), h('small', {}, 'Yavaş'));
        const showTxt = h('div', { class: 'listen-txt', hidden: true }, sentence(ex.say));
        const showBtn = opts.noHints ? null : h('button', { class: 'linkbtn', type: 'button', onclick: (e) => { showTxt.hidden = false; e.currentTarget.remove(); state.help = Math.max(state.help, 1); } }, '👁 Text zeigen · Metni göster');
        qEl = h('div', { class: 'listen' }, h('div', { class: 'row gap center' }, play, slow), showBtn, showTxt);
        setTimeout(() => tts.speak(ex.say), 300);
      } else {
        listenSkill = 'lesen';
        qEl = h('div', { class: 'listen' }, bi('Sprachausgabe ist auf diesem Gerät nicht verfügbar. Lies den Satz:', 'Bu cihazda sesli okuma yok. Cümleyi oku:', 'muted small'), sentence(ex.say, { audio: false }));
      }
    } else if (ex.q) {
      qEl = h('div', { class: 'q' }, sentence(ex.q.replace(/_{2,}/g, '___'), { tr: ex.noAudio ? null : ex.qTr, analyze: false, audio: !ex.noAudio }));
    }
    if (qEl) body.append(qEl);
    const opts2 = ex.opts.map((o, i) => ({ o, i }));
    const order = ex.keepOrder ? opts2 : shuffle(opts2);
    const list = h('div', { class: 'opts' });
    const buttons = [];
    order.forEach(({ o, i }) => {
      const b = h('button', { class: 'opt', type: 'button', 'data-i': i, onclick: () => pick(i, b) }, o);
      if (ctx.test && i === ex.a) b.dataset.correct = '1';
      buttons.push(b);
      list.append(b);
    });
    body.append(list);
    const pick = (i, b) => {
      if (state.done) return;
      if (i === ex.a) {
        b.classList.add('right');
        buttons.forEach((x) => (x.disabled = true));
        fb.replaceChildren(praise(), explain());
        finish(true, ex.opts[i], { skill: listenSkill });
      } else {
        b.classList.add('wrong');
        b.disabled = true;
        const sol = ex.opts[ex.a];
        if (opts.noHints || state.tries >= 1) {
          buttons.forEach((x) => { x.disabled = true; if (+x.dataset.i === ex.a) x.classList.add('right'); });
        }
        wrong(ex.solution || sol, null);
      }
    };
  }

  if (ex.type === 'order') {
    if (ex.q) body.append(h('div', { class: 'q' }, bi(ex.q, ex.qTr)));
    else if (ex.tr) body.append(h('div', { class: 'q tr-q', lang: 'tr' }, '🇹🇷 ', ex.tr));
    const line = h('div', { class: 'order-line', 'aria-label': 'Dein Satz' });
    const pool = h('div', { class: 'order-pool' });
    let chosen = [];
    let chips = shuffle(ex.words.map((w, i) => ({ w, i })));
    if (chips.map((c) => c.w).join(' ') === ex.words.join(' ') && chips.length > 1) chips = chips.reverse();
    const render = () => {
      line.replaceChildren(...(chosen.length ? chosen.map((c) => h('button', { class: 'chip in', type: 'button', onclick: () => { chosen = chosen.filter((x) => x !== c); render(); } }, c.w)) : [h('span', { class: 'ph' }, '…')]));
      pool.replaceChildren(...chips.map((c) => h('button', { class: 'chip', type: 'button', disabled: chosen.includes(c) || null, onclick: () => { chosen.push(c); render(); } }, c.w)));
    };
    render();
    const check = h('button', { class: 'btn primary', type: 'button', onclick: () => {
      if (state.done) return;
      if (chosen.length < chips.length) { fb.replaceChildren(bi('Benutze alle Wörter.', 'Bütün kelimeleri kullan.', 'warn')); return; }
      const ans = chosen.map((c) => c.w).join(' ');
      const m = matches(ans, [ex.a, ...(ex.alt || [])]);
      if (m.ok) { fb.replaceChildren(praise(), sentence(ex.a, { tr: ex.tr }), explain()); check.disabled = true; finish(true, ans); }
      else wrong(ex.a, () => { chosen = []; render(); });
      if (state.done) check.disabled = true;
    } }, h('span', { class: 'lbl' }, h('span', { class: 'de' }, 'Prüfen'), h('span', { class: 'tr' }, 'Kontrol et')));
    if (ctx.test) root.dataset.answer = ex.a;
    body.append(line, pool, check);
  }

  if (ex.type === 'type' || ex.type === 'dictation') {
    if (ex.type === 'dictation') {
      if (tts.supported) {
        body.append(h('div', { class: 'row gap center' },
          h('button', { class: 'play', type: 'button', onclick: () => tts.speak(ex.say) }, '▶️', h('span', {}, 'Anhören'), h('small', {}, 'Dinle')),
          h('button', { class: 'play small', type: 'button', onclick: () => tts.speak(ex.say, { slow: true }) }, '🐢', h('span', {}, 'Langsam'), h('small', {}, 'Yavaş'))));
        setTimeout(() => tts.speak(ex.say), 300);
      } else {
        body.append(bi('Ohne Sprachausgabe: Schau dir das Wort 3 Sekunden an. Dann schreib es aus dem Kopf.', 'Sesli okuma yok: Kelimeye 3 saniye bak, sonra ezbere yaz.', 'muted small'));
        const peek = h('div', { class: 'peek' }, ex.say);
        body.append(peek);
        setTimeout(() => { peek.textContent = '• • •'; }, 3000);
      }
    } else if (ex.q) {
      body.append(h('div', { class: 'q' }, sentence(ex.q.replace(/_{2,}/g, '___'), { tr: ex.qTr, analyze: false })));
    }
    const inp = h('input', { class: 'inp', type: 'text', autocomplete: 'off', autocapitalize: ex.type === 'dictation' ? 'off' : 'sentences', spellcheck: 'false', 'aria-label': 'Antwort', enterkeyhint: 'done' });
    const sols = Array.isArray(ex.a) ? ex.a : [ex.a];
    if (ctx.test) root.dataset.answer = sols[0];
    const check = h('button', { class: 'btn primary', type: 'button', onclick: () => doCheck() }, h('span', { class: 'lbl' }, h('span', { class: 'de' }, 'Prüfen'), h('span', { class: 'tr' }, 'Kontrol et')));
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') doCheck(); });
    const doCheck = () => {
      if (state.done) return;
      const v = inp.value.trim();
      if (!v) { inp.focus(); return; }
      const strict = ex.strictCase ?? ex.type === 'dictation';
      const m = matches(v, sols, { strictCase: strict });
      if (m.ok) {
        fb.replaceChildren(praise(), explain());
        inp.disabled = true; check.disabled = true;
        finish(true, v);
      } else if (m.near && !opts.noHints && state.tries === 0) {
        state.tries++;
        state.help = Math.max(state.help, 1);
        fb.replaceChildren(h('div', { class: 'hint' }, '✏️ ', bi('Fast richtig! Schau genau auf die Buchstaben (auch groß/klein).', 'Neredeyse doğru! Harflere dikkatle bak (büyük/küçük harf de).')));
      } else {
        wrong(sols[0], () => { inp.select(); });
        if (state.done) { inp.disabled = true; check.disabled = true; }
      }
    };
    body.append(inp, check);
  }

  if (ex.type === 'match') {
    const left = shuffle(ex.pairs.map((p, i) => ({ t: p[0], i })));
    const right = shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
    let sel = null;
    let errors = 0;
    let found = 0;
    const L = h('div', { class: 'match-col' });
    const R = h('div', { class: 'match-col' });
    const mk = (item, side) => {
      const b = h('button', { class: 'chip match', type: 'button', 'data-i': item.i, onclick: () => tap(item, side, b) }, item.t);
      return b;
    };
    left.forEach((x) => L.append(mk(x, 'L')));
    right.forEach((x) => R.append(mk(x, 'R')));
    const tap = (item, side, b) => {
      if (b.disabled || state.done) return;
      if (!sel || sel.side === side) {
        if (sel) sel.b.classList.remove('sel');
        sel = { item, side, b };
        b.classList.add('sel');
        if (side === 'L' && tts.supported) tts.speak(item.t);
        return;
      }
      if (sel.item.i === item.i) {
        sel.b.classList.remove('sel');
        sel.b.classList.add('right'); b.classList.add('right');
        sel.b.disabled = true; b.disabled = true;
        found++;
        sel = null;
        if (found === ex.pairs.length) {
          state.help = errors === 0 ? 0 : errors <= 2 ? 1 : 2;
          fb.replaceChildren(errors === 0 ? praise() : h('div', { class: 'ok-box' }, '✅ ', bi(`Geschafft! (${errors} Fehler)`, `Bitti! (${errors} hata)`)), explain());
          finish(errors <= 2, null);
        }
      } else {
        errors++;
        b.classList.add('shake');
        setTimeout(() => b.classList.remove('shake'), 400);
        sel.b.classList.remove('sel');
        sel = null;
      }
    };
    body.append(h('div', { class: 'match' }, L, R));
  }

  if (ex.type === 'speak') {
    if (ctx.test) root.dataset.answer = ex.say;
    body.append(h('div', { class: 'q' }, sentence(ex.say, { tr: ex.tr })));
    const target = ex.say;
    const vin = voiceInput({
      onText: (text, meta) => {
        const tw = words(normSentence(target));
        const aw = new Set(words(normSentence(text)));
        const hit = tw.filter((w) => aw.has(w)).length;
        const ratio = tw.length ? hit / tw.length : 0;
        const fromVoice = meta.source === 'voice';
        const missing = tw.filter((w) => !aw.has(w));
        if (ratio >= 0.8) {
          fb.replaceChildren(praise(), fromVoice ? null : bi('Du hast getippt. Versuch es auch einmal laut!', 'Yazarak cevap verdin. Bir de sesli dene!', 'muted small'));
          finish(true, text, { skill: fromVoice ? 'sprechen' : 'schreiben' });
        } else if (state.tries === 0 && !opts.noHints) {
          state.tries++;
          state.help = 1;
          fb.replaceChildren(h('div', { class: 'no-box' }, '🤔 ', bi('Fast. Diese Wörter fehlen noch:', 'Neredeyse. Şu kelimeler eksik:')), h('div', { class: 'missing' }, missing.join(' · ')), say(target, { slow: true }));
          vin.reset();
        } else {
          state.help = 2;
          fb.replaceChildren(h('div', { class: 'no-box' }, '💡 ', bi('Hör noch einmal gut zu. Übe den Satz später wieder.', 'Bir kez daha iyi dinle. Cümleyi sonra tekrar çalış.')), sentence(target));
          finish(false, text, { skill: fromVoice ? 'sprechen' : 'schreiben' });
        }
      },
    });
    body.append(vin);
    // ohne Mikrofon: ehrliche Selbstauskunft (zählt nicht als geprüft)
    body.append(h('button', { class: 'linkbtn', type: 'button', onclick: () => {
      if (state.done) return;
      state.help = 2;
      fb.replaceChildren(bi('Gut, dass du geübt hast! Das konnte die App nicht prüfen – es zählt als „geübt, nicht geprüft“.', 'Çalışman güzel! Uygulama bunu kontrol edemedi – „çalışıldı, kontrol edilmedi“ olarak sayılır.', 'muted'));
      finish(true, null, { selfReport: true });
    } }, '🗣 Ich habe es laut gesagt (ohne Prüfung) · Sesli söyledim'));
  }

  if (ex.type === 'free') {
    if (ctx.test && ex.model) root.dataset.answer = ex.model;
    body.append(h('div', { class: 'q' }, bi(ex.prompt, ex.promptTr, 'big')));
    if (ex.model && !opts.noHints) {
      const m = h('div', { class: 'model', hidden: true }, bi('Beispiel:', 'Örnek:', 'small'), sentence(ex.model, { tr: ex.modelTr }));
      body.append(h('button', { class: 'linkbtn', type: 'button', onclick: (e) => { m.hidden = false; e.currentTarget.remove(); state.help = 2; } }, '👁 Beispiel zeigen · Örnek göster'), m);
    }
    const p = store.get();
    const vin = voiceInput({
      preferType: ex.mode === 'write',
      multiline: ex.mode === 'write',
      onText: (text, meta) => {
        const ectx = { mode: ex.mode === 'write' || meta.source === 'keyboard' && ex.mode === 'write' ? 'write' : 'speak', focus: opts.focus || ex.focus || [], formal: !!ex.formal };
        const res = checkText(text, ectx);
        if (!ex.noStore) recordErrors(p.errors, res.errors, res.positives);
        const missing = checkNeed(text, ex.need || []);
        const tooShort = words(text).length < (ex.minWords || 2);
        const sev = res.errors.map((e) => ({ e, s: severity(e, ectx, p.errors) }));
        const orange = sev.filter((x) => x.s === 'orange');
        const green = sev.filter((x) => x.s !== 'orange');
        if (!ex.noStore) { orange.forEach((x) => markShown(p.errors, x.e.rule)); green.forEach((x) => markShown(p.errors, x.e.rule)); }
        store.save();
        const parts = [h('div', { class: 'yours' }, h('div', { class: 'lab' }, 'Deine Antwort · Cevabın'), h('div', {}, `„${text}“`))];
        if (meta.source === 'voice') parts.push(bi('Hinweis: Die Spracherkennung verbessert manchmal kleine Fehler von selbst.', 'Not: Ses tanıma bazen küçük hataları kendiliğinden düzeltir.', 'muted small'));
        if (res.correction) parts.push(h('div', { class: 'corr' }, h('div', { class: 'lab' }, 'Besser so · Böyle daha iyi'), sentence(res.correction)));
        // höchstens 2 wichtige Hinweise auf einmal (weniger Überforderung)
        for (const x of orange.slice(0, 2)) parts.push(errorCard(x.e, 'orange'));
        const more = [...orange.slice(2).map((x) => errorCard(x.e, 'orange')), ...green.map((x) => errorCard(x.e, 'gruen'))];
        if (more.length) parts.push(h('details', { class: 'tips' }, h('summary', {}, `💚 Weitere Tipps (${more.length}) · Diğer ipuçları`), more));
        if (missing.length) parts.push(h('div', { class: 'hint' }, '📝 ', bi(`Es fehlt noch: ${missing.map((m) => m.label || m[0]).join(', ')}`, `Eksik: ${missing.map((m) => m.labelTr || m.label || m[0]).join(', ')}`)));
        if (tooShort) parts.push(h('div', { class: 'hint' }, bi('Schreib oder sag bitte etwas mehr.', 'Lütfen biraz daha fazla yaz veya söyle.')));
        const ok = !missing.length && !orange.length && !tooShort;
        if (ok) parts.unshift(praise());
        fb.replaceChildren(...parts);
        if (ok || state.tries >= 1 || opts.noHints) {
          finish(ok, text, { errors: res.errors.map((e) => e.rule), skill: ex.mode === 'write' ? 'schreiben' : meta.source === 'voice' ? 'sprechen' : 'schreiben' });
          if (!ok && ex.model) fb.append(h('div', { class: 'model' }, bi('Beispiel:', 'Örnek:', 'small'), sentence(ex.model, { tr: ex.modelTr })));
        } else {
          state.tries++;
          state.help = Math.max(state.help, 1);
          fb.append(h('div', { class: 'row gap' }, btn('✏️', 'Verbessern', 'Düzelt', () => { fb.replaceChildren(); vin.reset(); }, 'primary'),
            btn('➜', 'So lassen', 'Böyle kalsın', () => finish(false, text, { errors: res.errors.map((e) => e.rule) }))));
        }
      },
    });
    body.append(vin);
  }

  const foot = h('div', { class: 'ex-foot' }, hintBtn, ex.explainTr || ex.taskTr ? trBox(ex.explainTr || ex.taskTr) : null);
  root.append(foot, fb);
  return root;
}

/** Erklärkarte für einen erkannten Fehler. */
export function errorCard(e, sev) {
  const r = RULES[e.rule];
  const cat = CATEGORIES[r.cat];
  return h('div', { class: `errcard sev-${sev}` },
    h('div', { class: 'errcard-head' }, sev === 'orange' ? '🟠 ' : '🟢 ', h('b', {}, cat.de), h('span', { class: 'tr' }, ` · ${cat.tr}`)),
    e.note ? h('div', { class: 'errcard-note' }, '→ ', h('b', {}, e.note)) : null,
    bi(r.de, r.tr));
}
