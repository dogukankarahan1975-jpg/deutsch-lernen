// Qualitätsprüfung aller Lerninhalte.
// Wichtigste Regel: Keine Aufgabe darf deutsche Wörter verwenden, die bis dahin noch nicht eingeführt wurden.
import { describe, expect, it } from 'vitest';
import type { Exercise, Lesson, Opt } from '../src/content/types';
import { isReady } from '../src/content/types';
import { allEntries, chapterById, entryById, levels, readyIndex, readyLessons, skillById, topicById, wordById, wordsUpTo } from '../src/content';
import { meaningsOverlap, orderTiles, wordTokens, stripMarks } from '../src/engine/text';
import { buildLessonPlan, countExercises } from '../src/engine/lessonPlan';

/** Eigennamen, die überall vorkommen dürfen (Personen, Städte). */
export const NAMES = new Set(
  [
    'Ayşe', 'Ali', 'Mehmet', 'Fatma', 'Emre', 'Elif', 'Zeynep', 'Murat', 'Hasan', 'Leyla', 'Can', 'Deniz', 'Selin', 'Yusuf', 'Hatice', 'Ahmet',
    'Anna', 'Peter', 'Maria', 'Tom', 'Lisa', 'Paul', 'Lena', 'Max', 'Sophie', 'Jonas', 'Klaus', 'Sabine', 'Thomas', 'Julia', 'Eva', 'Ben',
    'Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Wagner', 'Becker', 'Koch', 'Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Öztürk', 'Aydın',
    'Berlin', 'Köln', 'Hamburg', 'München', 'Frankfurt', 'Stuttgart', 'Bremen', 'Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa', 'Dortmund',
    'Goethestraße', 'Hauptstraße', 'Bahnhofstraße', 'Schillerstraße', 'Gartenstraße', 'Lindenstraße',
  ].map((n) => n.toLowerCase()),
);

/** Zusammengesetzte Zahlen (21–99) gelten als bekannt, sobald die Zahlen-Lektion bis 100 gelernt ist. */
const NUMBER_COMPOUND = /^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/;

/** Deutsche Wörter, die in türkischen Aufgabenstellungen nicht vorkommen sollen. */
const GERMAN_INSTRUCTIONS = /\b(wähle|ordne|welche[rs]?|schreib|lies|richtig|falsch|antwort|frage|übung|klicke|tippe)\b/i;

interface GermanText {
  where: string;
  text: string;
}

function optTexts(opts: Opt[], where: string): GermanText[] {
  return opts.filter((o) => o.de).map((o, i) => ({ where: `${where}.opt${i}`, text: o.de! }));
}

/** Alle deutschen Texte einer Aufgabe. */
function exerciseGerman(e: Exercise): GermanText[] {
  const out: GermanText[] = [];
  const w = e.id;
  switch (e.kind) {
    case 'choice':
      if (e.de) out.push({ where: `${w}.de`, text: e.de });
      out.push(...optTexts(e.opts, w));
      e.ctx?.text?.forEach((t, i) => out.push({ where: `${w}.ctx${i}`, text: t }));
      e.ctx?.dialog?.forEach((d, i) => out.push({ where: `${w}.dlg${i}`, text: d.de }));
      break;
    case 'tf':
      out.push({ where: `${w}.de`, text: e.de });
      e.ctx?.text?.forEach((t, i) => out.push({ where: `${w}.ctx${i}`, text: t }));
      e.ctx?.dialog?.forEach((d, i) => out.push({ where: `${w}.dlg${i}`, text: d.de }));
      break;
    case 'match':
      e.pairs.forEach((p, i) => {
        if (p.l.de) out.push({ where: `${w}.l${i}`, text: p.l.de });
        if (p.r.de) out.push({ where: `${w}.r${i}`, text: p.r.de });
      });
      break;
    case 'order':
      out.push({ where: `${w}.de`, text: e.de });
      e.alt?.forEach((a, i) => out.push({ where: `${w}.alt${i}`, text: a }));
      e.extra?.forEach((a, i) => out.push({ where: `${w}.extra${i}`, text: a }));
      break;
    case 'error':
      out.push({ where: `${w}.fix`, text: e.fix });
      // Der falsche Satz enthält absichtlich eine falsche Form – nur die übrigen Wörter prüfen.
      out.push({ where: `${w}.de`, text: e.de.split(' ').filter((_, i) => i !== e.wrong).join(' ') });
      break;
    case 'spell':
      out.push({ where: `${w}.word`, text: e.word });
      break;
    case 'type':
      if (e.de) out.push({ where: `${w}.de`, text: e.de });
      e.answers.forEach((a, i) => out.push({ where: `${w}.ans${i}`, text: a }));
      break;
  }
  return out;
}

function lessonGerman(l: Lesson): GermanText[] {
  const out: GermanText[] = [];
  l.words.forEach((w) => {
    if (w.ex) out.push({ where: `word:${w.id}.ex`, text: w.ex.de });
  });
  l.explain.forEach((s, i) => {
    s.examples?.forEach((e, j) => out.push({ where: `explain${i}.ex${j}`, text: e.de }));
    s.pairs?.forEach((p, j) => out.push({ where: `explain${i}.pair${j}`, text: p.de }));
    s.letters?.forEach((p, j) => p.ex && out.push({ where: `explain${i}.letter${j}`, text: p.ex }));
    s.table?.rows.forEach((r, j) => s.table!.deCols?.forEach((c) => out.push({ where: `explain${i}.table${j}`, text: r[c] })));
    // `deutsch` in türkischem Text
    [...(s.text ?? []), s.tip ?? '', s.warn ?? '', s.title].forEach((t, j) => {
      for (const m of t.matchAll(/`([^`]+)`/g)) out.push({ where: `explain${i}.inline${j}`, text: m[1] });
    });
  });
  [...l.practice, ...l.review, ...l.test].forEach((e) => out.push(...exerciseGerman(e)));
  return out;
}

/** Bekannte Wörter bis einschließlich Lektion i. */
function knownUpTo(i: number): Set<string> {
  const known = new Set<string>(NAMES);
  for (let k = 0; k <= i; k++) {
    const l = readyLessons[k];
    const lvl = entryById.get(l.id)!.levelIndex;
    for (const w of l.words) {
      wordTokens(w.de).forEach((t) => known.add(t));
      if (w.art) known.add(w.art);
      w.forms?.forEach((f) => wordTokens(f).forEach((t) => known.add(t)));
      if (lvl >= 1 && w.pl && w.pl !== '-') wordTokens(w.pl).forEach((t) => known.add(t));
    }
    l.known?.forEach((f) => wordTokens(f).forEach((t) => known.add(t)));
  }
  return known;
}

describe('Kursstruktur', () => {
  it('hat 6 Stufen von Başlangıç bis B2', () => {
    expect(levels.map((l) => l.code)).toEqual(['Başlangıç', 'A1', 'A2', 'B1', 'B1+', 'B2']);
  });

  it('hat eindeutige IDs', () => {
    const ids = allEntries.map((e) => e.entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    const chapterIds = levels.flatMap((l) => l.chapters.map((c) => c.id));
    expect(new Set(chapterIds).size).toBe(chapterIds.length);
    expect(chapterById.size).toBe(chapterIds.length);
    const topicIds = levels.flatMap((l) => l.chapters.flatMap((c) => c.topics.map((t) => t.id)));
    expect(new Set(topicIds).size).toBe(topicIds.length);
    expect(topicById.size).toBe(topicIds.length);
    const wordIds = readyLessons.flatMap((l) => l.words.map((w) => w.id));
    const dupW = wordIds.filter((x, i) => wordIds.indexOf(x) !== i);
    expect(dupW).toEqual([]);
    const exIds = readyLessons.flatMap((l) => [...l.practice, ...l.review, ...l.test].map((e) => e.id));
    expect(new Set(exIds).size).toBe(exIds.length);
    const skillIds = readyLessons.flatMap((l) => l.skills.map((s) => s.id));
    expect(new Set(skillIds).size).toBe(skillIds.length);
  });

  it('jede Stufe hat Kapitel, jedes Kapitel Unterkapitel mit Lektionen', () => {
    for (const lv of levels) {
      expect(lv.chapters.length, lv.id).toBeGreaterThan(0);
      for (const ch of lv.chapters) {
        expect(ch.topics.length, ch.id).toBeGreaterThan(0);
        for (const t of ch.topics) expect(t.lessons.length, t.id).toBeGreaterThan(0);
      }
    }
  });

  it('die ersten beiden Stufen enthalten fertige Lektionen', () => {
    const lv0 = allEntries.filter((e) => e.levelIndex === 0);
    expect(lv0.every((e) => isReady(e.entry))).toBe(true);
    expect(allEntries.filter((e) => e.levelIndex === 1 && isReady(e.entry)).length).toBeGreaterThan(0);
  });
});

describe('Lektionen', () => {
  for (const l of readyLessons) {
    describe(l.id, () => {
      it('ist vollständig aufgebaut', () => {
        expect(l.title.trim()).not.toBe('');
        expect(l.goal.trim()).not.toBe('');
        expect(l.intro.length).toBeGreaterThan(0);
        expect(l.skills.length).toBeGreaterThan(0);
        expect(l.explain.length).toBeGreaterThan(0);
        expect(l.summary.length).toBeGreaterThan(0);
        expect(l.words.length).toBeLessThanOrEqual(12);
        expect(l.test.length, 'Testpool').toBeGreaterThanOrEqual(4);
        expect(l.review.length, 'Wiederholung').toBeGreaterThanOrEqual(2);
      });

      it('hat gültige Aufgaben', () => {
        const idx = readyIndex.get(l.id)!;
        const knownWords = new Set(wordsUpTo(l.id).map((w) => w.id));
        const knownSkills = new Set(readyLessons.slice(0, idx + 1).flatMap((x) => x.skills.map((s) => s.id)));
        for (const e of [...l.practice, ...l.review, ...l.test]) {
          const tag = `${l.id}/${e.id}`;
          expect(e.tests.length, tag).toBeGreaterThan(0);
          for (const t of e.tests) {
            if (t.startsWith('w:')) expect(knownWords.has(t.slice(2)), `${tag} testet unbekanntes Wort ${t}`).toBe(true);
            else if (t.startsWith('s:')) expect(knownSkills.has(t.slice(2)) && skillById.has(t.slice(2)), `${tag} testet unbekannte Fähigkeit ${t}`).toBe(true);
            else throw new Error(`${tag}: ungültiges Element ${t}`);
          }
          if ('q' in e) {
            expect(e.q.trim(), tag).not.toBe('');
            expect(GERMAN_INSTRUCTIONS.test(e.q), `${tag}: Aufgabenstellung muss türkisch sein: ${e.q}`).toBe(false);
          }
          switch (e.kind) {
            case 'choice': {
              expect(e.opts.length, tag).toBeGreaterThanOrEqual(2);
              expect(e.a, tag).toBeGreaterThanOrEqual(0);
              expect(e.a, tag).toBeLessThan(e.opts.length);
              const keys = e.opts.map((o) => JSON.stringify(o));
              expect(new Set(keys).size, `${tag}: doppelte Optionen`).toBe(keys.length);
              e.opts.forEach((o) => expect(Boolean(o.de || o.tr || o.em || o.sw), tag).toBe(true));
              if (e.de?.includes('___')) expect(e.opts[e.a].de ?? e.opts[e.a].tr, tag).toBeTruthy();
              break;
            }
            case 'match': {
              expect(e.pairs.length, tag).toBeGreaterThanOrEqual(2);
              const ls = e.pairs.map((p) => JSON.stringify(p.l));
              const rs = e.pairs.map((p) => JSON.stringify(p.r));
              expect(new Set(ls).size, tag).toBe(ls.length);
              expect(new Set(rs).size, tag).toBe(rs.length);
              break;
            }
            case 'order': {
              const { tiles } = orderTiles(e.de);
              expect(tiles.length, tag).toBeGreaterThanOrEqual(2);
              for (const alt of e.alt ?? []) {
                expect([...orderTiles(alt).tiles].sort(), `${tag}: alt hat andere Bausteine`).toEqual([...tiles].sort());
              }
              break;
            }
            case 'error': {
              const toks = e.de.split(' ');
              expect(e.wrong, tag).toBeGreaterThanOrEqual(0);
              expect(e.wrong, tag).toBeLessThan(toks.length);
              expect(stripMarks(toks[e.wrong]).replace(/[.,!?]/g, ''), tag).not.toBe(e.fix);
              break;
            }
            case 'tf':
              expect(e.de.trim(), tag).not.toBe('');
              break;
            case 'spell':
              expect(e.word.length, tag).toBeGreaterThan(1);
              break;
            case 'type':
              expect(e.answers.length, tag).toBeGreaterThan(0);
              break;
          }
        }
      });

      it('verwendet nur bekannte deutsche Wörter', () => {
        const idx = readyIndex.get(l.id)!;
        const known = knownUpTo(idx);
        const unknown: string[] = [];
        const numbersKnown = idx >= (readyIndex.get('b-sayi4') ?? Infinity);
        for (const g of lessonGerman(l)) {
          for (const t of wordTokens(g.text)) {
            if (known.has(t) || (numbersKnown && NUMBER_COMPOUND.test(t))) continue;
            unknown.push(`${t}  (${g.where}: "${g.text}")`);
          }
        }
        expect(unknown, `Unbekannte Wörter in ${l.id}`).toEqual([]);
      });

      it('Wörter haben vollständige Angaben', () => {
        for (const w of l.words) {
          expect(w.tr.trim(), w.id).not.toBe('');
          if (w.pos === 'noun') expect(w.art, `${w.id} braucht einen Artikel`).toBeTruthy();
          if (entryById.get(l.id)!.levelIndex === 0) expect(w.ok, `${w.id} braucht Okunuş`).toBeTruthy();
        }
      });

      it('ergibt einen vollständigen Ablauf mit genug Übungen', () => {
        for (const seed of [1, 42, 99999]) {
          const plan = buildLessonPlan(l, seed);
          const n = countExercises(plan);
          expect(n, `${l.id}: Anzahl Übungen`).toBeGreaterThanOrEqual(15);
          const final = plan.steps[plan.finalStep];
          expect(final.t).toBe('block');
          if (final.t === 'block') expect(final.ex.length).toBeGreaterThanOrEqual(5);
          // Keine doppelten IDs in einem Block
          for (const s of plan.steps) {
            if (s.t !== 'block') continue;
            const ids = s.ex.map((e) => e.id);
            expect(new Set(ids).size, `${l.id}: doppelte Aufgabe im Block`).toBe(ids.length);
            for (const e of s.ex) {
              if (e.kind === 'choice') {
                const keys = e.opts.map((o) => JSON.stringify(o));
                expect(new Set(keys).size, `${l.id}/${e.id}: doppelte Optionen`).toBe(keys.length);
              }
            }
          }
          // Erzeugte Aufgaben verwenden nur Wörter bis zu dieser Lektion.
          const allowed = new Set(wordsUpTo(l.id).map((w) => w.id));
          for (const s of plan.steps) {
            if (s.t !== 'block') continue;
            for (const e of s.ex) for (const t of e.tests) if (t.startsWith('w:')) expect(allowed.has(t.slice(2)), `${l.id}: ${t}`).toBe(true);
          }
        }
      });
    });
  }
});

describe('Wörter', () => {
  it('Wort-IDs sind eindeutig über alle Lektionen', () => {
    expect(wordById.size).toBe(readyLessons.reduce((n, l) => n + l.words.length, 0));
  });

  it('kein Wort wird zweimal mit derselben Bedeutung eingeführt', () => {
    const byDe = new Map<string, { id: string; tr: string }[]>();
    for (const l of readyLessons)
      for (const w of l.words) {
        const key = `${w.art ?? ''} ${w.de}`.toLowerCase();
        byDe.set(key, [...(byDe.get(key) ?? []), { id: w.id, tr: w.tr }]);
      }
    const dups: string[] = [];
    for (const [key, ws] of byDe)
      for (let i = 0; i < ws.length; i++)
        for (let j = i + 1; j < ws.length; j++) if (meaningsOverlap(ws[i].tr, ws[j].tr)) dups.push(`${key}: ${ws[i].id} / ${ws[j].id}`);
    expect(dups).toEqual([]);
  });

  it('jedes Bild (Emoji) gehört zu genau einem Wort', () => {
    const byEm = new Map<string, string[]>();
    for (const l of readyLessons) for (const w of l.words) if (w.em) byEm.set(w.em, [...(byEm.get(w.em) ?? []), w.id]);
    const dups = [...byEm.entries()].filter(([, ids]) => ids.length > 1).map(([em, ids]) => `${em} ${ids.join(', ')}`);
    expect(dups).toEqual([]);
  });
});

// Struktur nach Forschungsergebnissen (siehe docs/CURRICULUM.md, „Forschungsgrundlage“)
describe('Aufbau', () => {
  // Gegensätze und Fast-Synonyme ohne gemeinsame Wortbildung stören sich, wenn beide neu sind (Tinkham 1993; Waring 1997;
  // Nation 2000). In einer Wortschatzlektion soll höchstens eines davon neu sein. Wortfamilien (Lüge/lügen), weibliche
  // Formen und durchsichtige Bildungen (treu/untreu, einsteigen/aussteigen) bleiben bewusst zusammen.
  const PAIRS = `voll leer|schwer leicht|einfach schwierig|schwer schwierig|leicht einfach|dick dünn|interessant langweilig|fleißig faul|toll super|sauber schmutzig|geöffnet geschlossen|warm kühl|öffnen schließen|öffnen aufmachen|schließen zumachen|etwas nichts|alles nichts|jemand niemand|viel wenig|sache ding|männlich weiblich|vorne hinten|draußen drinnen|absender empfänger|ziehen drücken|drücken schieben|füllen leeren|erlauben verbieten|starten landen|nass trocken|hitze kälte|schwitzen frieren|norden süden|osten westen|nördlich südlich|östlich westlich|bestehen durchfallen|speichern löschen|wütend sauer|wütend böse|sauer böse|weich hart|breit schmal|herstellen produzieren|herstellung produktion|verlangen fordern|ehrenamtlich freiwillig|sieg niederlage|sieger verlierer|situation zustand|situation fall|zustand fall|service dienstleistung|einnahmen ausgaben|mehrheit minderheit|öffentlich privat|sicherheit gefahr|betreuen versorgen|entfernung abstand|wirkung einfluss|buchung reservierung|fade geschmacklos|vorübergehend dauerhaft|beschränken einschränken|sparsam verschwenderisch|möglicherweise eventuell|mittelpunkt schwerpunkt|verfahren vorgang|wettbewerb konkurrenz|insolvenz pleite|sucht abhängigkeit|anerkennen schätzen|empfindlich sensibel|täter opfer|verfassung grundgesetz|glaubwürdig seriös|ausstrahlen übertragen|armut reichtum|beleg beweis|fazit schlussfolgerung|konsequenz auswirkung|grundsätzlich insgesamt|bedeutend erheblich|pauschalreise rundreise`
    .split('|')
    .map((p) => p.split(' '));

  it('keine Wortschatzlektion führt ein Gegensatzpaar oder Fast-Synonyme gleichzeitig ein', () => {
    const hits: string[] = [];
    for (const l of readyLessons.filter((x) => x.id.includes('-k-'))) {
      const ws = l.words.map((w) => w.de.toLowerCase().replace(/^sich /, ''));
      for (const [a, b] of PAIRS) if (ws.includes(a) && ws.includes(b)) hits.push(`${l.id}: ${a} / ${b}`);
    }
    expect(hits).toEqual([]);
  });

  it('Wortschatz- und Grammatiklektionen wechseln sich ab (kein langer Wortblock)', () => {
    // Verteiltes, abwechselndes Lernen (Spacing, Interleaving). B2 hat pro Kapitel nur 2–3 Grammatiklektionen.
    const long: string[] = [];
    for (const lv of levels)
      for (const ch of lv.chapters) {
        const seq = ch.topics.flatMap((t) => t.lessons.filter(isReady).map((l) => (l.id.includes('-k-') ? 'K' : 'G'))).join('');
        const max = Math.max(0, ...(seq.match(/K+/g) ?? []).map((r) => r.length));
        if (max > (lv.code === 'B2' ? 7 : 4)) long.push(`${ch.id}: ${seq}`);
        if (seq.startsWith('K')) long.push(`${ch.id} beginnt mit einer Wortlektion`);
      }
    expect(long).toEqual([]);
  });

  it('A1: Satzklammer (Modalverben) vor der Inversion (Verb an Position 2)', () => {
    // Erwerbsreihenfolge im Deutschen als Zweitsprache: SEP vor INV (Clahsen, Meisel & Pienemann 1983; Pienemann 1998).
    const pos = (id: string) => readyIndex.get(id)!;
    expect(pos('a1-satzklammer')).toBeLessThan(pos('a1-satzbau'));
    expect(pos('a1-koennen')).toBeLessThan(pos('a1-satzbau'));
  });

  it('Başlangıç: Grundlegende Leseregeln direkt nach den ersten Wörtern', () => {
    const basla = levels[0].chapters.map((c) => c.id);
    expect(basla.indexOf('b-oku1')).toBe(basla.indexOf('b2') + 1);
  });
});
