// Unit-Tests ohne zusätzliche Pakete: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Dictionary, tokenize, words, normSentence } from '../js/text.js';
import { initGrammar, checkText, recordErrors, markShown, isRecurring, severity } from '../js/errors.js';
import { newItem, review, introduce, status, reason, dueItems, DAY, startOfDay } from '../js/srs.js';
import { newRun, pickItem, update, estimate, candoLevel, buildResult } from '../js/placement.js';
import { autoAnalyze } from '../js/analysis.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
const dictEntries = load('dictionary.json');
const units = load('units.json');
const placement = load('placement.json');
const dialogues = load('dialogues.json');
const texts = load('texts.json');
const writing = load('writing.json');
const dict = new Dictionary(dictEntries);
initGrammar(dict);

// ---------- Text ----------
test('Tokenisierung behält Satzzeichen und Wörter', () => {
  const t = tokenize('Ich gehe, morgen!');
  assert.deepEqual(t.filter((x) => x.w).map((x) => x.t), ['Ich', 'gehe', 'morgen']);
  assert.equal(t.map((x) => x.t).join(''), 'Ich gehe, morgen!');
  assert.deepEqual(words('E-Mail für Ayşe'), ['E-Mail', 'für', 'Ayşe']);
});

test('Wörterbuch findet Formen (Mehrzahl, Verbformen, Partizip)', () => {
  assert.equal(dict.lookup('Ärzte').id, 'arzt');
  assert.equal(dict.lookup('gegangen').id, 'gehen');
  assert.equal(dict.lookup('rufe').id, 'anrufen');
  assert.equal(dict.lookup('Morgen', false).id, 'morgen-n');
  assert.equal(dict.lookup('Morgen', true).id, 'morgen');
});

// ---------- Fehlererkennung ----------
const cases = [
  ['Gestern ich gehe Arzt.', 'Gestern bin ich zum Arzt gegangen.', ['place_to', 'tense', 'v2']],
  ['Ich morgen Arzt gehen.', 'Ich gehe morgen zum Arzt.', ['vfinal']],
  ['Ich habe gegangen zum Arzt.', 'Ich bin zum Arzt gegangen.', ['aux', 'klammer_perfekt']],
  ['Ich möchte gehe zum Arzt.', 'Ich möchte zum Arzt gehen.', ['modal_form']],
  ['Ich muss gehen zum Arzt.', 'Ich muss zum Arzt gehen.', ['klammer_modal']],
  ['Ich anrufe meine Tochter.', 'Ich rufe meine Tochter an.', ['sep']],
  ['Ich habe nicht Zeit.', 'Ich habe keine Zeit.', ['kein']],
  ['Ich fahre mit der Bus.', 'Ich fahre mit dem Bus.', ['prep_case']],
  ['Er gehen nach Hause.', 'Er geht nach Hause.', ['agree']],
  ['Heute ich habe Kopfschmerzen.', 'Heute habe ich Kopfschmerzen.', ['v2']],
  ['Am Montag ich gehe zur Arbeit.', 'Am Montag gehe ich zur Arbeit.', ['v2']],
  ['Gestern ich bin krank.', 'Gestern war ich krank.', ['tense', 'v2']],
  ['Gestern ich stehe um sechs Uhr auf.', 'Gestern bin ich um sechs Uhr aufgestanden.', ['tense', 'v2']],
  ['Ich morgen einkaufen.', 'Ich kaufe morgen ein.', ['vfinal']],
  ['Ich arbeite Supermarkt.', 'Ich arbeite im Supermarkt.', ['place_at']],
];
for (const [inp, out, rules] of cases) {
  test(`Fehler erkannt und korrigiert: „${inp}“`, () => {
    const r = checkText(inp, { mode: 'speak' });
    assert.equal(r.correction, out);
    for (const rule of rules) assert.ok(r.errors.some((e) => e.rule === rule), `Regel ${rule} fehlt`);
  });
}

const correct = ['Morgen gehe ich zum Arzt.', 'Ich bin Arzt.', 'Kann ich gehen?', 'Gestern war ich krank.', 'Ich möchte einen Termin machen.',
  'Mir tut der Bauch weh.', 'Zahlen Sie bar oder mit Karte?', 'Ich weiß nicht.', 'Wir gehen nach Hause.', 'Sie geht zur Bank.',
  'Ich stehe um sechs Uhr auf.', 'Gestern bin ich zum Arzt gegangen.', 'Ich kaufe Brot im Supermarkt ein.', 'Ich habe kein Geld.',
  'Ich komme nicht, weil ich krank bin.', 'Können Sie mir helfen?', 'Ich habe seit drei Tagen Fieber.'];
for (const s of correct) {
  test(`Kein falscher Alarm: „${s}“`, () => {
    const r = checkText(s, { mode: 'speak' });
    assert.equal(r.errors.length, 0, r.errors.map((e) => e.rule).join(','));
    assert.equal(r.correction, null);
  });
}

test('weil + Verb an Platz 2: beim Sprechen grün, beim Schreiben orange', () => {
  const s = checkText('Ich komme nicht, weil ich bin krank.', { mode: 'speak' });
  const w = checkText('Ich komme nicht, weil ich bin krank.', { mode: 'write' });
  assert.equal(severity(s.errors[0], { mode: 'speak' }, {}), 'gruen');
  assert.equal(severity(w.errors[0], { mode: 'write' }, {}), 'orange');
});

test('Schreiben: Groß-/Kleinschreibung', () => {
  const r = checkText('ich habe einen termin beim arzt', { mode: 'write' });
  assert.equal(r.correction, 'Ich habe einen Termin beim Arzt.');
});

test('Höflichkeit: „du“ in formeller Situation', () => {
  const r = checkText('Kannst du mir helfen?', { mode: 'speak', formal: true });
  assert.ok(r.errors.some((e) => e.rule === 'formal'));
});

test('Fehlerdatenbank: erstmalig → korrigiert → häufig → vermieden → erneut', () => {
  const db = {};
  const err = checkText('Gestern ich gehe Arzt.', { mode: 'speak' });
  const t0 = new Date(2026, 0, 5, 10).getTime();
  recordErrors(db, err.errors, [], t0);
  assert.equal(db.v2.status, 'erstmalig');
  assert.equal(isRecurring(db.v2), false, 'ein einzelner Fehler ist noch kein Defizit');
  markShown(db, 'v2');
  assert.equal(db.v2.status, 'korrigiert');
  recordErrors(db, err.errors, [], t0 + 2 * DAY);
  assert.equal(db.v2.status, 'erneut');
  recordErrors(db, err.errors, [], t0 + 3 * DAY);
  assert.equal(db.v2.status, 'haeufig');
  assert.equal(isRecurring(db.v2), true);
  const good = checkText('Morgen gehe ich zum Arzt.', { mode: 'speak' });
  for (let i = 0; i < 3; i++) recordErrors(db, good.errors, good.positives, t0 + (4 + i) * DAY);
  assert.equal(db.v2.status, 'vermieden');
  recordErrors(db, err.errors, [], t0 + 9 * DAY);
  assert.equal(db.v2.status, 'erneut');
});

// ---------- Wiederholungsplan ----------
test('SRS: richtige Antworten vergrößern den Abstand', () => {
  const t0 = new Date(2026, 0, 1, 9).getTime();
  const it = newItem('w:arzt', 'word', 'arzt', {}, t0);
  review(it, true, 0, t0);
  assert.equal(it.interval, 1);
  review(it, true, 0, t0 + DAY);
  assert.equal(it.interval, 3);
  review(it, true, 0, t0 + 4 * DAY);
  assert.ok(it.interval >= 7, `Abstand ${it.interval}`);
  assert.equal(it.due, startOfDay(t0 + 4 * DAY) + it.interval * DAY);
});

test('SRS: falsche Antwort → heute nochmal, Abstand beginnt neu', () => {
  const t0 = new Date(2026, 0, 1, 9).getTime();
  const it = newItem('w:x', 'word', 'x', {}, t0);
  review(it, true, 0, t0);
  review(it, true, 0, t0 + DAY);
  review(it, false, 0, t0 + 4 * DAY);
  assert.equal(it.interval, 0);
  assert.equal(it.reps, 0);
  assert.ok(it.due <= t0 + 4 * DAY);
  assert.equal(status(it, t0 + 4 * DAY), 'wiederholen');
  assert.match(reason(it, t0 + 5 * DAY).de, /nicht richtig/);
});

test('SRS: Hilfe zählt nicht als sicher gekonnt', () => {
  const t0 = Date.now();
  const it = newItem('w:y', 'word', 'y', {}, t0);
  review(it, true, 2, t0);
  assert.equal(it.reps, 0, 'mit Lösung = noch nicht gelernt');
  const it2 = newItem('w:z', 'word', 'z', {}, t0);
  review(it2, true, 1, t0);
  assert.equal(it2.reps, 1, 'nach Tipp = gelernt, aber schwerer');
  assert.ok(it2.ef < 2.5);
});

test('SRS: Leichtigkeit bleibt in Grenzen, gefestigt nach langen Abständen', () => {
  let t = new Date(2026, 0, 1, 9).getTime();
  const it = newItem('w:a', 'word', 'a', {}, t);
  for (let i = 0; i < 8; i++) { review(it, true, 0, t); t = it.due + 1000; }
  assert.ok(it.ef <= 2.8 && it.ef >= 1.3);
  assert.ok(it.interval <= 180);
  assert.equal(status(it, it.due - DAY), 'gefestigt');
  for (let i = 0; i < 10; i++) review(it, false, 0, t);
  assert.equal(it.ef, 1.3);
});

test('SRS: neu gelernt → morgen fällig, mit Begründung', () => {
  const t0 = new Date(2026, 0, 1, 9).getTime();
  const it = introduce(newItem('w:b', 'word', 'b', {}, t0), t0);
  assert.equal(dueItems({ b: it }, t0).length, 0);
  assert.equal(dueItems({ b: it }, t0 + DAY).length, 1);
  assert.match(reason(it, t0 + DAY).de, /neu gelernt/);
});

// ---------- Einstufung ----------
test('Einstufung: Treppe – richtig → schwerer, falsch → leichter', () => {
  const area = placement.areas.grammatik;
  const run = newRun(placement);
  const st = run.areas.grammatik;
  const i1 = pickItem(area, st);
  assert.equal(area.items[i1].level, 2);
  update(area, st, i1, true, 6);
  assert.equal(st.level, 3);
  const i2 = pickItem(area, st, true);
  assert.equal(area.items[i2].level, 3);
  update(area, st, i2, false, 6);
  assert.equal(st.level, 2);
  assert.equal(estimate(st), 2);
});

test('Einstufung: Selbsteinschätzung und Ergebnis „vorläufig“', () => {
  assert.equal(candoLevel({ 1: 2, 2: 2, 3: 1, 4: 0, 5: 0 }), 2);
  assert.equal(candoLevel({ 1: 0 }), 0);
  const run = newRun(placement);
  run.areas.sprechen.cando = { 1: 2, 2: 2, 3: 2, 4: 1, 5: 0 };
  run.areas.hoeren.skipped = { de: 'x', tr: 'y' };
  const r = buildResult(placement, run);
  assert.equal(r.areas.sprechen.level, 3);
  assert.equal(r.areas.sprechen.provisional, true);
  assert.equal(r.areas.hoeren.level, null);
});

// ---------- Satzanalyse ----------
test('Automatische Satzanalyse: Verb an Platz 2, Zeit, Richtung', () => {
  const a = autoAnalyze('Morgen gehe ich zum Arzt.');
  assert.deepEqual(a.map((x) => x.r), ['wann', 'verb', 'wer', 'wohin']);
  const b = autoAnalyze('Ich habe gestern Brot gekauft.');
  assert.equal(b[b.length - 1].r, 'verb2');
});

// ---------- Inhalte ----------
test('Inhalte: Wörterbuch eindeutig und vollständig', () => {
  const ids = new Set();
  for (const e of dictEntries) {
    assert.ok(!ids.has(e.id), `doppelt: ${e.id}`);
    ids.add(e.id);
    assert.ok(e.de && e.tr && e.pos, `unvollständig: ${e.id}`);
    if (e.pos === 'n') assert.ok(['m', 'f', 'n', 'pl'].includes(e.g), `Genus fehlt: ${e.id}`);
    if (e.vf) for (const p of ['ich', 'du', 'er', 'wir', 'ihr', 'sie']) assert.ok(e.vf[p], `${e.id}: Form ${p} fehlt`);
  }
});

function checkEx(ex, where) {
  if (ex.type === 'choice' || ex.type === 'listen') {
    assert.ok(Array.isArray(ex.opts) && ex.a >= 0 && ex.a < ex.opts.length, `${where}: Antwortindex`);
    assert.equal(new Set(ex.opts).size, ex.opts.length, `${where}: doppelte Optionen`);
  }
  if (ex.type === 'listen' || ex.type === 'dictation' || ex.type === 'speak') assert.ok(ex.say, `${where}: say fehlt`);
  if (ex.type === 'order') {
    const a = words(ex.a).map((w) => w.toLowerCase()).sort().join(' ');
    const w = ex.words.flatMap((x) => words(x)).map((x) => x.toLowerCase()).sort().join(' ');
    assert.equal(a, w, `${where}: Wörter passen nicht zur Lösung`);
  }
  if (ex.type === 'type' || ex.type === 'dictation') assert.ok(ex.a && (Array.isArray(ex.a) ? ex.a.length : true), `${where}: Lösung`);
  if (ex.type === 'match') assert.ok(ex.pairs.length >= 2, `${where}: Paare`);
  if (ex.type === 'free') assert.ok(ex.prompt && ex.mode, `${where}: Aufgabe`);
}

test('Inhalte: alle Lerneinheiten vollständig (10-Schritte-Struktur)', () => {
  const ids = new Set(units.units.map((u) => u.id));
  assert.deepEqual([...ids].sort(), [...units.order].sort());
  for (const u of units.units) {
    for (const k of ['goal', 'goalTr', 'why', 'whyTr', 'words', 'explain', 'examples', 'exercises', 'apply', 'final']) assert.ok(u[k], `${u.id}: ${k} fehlt`);
    for (const w of u.words) assert.ok(dict.get(w), `${u.id}: Wort ${w} fehlt im Wörterbuch`);
    for (const p of u.prereq) assert.ok(units.order.indexOf(p) < units.order.indexOf(u.id), `${u.id}: Voraussetzung ${p} kommt später`);
    assert.ok(u.final.some((x) => x.transfer), `${u.id}: Transferaufgabe fehlt`);
    u.explain.forEach((s) => assert.ok(s.text && s.textTr, `${u.id}: Erklärung ohne Türkisch`));
    [...u.exercises, u.apply, ...u.final].forEach((ex, i) => checkEx(ex, `${u.id}#${i}`));
    for (const p of u.patterns) if (p.opts) assert.ok(p.opts.includes(p.a), `${u.id}: Muster ${p.id}`);
  }
});

test('Inhalte: Einstufung – jede Stufe 1–5 in jedem Bereich', () => {
  for (const id of placement.order) {
    const a = placement.areas[id];
    const lv = new Set(a.items.map((x) => x.level));
    for (let L = 1; L <= 5; L++) assert.ok(lv.has(L), `${id}: Stufe ${L} fehlt`);
    a.items.forEach((x, i) => checkEx(x.ex, `${id}#${i}`));
    a.items.filter((x) => x.unit).forEach((x) => assert.ok(units.units.some((u) => u.id === x.unit), `${id}: Einheit ${x.unit}`));
  }
});

test('Inhalte: Gespräche – alle Wege führen zu einem Ende', () => {
  for (const d of dialogues.dialogues) {
    assert.ok(d.nodes[d.start], `${d.id}: Start`);
    for (const [nid, n] of Object.entries(d.nodes)) {
      if (n.end) continue;
      const nexts = n.open ? [n.next] : (n.intents || []).map((i) => i.next);
      assert.ok(nexts.length, `${d.id}.${nid}: kein Weg weiter`);
      for (const nx of nexts) assert.ok(d.nodes[nx], `${d.id}.${nid} → ${nx} fehlt`);
      assert.ok(n.help && n.help.length, `${d.id}.${nid}: Hilfe fehlt`);
      assert.ok(n.helpTr, `${d.id}.${nid}: türkische Hilfe fehlt`);
      if (n.say) assert.ok(n.sayTr, `${d.id}.${nid}: Übersetzung fehlt`);
    }
    // Hilfe-Sätze werden selbst erkannt
    for (const [nid, n] of Object.entries(d.nodes)) {
      if (n.end || n.open) continue;
      const hit = n.help.some((h) => n.intents.some((it) => it.m.every((g) => g.some((k) => (' ' + normSentence(h) + ' ').includes(' ' + k)))));
      assert.ok(hit, `${d.id}.${nid}: Hilfe-Satz wird nicht erkannt`);
    }
  }
});

test('Inhalte: Lesetexte und Schreibaufgaben', () => {
  for (const t of texts.texts) {
    t.lines.forEach((l) => assert.ok(l.de && l.tr, `${t.id}: Zeile ohne Übersetzung`));
    t.questions.forEach((q, i) => checkEx({ type: 'choice', ...q }, `${t.id}#${i}`));
  }
  for (const w of writing.tasks) (w.kind === 'set' ? w.items : [w.ex]).forEach((ex, i) => checkEx(ex, `${w.id}#${i}`));
});

test('Musterantworten der Einheiten lösen selbst keinen Fehleralarm aus', () => {
  for (const u of units.units) {
    for (const ex of [u.apply, ...u.final].filter((x) => x.type === 'free' && x.model)) {
      const r = checkText(ex.model, { mode: ex.mode === 'write' ? 'write' : 'speak', formal: !!ex.formal });
      assert.equal(r.errors.length, 0, `${u.id}: „${ex.model}“ → ${r.errors.map((e) => e.rule)}`);
    }
  }
});

test('Offline-Liste im Service Worker ist vollständig', () => {
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const listed = new Set([...sw.matchAll(/'([\w\-/.]+\.(?:js|json|css|png|html|webmanifest))'/g)].map((m) => m[1]));
  for (const dir of ['js', 'content', 'icons', 'css']) {
    for (const f of fs.readdirSync(path.join(root, dir))) assert.ok(listed.has(`${dir}/${f}`), `${dir}/${f} fehlt in sw.js`);
  }
  for (const f of listed) if (f !== './') assert.ok(fs.existsSync(path.join(root, f)), `${f} existiert nicht`);
});

test('Wörterbuch deckt die Lerninhalte gut ab', () => {
  const all = [];
  for (const u of units.units) {
    u.examples.forEach((x) => all.push(...words(x.de)));
    u.explain.forEach((s) => (s.de || []).forEach((x) => all.push(...words(x.de))));
  }
  const known = all.filter((w) => /^[0-9]/.test(w) || dict.lookup(w));
  const ratio = known.length / all.length;
  console.log(`   Abdeckung Wörterbuch in Beispielsätzen: ${(ratio * 100).toFixed(1)} %`);
  assert.ok(ratio > 0.85, `nur ${(ratio * 100).toFixed(1)} %`);
});

test('Kein Fehlalarm bei Zustand mit „sein“ (ist geöffnet / ist bezahlt)', () => {
  for (const s of ['Wann ist die Post geöffnet?', 'Die Rechnung ist bezahlt.', 'Die Karte ist gesperrt.', 'Heute ist die Bank geschlossen.']) {
    assert.equal(checkText(s, { mode: 'speak' }).errors.length, 0, s);
  }
});

test('„seit gestern“ + Präsens ist richtig', () => {
  assert.equal(checkText('Mein Zahn tut seit gestern weh.', { mode: 'speak' }).errors.length, 0);
  assert.equal(checkText('Ich habe seit gestern Fieber.', { mode: 'speak' }).errors.length, 0);
});

test('Mit „und“ verbundene Sätze werden einzeln geprüft', () => {
  assert.equal(checkText('Dann bin ich nach Hause gegangen und habe gekocht.', { mode: 'speak' }).errors.length, 0);
  assert.equal(checkText('Ich kaufe Brot und Milch.', { mode: 'speak' }).errors.length, 0);
  const r = checkText('Ich koche und dann ich esse.', { mode: 'speak' });
  assert.equal(r.correction, 'Ich koche und dann esse ich.');
});

test('Modalverb + trennbares Verb in Grundform ist richtig', () => {
  assert.equal(checkText('Heute muss ich einkaufen.', { mode: 'speak' }).errors.length, 0);
  assert.equal(checkText('Ich möchte die Praxis anrufen.', { mode: 'speak' }).errors.length, 0);
  assert.equal(checkText('Ich möchte anrufe.', { mode: 'speak' }).correction, 'Ich möchte anrufen.');
});

test('weil … Verb am Ende wird nicht bemängelt', () => {
  assert.equal(checkText('Ich komme nicht, weil ich arbeiten muss.', { mode: 'write' }).errors.length, 0);
  assert.equal(checkText('Ich bin müde, weil ich viel gearbeitet habe.', { mode: 'write' }).errors.length, 0);
  assert.equal(checkText('Ich komme nicht, weil ich habe Fieber.', { mode: 'write' }).correction, 'Ich komme nicht, weil ich Fieber habe.');
});

test('Keine Fehlalarme in allen korrekten Sätzen der Inhalte', () => {
  const S = new Set();
  for (const x of units.units) {
    x.examples.forEach((e) => S.add(e.de));
    [...x.explain, ...(x.explainAlt || [])].forEach((s) => (s.de || []).forEach((e) => { if (!e.wrong) S.add(e.de); }));
  }
  for (const dl of dialogues.dialogues) for (const n of Object.values(dl.nodes)) { if (n.say && !n.say.startsWith('(')) S.add(n.say); (n.help || []).forEach((h) => S.add(h)); }
  for (const t of texts.texts) t.lines.forEach((l) => S.add(l.de));
  for (const e of dictEntries) if (e.ex) S.add(e.ex);
  const bad = [...S].filter((s) => checkText(s, { mode: 'speak' }).errors.length);
  assert.deepEqual(bad, []);
  assert.equal(checkText('Wie ist Ihr Name?', { mode: 'speak' }).errors.length, 0);
});

test('Briefe: nach „Liebe …,“ klein weiter; Datum und Beträge bleiben erhalten', () => {
  const r = checkText('Liebe Frau Weber,\nich bin am 3. Dezember krank. Ich zahle 84,20 € morgen.', { mode: 'write' });
  assert.ok(!r.errors.some((e) => e.rule === 'cap_start'), r.errors.map((e) => e.rule).join(','));
  const r2 = checkText('Gestern ich habe am 3. Dezember 84,20 € bezahlt.', { mode: 'speak' });
  assert.ok(r2.correction.includes('3. Dezember') && r2.correction.includes('84,20 €'), r2.correction);
});
