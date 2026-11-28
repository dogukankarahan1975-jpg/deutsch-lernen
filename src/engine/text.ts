// Text-Hilfen: Markierungen entfernen, Wörter zerlegen, Antworten vergleichen.

/** Entfernt Hervorhebungs-Klammern {…} aus deutschem Text. */
export function stripMarks(s: string): string {
  return s.replace(/[{}]/g, '');
}

/** Zerlegt deutschen Text in Teile: normale Teile und hervorgehobene Teile. */
export function splitMarks(s: string): { text: string; mark: boolean }[] {
  const out: { text: string; mark: boolean }[] = [];
  const re = /\{([^}]*)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index), mark: false });
    out.push({ text: m[1], mark: true });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last), mark: false });
  return out;
}

const PUNCT = /[.,!?;:„“”"«»()…–—→←↔·]/g;

/** Wörter eines deutschen Textes (klein geschrieben, ohne Satzzeichen) – für die Inhaltsprüfung. */
export function wordTokens(s: string): string[] {
  return stripMarks(s)
    .replace(/_{2,}/g, ' ')
    .replace(PUNCT, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^['’-]+|['’-]+$/g, '').toLowerCase())
    .filter((t) => t && !/^\d+([.,:]\d+)?$/.test(t) && !/^[+\-=×÷/%€]+$/.test(t));
}

/** Satz → Bausteine für Ordnungsaufgaben (Satzzeichen am Ende wird abgetrennt). */
export function orderTiles(sentence: string): { tiles: string[]; end: string } {
  const clean = stripMarks(sentence).trim();
  const m = clean.match(/^(.*?)([.!?]+)$/);
  const body = m ? m[1] : clean;
  const end = m ? m[2] : '';
  return { tiles: body.split(/\s+/).filter(Boolean), end };
}

/** Normalisiert für den Vergleich von Ordnungsaufgaben. */
export function normSentence(s: string): string {
  return stripMarks(s).replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').trim();
}

/** Normalisiert eine getippte Antwort. Gibt auch zurück, ob nur Groß/Klein oder Umlaute abweichen. */
export function compareTyped(given: string, expected: string): 'exact' | 'case' | 'umlaut' | 'wrong' {
  const g = given.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
  const e = expected.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
  if (g === e) return 'exact';
  if (g.toLowerCase() === e.toLowerCase()) return 'case';
  const um = (x: string) =>
    x
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss');
  if (um(g) === um(e)) return 'umlaut';
  return 'wrong';
}

/** Teilt eine türkische/deutsche Bedeutung in Varianten ("iyi günler / merhaba" → ["iyi günler","merhaba"]). */
export function meaningParts(s: string): string[] {
  return s
    .toLocaleLowerCase('tr')
    .replace(/\([^)]*\)/g, ' ')
    .split(/[\/;,]/)
    .map((p) => p.replace(/[.!?]/g, '').trim())
    .filter(Boolean);
}

/** Überschneiden sich zwei Bedeutungen (dann taugen sie nicht als Ablenker)? */
export function meaningsOverlap(a: string, b: string): boolean {
  const pa = meaningParts(a);
  const pb = meaningParts(b);
  for (const x of pa) {
    for (const y of pb) {
      if (x === y) return true;
      const wx = ` ${x} `;
      const wy = ` ${y} `;
      if (wx.includes(wy) || wy.includes(wx)) return true;
    }
  }
  return false;
}
