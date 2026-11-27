// text.js – Text zerlegen, normalisieren und im Wörterbuch nachschlagen.
// Reines Modul ohne DOM-Zugriff (auch in Node testbar).

const MONTHS = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember';
// Zahlen bleiben zusammen (84,20 · 9:30 · 31.12.) – ein Punkt danach bleibt, wenn es ein Datum ist („3. Mai“)
const WORD_SRC = "[0-9]+(?:[.,:][0-9]+)*(?:\\.(?=\\s+(?:[a-zäöü0-9]|" + MONTHS + ")))?|[A-Za-zÄÖÜäöüßÉéÇçĞğİıŞş0-9€]+(?:[-'][A-Za-zÄÖÜäöüß0-9]+)*";

/** Zerlegt Text in Wort- und Nicht-Wort-Teile (Leerzeichen, Satzzeichen). */
export function tokenize(text) {
  const out = [];
  const re = new RegExp(WORD_SRC, 'g');
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ t: text.slice(last, m.index), w: false });
    out.push({ t: m[0], w: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ t: text.slice(last), w: false });
  return out;
}

/** Nur die Wörter eines Textes. */
export function words(text) {
  return String(text || '').match(new RegExp(WORD_SRC, 'g')) || [];
}

/** Ein einzelnes Wort normalisieren (klein, ohne Satzzeichen). */
export function norm(s) {
  return String(s || '').toLowerCase().replace(/[^a-zäöüß0-9€-]/g, '');
}

/** Einen Satz normalisieren (für Vergleiche von Antworten). */
export function normSentence(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[.,!?;:„“"”'’»«()…]/g, ' ')
    .replace(/[–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Ersten Buchstaben groß schreiben. */
export function capFirst(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/** Sätze trennen (an . ! ? und Zeilenumbrüchen). Ohne „Lookbehind“-Regex,
 *  damit es auch auf älteren iPhones (Safari < 16.4) läuft.
 *  Ein Punkt nach einer Zahl (31.12., 1. Mai) oder nach Dr./Nr. trennt nicht. */
export function splitSentences(text) {
  const out = [];
  for (const para of String(text || '').split(/\n+/)) {
    const frags = para.match(/[^.!?]+[.!?]*|[.!?]+/g) || [];
    let buf = '';
    for (let i = 0; i < frags.length; i++) {
      buf += frags[i];
      const t = buf.trim();
      const next = (frags[i + 1] || '').trim();
      const months = /^(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|\d)/;
      if (next && /\b\d{1,2}\.$/.test(t) && months.test(next)) continue; // 3. Dezember, 31.12.2026
      if (next && /\d\.$/.test(t) && /^[a-zäöü]/.test(next)) continue; // bis zum 31.12. gültig
      if (next && /\b(Dr|Nr|Str|Fr|Hr|ca|bzw|usw|z\.B)\.$/.test(t)) continue; // Dr. Weber
      if (t) out.push(t);
      buf = '';
    }
    if (buf.trim()) out.push(buf.trim());
  }
  return out;
}

/** Levenshtein-Abstand (für tolerante Rechtschreibprüfung). */
export function distance(a, b) {
  a = String(a); b = String(b);
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

export const PERSONS = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];

/** Wörterbuch mit Index über alle Wortformen. */
export class Dictionary {
  constructor(entries) {
    this.entries = entries || [];
    this.byId = new Map();
    this.index = new Map();
    for (const e of this.entries) {
      this.byId.set(e.id, e);
      const keys = new Set();
      keys.add(norm(e.de));
      if (e.pl) keys.add(norm(e.pl));
      (e.forms || []).forEach((f) => keys.add(norm(f)));
      if (e.vf) {
        for (const p of PERSONS) {
          if (e.vf[p]) keys.add(norm(e.vf[p].split(' ')[0]));
        }
        if (e.vf.p2) keys.add(norm(e.vf.p2));
        if (e.vf.prt) Object.values(e.vf.prt).forEach((f) => keys.add(norm(f)));
      }
      // Mehrwort-Ausdrücke nur über ihren vollen Text, nicht pro Wort
      for (const k of keys) {
        if (!k || k.includes(' ')) continue;
        if (!this.index.has(k)) this.index.set(k, []);
        this.index.get(k).push(e);
      }
    }
  }

  get(id) {
    return this.byId.get(id) || null;
  }

  /** Alle Einträge zu einer Form. */
  all(token) {
    return this.index.get(norm(token)) || [];
  }

  /** Bester Eintrag zu einem Wort im Text. */
  lookup(token, sentenceStart = false) {
    const list = this.all(token);
    if (!list.length) return null;
    if (list.length === 1) return list[0];
    const cap = /^[A-ZÄÖÜ]/.test(token);
    if (cap && !sentenceStart) {
      const n = list.find((e) => e.pos === 'n');
      if (n) return n;
    }
    if (!cap) {
      const nn = list.find((e) => e.pos !== 'n');
      if (nn) return nn;
    }
    // exakte Grundform bevorzugen
    const exact = list.find((e) => norm(e.de) === norm(token));
    return exact || list[0];
  }

  /** Sind alle Einträge zu diesem Wort Nomen? (für Groß-/Kleinschreibung) */
  onlyNoun(token) {
    const list = this.all(token);
    return list.length > 0 && list.every((e) => e.pos === 'n');
  }
}
