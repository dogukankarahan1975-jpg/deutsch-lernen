// dialogue.js – Gesprächsmodus: Rollenspiele mit vorbereiteten Gesprächsverläufen.
// Es wird KEIN Sprachmodell benutzt (keine Kosten, keine Daten an Dritte).
// Die App erkennt Absichten über Schlüsselwörter und gibt Rückmeldung nach
// drei Fehlerklassen: GRÜN (später), ORANGE (kurz erklären), ROT (Missverständnis → klären).
import { h, bi, btn, header, say as sayBtn } from './ui.js';
import { clickText, sentence } from './words-ui.js';
import { ctx } from './ctx.js';
import * as store from './store.js';
import { tts } from './speech.js';
import { voiceInput } from './voice-ui.js';
import { normSentence, words } from './text.js';
import { checkText, severity, recordErrors, markShown } from './errors.js';
import { errorCard } from './exercises.js';

export function matchIntent(text, intent) {
  const n = ' ' + normSentence(text) + ' ';
  return intent.m.every((group) => group.some((k) => k === '*' ? n.trim().length > 0 : n.includes(' ' + k.toLowerCase())));
}

export function detectCommand(text) {
  const n = normSentence(text);
  if (/yava[sş]|langsam/.test(n)) return 'slow';
  if (/t[uü]rk[cç]e|t[uü]rkisch/.test(n)) return 'turkish';
  if (/anlamad|verstehe (das )?nicht|nicht verstanden/.test(n)) return 'simple';
  if (/tekrar|noch ?mal|wiederhol|wie bitte/.test(n)) return 'repeat';
  return null;
}

const TR_CHARS = /[ğışİĞŞı]/;

export function dialogueView(root, id) {
  const d = (ctx.content.dialogues.dialogues || []).find((x) => x.id === id);
  if (!d) { root.append(header('Gespräch', 'Konuşma', '#/home'), h('main', { class: 'page' }, bi('Dieses Gespräch gibt es nicht.', 'Bu konuşma yok.'))); return; }
  const back = d.cat === 'sprechen' ? '#/sprechen' : '#/alltag';
  const p = store.get();
  const st = { node: d.start, fails: {}, turkish: 0, hints: 0, turn: 0, lastTip: -5, errs: [], skipped: 0 };
  root.append(header(d.title, d.titleTr, back));
  const main = h('main', { class: 'page chat-page' });
  root.append(main);

  const intro = h('div', { class: 'card' }, h('div', { class: 'hero-ic' }, d.icon), bi(d.title, d.titleTr, 'big'), bi(d.intro, d.introTr),
    d.role === 'kassiererin' ? bi('Du bist die Kassiererin – du sprichst zuerst.', 'Kasiyer sensin – ilk sen konuşuyorsun.', 'note') : null,
    btn('▶️', 'Gespräch starten', 'Konuşmayı başlat', () => { intro.remove(); start(); }, 'primary big'));
  main.append(intro);

  const chat = h('div', { class: 'chat', 'aria-live': 'polite' });
  const controls = h('div', { class: 'chat-controls' });
  const cmdBar = h('div', { class: 'cmdbar' },
    cmd('🐢', 'Daha yavaş', 'Langsamer', () => doCommand('slow')),
    cmd('🔁', 'Tekrar', 'Nochmal', () => doCommand('repeat')),
    cmd('🇹🇷', 'Türkçe anlat', 'Auf Türkisch', () => doCommand('turkish')),
    cmd('❓', 'Anlamadım', 'Nicht verstanden', () => doCommand('simple')));
  const helpBtn = h('button', { class: 'hint-btn', type: 'button', onclick: () => showHelp(true) }, '💡 Hilfe', h('small', {}, ' · Yardım'));
  const helpArea = h('div', { class: 'help-area' });
  let input = null;

  function cmd(icon, tr, de, fn) {
    return h('button', { class: 'cmd', type: 'button', onclick: fn }, h('span', { class: 'ic' }, icon), h('span', { class: 'tr', lang: 'tr' }, tr), h('small', {}, de));
  }

  function node() { return d.nodes[st.node]; }

  function tutorBubble(text, tr, { speak = true } = {}) {
    const trEl = tr ? h('div', { class: 'sent-tr', lang: 'tr', hidden: true }, tr) : null;
    const b = h('div', { class: 'bubble tutor' },
      h('div', { class: 'bubble-text' }, clickText(text)),
      h('div', { class: 'sent-tools' }, sayBtn(text),
        tr ? h('button', { class: 'tool', type: 'button', 'aria-label': 'Türkisch zeigen', onclick: (e) => { trEl.hidden = !trEl.hidden; e.currentTarget.classList.toggle('on', !trEl.hidden); } }, 'TR') : null), trEl);
    chat.append(b);
    scroll();
    if (speak) tts.speak(text);
  }
  function cueBubble(de, tr) {
    chat.append(h('div', { class: 'bubble cue' }, '🎬 ', bi(de, tr)));
    scroll();
  }
  function userBubble(text) {
    chat.append(h('div', { class: 'bubble user' }, text));
    scroll();
  }
  function infoBubble(el) {
    chat.append(h('div', { class: 'bubble info' }, el));
    scroll();
  }
  function scroll() {
    requestAnimationFrame(() => (chat.lastElementChild || chat).scrollIntoView({ behavior: 'smooth', block: 'end' }));
  }

  function start() {
    main.append(chat, controls);
    controls.append(cmdBar, h('div', { class: 'row gap' }, helpBtn), helpArea);
    input = voiceInput({ onText: onUser });
    controls.append(input);
    presentNode();
  }

  function presentNode() {
    const n = node();
    helpArea.replaceChildren();
    if (n.cue) cueBubble(n.cue, n.cueTr);
    if (n.say) tutorBubble(n.say, n.sayTr, { speak: true });
    if (n.end) return finish();
    if (d.transfer && !st.fails[st.node]) helpBtn.hidden = true;
    else helpBtn.hidden = false;
    input && input.reset();
  }

  function showHelp(manual) {
    const n = node();
    if (!n.help) return;
    if (manual) st.hints++;
    helpArea.replaceChildren(
      h('div', { class: 'lab' }, 'Du kannst zum Beispiel sagen · Örneğin şöyle diyebilirsin:'),
      h('div', { class: 'chips' }, n.help.map((s) => h('button', { class: 'chip', type: 'button', onclick: () => { st.hints++; onUser(s, { source: 'help' }); } }, s))),
      h('div', { class: 'row gap' }, n.help.map((s) => sayBtn(s))),
      n.helpTr ? h('div', { class: 'tr', lang: 'tr' }, '🇹🇷 ', n.helpTr) : null);
  }

  function doCommand(c) {
    const n = node();
    if (c === 'slow') {
      const r = Math.max(0.5, tts.getRate() - 0.15);
      tts.setRate(r);
      p.settings.rate = r;
      store.save();
      if (n.say) tts.speak(n.say);
      infoBubble(bi('Ich spreche jetzt langsamer.', 'Şimdi daha yavaş konuşuyorum.', 'small'));
    } else if (c === 'repeat') {
      if (n.say) tutorBubble(n.say, n.sayTr);
      else if (n.cue) cueBubble(n.cue, n.cueTr);
    } else if (c === 'turkish') {
      st.turkish++;
      infoBubble(h('div', {}, h('div', { class: 'tr', lang: 'tr' }, '🇹🇷 ', n.say ? `„${n.sayTr || ''}“` : n.cueTr || ''),
        n.helpTr ? h('div', { class: 'tr', lang: 'tr' }, '👉 ', n.helpTr) : null,
        bi('Jetzt antworte bitte auf Deutsch.', 'Şimdi lütfen Almanca cevap ver.', 'small')));
    } else if (c === 'simple') {
      if (n.simple) tutorBubble(n.simple, n.simpleTr, { speak: false }), tts.speak(n.simple, { slow: true });
      else if (n.say) { tutorBubble(n.say, n.sayTr, { speak: false }); tts.speak(n.say, { slow: true }); }
      showHelp(false);
    }
  }

  function onUser(text, meta = {}) {
    const n = node();
    if (!n || n.end) return;
    const c = detectCommand(text);
    if (c && words(text).length <= 4) { userBubble(text); return doCommand(c); }
    userBubble(text);
    st.turn++;
    let hit = null;
    if (n.open) hit = words(text).length ? { next: n.next, say: n.react } : null;
    else hit = (n.intents || []).find((it) => matchIntent(text, it)) || null;

    if (!hit) {
      // ROT: nicht verstanden → klären, keine Grammatikbewertung
      st.fails[st.node] = (st.fails[st.node] || 0) + 1;
      const f = st.fails[st.node];
      if (TR_CHARS.test(text)) {
        infoBubble(bi('Bitte versuch es auf Deutsch 🙂 Mit 💡 bekommst du Hilfe.', 'Lütfen Almanca dene 🙂 💡 ile yardım alırsın.'));
        helpBtn.hidden = false;
      } else if (f === 1) {
        tutorBubble(`Entschuldigung, das habe ich nicht ganz verstanden. ${n.simple || n.say || ''}`.trim(), n.simpleTr || n.sayTr);
        helpBtn.hidden = false;
      } else if (f === 2) {
        infoBubble(h('div', {}, h('div', { class: 'errcard sev-rot' }, '🔴 ', bi('Hier gab es ein Missverständnis.', 'Burada bir yanlış anlaşılma oldu.')), n.helpTr ? h('div', { class: 'tr', lang: 'tr' }, '👉 ', n.helpTr) : null));
        showHelp(false);
      } else {
        infoBubble(h('div', {}, bi('Kein Problem – wir machen weiter.', 'Sorun değil – devam ediyoruz.'),
          btn('➜', 'Weiter', 'Devam', () => { st.skipped++; const nx = (n.intents && n.intents[0] && n.intents[0].next) || n.next; st.node = nx; presentNode(); }, 'small')));
        showHelp(false);
      }
      input && input.reset();
      return;
    }

    // Verstanden: Grammatik prüfen (nur bei eigener Antwort)
    if (meta.source !== 'help') {
      const ectx = { mode: 'speak', focus: d.focus || [], formal: !!d.formal };
      const res = checkText(text, ectx);
      recordErrors(p.errors, res.errors, res.positives);
      const scored = res.errors.map((e) => ({ e, s: severity(e, ectx, p.errors) }));
      scored.forEach((x) => st.errs.push(x));
      const orange = scored.find((x) => x.s === 'orange');
      if (orange && st.turn - st.lastTip >= 2) {
        st.lastTip = st.turn;
        markShown(p.errors, orange.e.rule);
        infoBubble(h('div', {}, h('div', { class: 'lab' }, '🟠 Kleiner Tipp · Küçük ipucu'), res.correction ? sentence(res.correction, { analyze: true }) : null, errorCard(orange.e, 'orange')));
      }
      store.save();
    }
    helpArea.replaceChildren();
    if (hit.say) tutorBubble(hit.say, null, { speak: false });
    st.node = hit.next;
    const nn = node();
    // Reaktion und nächste Zeile zusammen vorlesen
    if (hit.say && nn.say) {
      tts.speak(`${hit.say} ${nn.say}`);
      if (nn.cue) cueBubble(nn.cue, nn.cueTr);
      tutorBubble(nn.say, nn.sayTr, { speak: false });
      if (nn.end) return finish();
      helpBtn.hidden = !!(d.transfer && !st.fails[st.node]);
      input && input.reset();
    } else {
      presentNode();
    }
  }

  function finish() {
    controls.remove();
    const help = st.skipped ? 2 : st.hints > 0 || st.turkish > 2 ? 1 : 0;
    store.recordAttempt({ skill: d.cat === 'sprechen' ? 'sprechen' : 'alltag', k: `dlg:${d.id}`, help, correct: true, dialog: d.id, transfer: !!d.transfer });
    const rec = p.dialogs[d.id] || { count: 0 };
    rec.count++;
    rec.last = Date.now();
    rec.lastHelp = help;
    p.dialogs[d.id] = rec;
    if (d.transfer) {
      p.transfer[d.id] = { d: Date.now(), help };
      if (d.unit && p.units[d.unit]) p.units[d.unit].transferAt = Date.now();
    }
    store.save();
    const uniq = new Map();
    st.errs.forEach((x) => { if (!uniq.has(x.e.rule)) uniq.set(x.e.rule, x); });
    const errs = [...uniq.values()];
    const helpTxt = [['ganz allein – super!', 'tamamen tek başına – süper!'], ['mit ein bisschen Hilfe', 'biraz yardımla'], ['mit viel Hilfe – übe es bald noch einmal', 'çok yardımla – yakında tekrar çalış']][help];
    chat.append(h('div', { class: 'card summary' },
      bi('Gespräch geschafft! 🎉', 'Konuşma tamamlandı! 🎉', 'big'),
      bi(`Du hast es ${helpTxt[0]} geschafft.`, `Bunu ${helpTxt[1]} başardın.`),
      h('ul', { class: 'facts' },
        h('li', {}, `💬 Antworten: ${st.turn}`), h('li', {}, `💡 Hilfe benutzt: ${st.hints}`), h('li', {}, `🇹🇷 Türkisch-Hilfe: ${st.turkish}`)),
      errs.length ? h('div', {}, bi('Darauf kannst du achten:', 'Şunlara dikkat edebilirsin:'), errs.map((x) => { markShown(p.errors, x.e.rule); return h('div', {}, x.e.correction ? h('div', { class: 'corr' }, h('span', { class: 'muted small' }, `„${x.e.original}“ → `), sentence(x.e.correction)) : null, errorCard(x.e, x.s)); })) : bi('Keine bekannten Fehler erkannt. 👍', 'Bilinen bir hata bulunmadı. 👍', 'ok'),
      bi('Hinweis: Die App erkennt nur bestimmte typische Fehler.', 'Not: Uygulama sadece belirli tipik hataları tanır.', 'muted small'),
      h('div', { class: 'row gap' },
        btn('🔁', 'Nochmal', 'Tekrar', () => { root.replaceChildren(); dialogueView(root, id); }),
        btn('✔', 'Fertig', 'Bitti', () => ctx.go(back), 'primary'))));
    store.save();
    scroll();
  }
}

/** Liste der Gespräche einer Kategorie. */
export function dialogueList(cats) {
  const p = store.get();
  return (ctx.content.dialogues.dialogues || []).filter((d) => cats.includes(d.cat)).map((d) => {
    const rec = p.dialogs[d.id];
    return h('button', { class: 'item', type: 'button', onclick: () => ctx.go(`#/gespraech/${d.id}`) },
      h('span', { class: 'item-ic' }, d.icon),
      h('span', { class: 'item-main' }, h('span', { class: 'de' }, d.title), h('span', { class: 'tr' }, d.titleTr),
        h('span', { class: 'muted small' }, rec ? `✔ ${rec.count}× geübt` : 'noch nicht geübt · henüz çalışılmadı', d.transfer ? ' · 🔁 Transfer' : '')),
      h('span', { class: 'item-go' }, '›'));
  });
}
