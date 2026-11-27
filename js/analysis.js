// analysis.js – Satzanalyse: Welche Rolle hat jedes Satzteil?
// Für Lerninhalte gibt es von Hand geprüfte Analysen. Für beliebige Sätze
// gibt es eine automatische Analyse, die als „automatisch“ gekennzeichnet wird.
import { words } from './text.js';
import { wordInfo } from './errors.js';

export const ROLES = {
  wer: { q: 'Wer?', qtr: 'Kim?', de: 'Wer etwas macht.', tr: 'İşi yapan kişi veya şey.' },
  verb: { q: 'Was macht er/sie?', qtr: 'Ne yapıyor? (fiil)', de: 'Das Verb – was passiert. Im normalen Satz steht es an Platz 2.', tr: 'Fiil – ne olduğu. Normal cümlede 2. yerdedir.' },
  verb2: { q: 'Verb, Teil 2', qtr: 'Fiilin 2. parçası', de: 'Der zweite Teil vom Verb. Er steht ganz am Ende.', tr: 'Fiilin ikinci parçası. En sonda durur.' },
  wann: { q: 'Wann?', qtr: 'Ne zaman?', de: 'Die Zeit.', tr: 'Zaman.' },
  wo: { q: 'Wo?', qtr: 'Nerede?', de: 'Der Ort, an dem etwas ist.', tr: 'Bir şeyin bulunduğu yer.' },
  wohin: { q: 'Wohin?', qtr: 'Nereye?', de: 'Die Richtung: zu welchem Ort.', tr: 'Yön: hangi yere.' },
  woher: { q: 'Woher?', qtr: 'Nereden?', de: 'Von welchem Ort.', tr: 'Hangi yerden.' },
  was: { q: 'Was? Wen?', qtr: 'Neyi? Kimi?', de: 'Damit macht die Person etwas.', tr: 'Kişinin üzerinde iş yaptığı şey veya kişi.' },
  wem: { q: 'Wem?', qtr: 'Kime?', de: 'Für wen oder zu wem.', tr: 'Kime, kimin için.' },
  wie: { q: 'Wie? Womit?', qtr: 'Nasıl? Neyle?', de: 'Wie oder womit etwas passiert.', tr: 'Nasıl veya neyle olduğu.' },
  warum: { q: 'Warum?', qtr: 'Neden?', de: 'Der Grund.', tr: 'Sebep.' },
  frage: { q: 'Fragewort', qtr: 'Soru kelimesi', de: 'Damit beginnt eine Frage.', tr: 'Soru bununla başlar.' },
  nicht: { q: 'Nein-Wort', qtr: 'Olumsuzluk', de: 'Macht den Satz negativ.', tr: 'Cümleyi olumsuz yapar.' },
  bind: { q: 'Verbinder', qtr: 'Bağlaç', de: 'Verbindet zwei Teile.', tr: 'İki parçayı bağlar.' },
  gruss: { q: 'Gruß / Anrede', qtr: 'Selam / hitap', de: 'Begrüßung oder Anrede.', tr: 'Selamlama veya hitap.' },
  info: { q: 'Mehr Info', qtr: 'Ek bilgi', de: 'Weitere Information.', tr: 'Ek bilgi.' },
};

const SUBJ = new Set(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'man']);
const WEM = new Set(['mir', 'dir', 'ihm', 'ihnen', 'uns', 'euch']);
const WEN = new Set(['mich', 'dich', 'ihn']);
const Q = new Set(['wer', 'was', 'wann', 'wo', 'wohin', 'woher', 'wie', 'warum', 'welche', 'welcher', 'welches', 'welchen', 'wieviel']);
const TIME = new Set(['heute', 'morgen', 'gestern', 'jetzt', 'dann', 'danach', 'später', 'bald', 'immer', 'oft', 'manchmal', 'nie', 'zuerst', 'normalerweise', 'abends', 'morgens', 'mittags', 'nachts', 'schon', 'noch', 'wieder', 'vorgestern', 'übermorgen']);
const DAYS = /^(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende|abend|morgen|mittag|nachmittag|vormittag|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)$/i;
const BIND = new Set(['und', 'aber', 'oder', 'weil', 'dass', 'wenn', 'denn']);
const GRUSS = new Set(['hallo', 'tschüss', 'danke', 'bitte', 'guten', 'tag', 'entschuldigung', 'liebe', 'lieber', 'sehr', 'geehrte', 'geehrter', 'ja', 'nein']);
const ARTS = new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'mein', 'meine', 'meinen', 'meinem', 'meiner', 'dein', 'deine', 'deinen', 'ihr', 'ihre', 'ihren', 'ihrem', 'sein', 'seine', 'seinen', 'unser', 'unsere', 'unseren', 'kein', 'keine', 'keinen', 'diese', 'diesen', 'dieser', 'viele', 'zwei', 'drei', 'vier', 'fünf']);

function prepRole(p, next) {
  if (['zum', 'zur', 'nach', 'ins'].includes(p)) return 'wohin';
  if (['im', 'beim', 'bei'].includes(p)) return 'wo';
  if (['aus', 'von', 'vom'].includes(p)) return 'woher';
  if (['mit', 'ohne'].includes(p)) return 'wie';
  if (['seit', 'bis', 'um', 'vor'].includes(p)) return 'wann';
  if (p === 'am') return DAYS.test(next || '') ? 'wann' : 'wo';
  if (['in', 'auf', 'an', 'unter', 'über', 'neben', 'hinter', 'vor'].includes(p)) {
    if (['den', 'die', 'das', 'einen', 'eine', 'ein'].includes(next)) return 'wohin';
    return 'wo';
  }
  if (p === 'für') return 'wem';
  if (p === 'zu') return 'wohin';
  return 'info';
}
const PREPS = new Set(['zum', 'zur', 'nach', 'ins', 'im', 'beim', 'bei', 'aus', 'von', 'vom', 'mit', 'ohne', 'seit', 'bis', 'um', 'am', 'in', 'auf', 'an', 'unter', 'über', 'neben', 'hinter', 'vor', 'für', 'zu']);

/** Automatische Analyse → [{ t: 'Text', r: 'rolle' }] */
export function autoAnalyze(sentence) {
  const ws = words(sentence);
  const l = ws.map((w) => w.toLowerCase());
  const r = new Array(ws.length).fill(null);
  let i = 0;
  // Fragewort
  if (Q.has(l[0])) r[0] = 'frage';
  // Prädikat finden
  let fi = -1;
  for (let k = 0; k < Math.min(ws.length, 8); k++) {
    if (r[k]) continue;
    if (SUBJ.has(l[k]) && k > 0 && fi < 0) continue;
    const inf = wordInfo(l[k]);
    if (inf.finite && !SUBJ.has(l[k])) { fi = k; break; }
  }
  if (fi >= 0) {
    r[fi] = 'verb';
    const fInfo = wordInfo(l[fi]);
    const last = ws.length - 1;
    if (last > fi) {
      const li = wordInfo(l[last]);
      if ((fInfo.modal && li.inf) || (fInfo.aux && li.p2) || fInfo.particles.has(l[last])) r[last] = 'verb2';
    }
  }
  // Präpositionalgruppen
  for (i = 0; i < ws.length; i++) {
    if (r[i]) continue;
    if (PREPS.has(l[i])) {
      const role = prepRole(l[i], l[i + 1]);
      r[i] = role;
      let j = i + 1;
      while (j < ws.length && !r[j] && (ARTS.has(l[j]) || /^[0-9]/.test(ws[j]) || /^[a-zäöü]/.test(ws[j]) && !wordInfo(l[j]).finite && !BIND.has(l[j]) && j - i < 3 && !/^[A-ZÄÖÜ]/.test(ws[j]))) {
        r[j] = role;
        j++;
      }
      if (j < ws.length && !r[j] && /^[A-ZÄÖÜ0-9]/.test(ws[j]) && !SUBJ.has(l[j])) {
        r[j] = role; j++;
        // Namen und Titel zusammenhalten (Dr. Weber, Frau Yılmaz)
        while (j < ws.length && !r[j] && /^[A-ZÄÖÜ]/.test(ws[j]) && !wordInfo(l[j]).finite && !SUBJ.has(l[j])) { r[j] = role; j++; }
      }
      if (role === 'wann' && l[j] === 'uhr') { r[j] = role; j++; }
      i = j - 1;
    }
  }
  for (i = 0; i < ws.length; i++) {
    if (r[i]) continue;
    const w = l[i];
    const possessive = ARTS.has(w) && i + 1 < ws.length && /^[A-ZÄÖÜ]/.test(ws[i + 1]) && !SUBJ.has(l[i + 1]);
    if (possessive) continue; // „Ihr Termin“ = Begleiter + Nomen
    if (SUBJ.has(w)) r[i] = 'wer';
    else if (WEM.has(w)) r[i] = 'wem';
    else if (WEN.has(w)) r[i] = 'was';
    else if (TIME.has(w) || DAYS.test(w) && i > 0 && l[i - 1] === 'am') r[i] = 'wann';
    else if (w === 'nicht' || w === 'kein' || w === 'keine' || w === 'keinen' || w === 'nie') r[i] = 'nicht';
    else if (BIND.has(w)) r[i] = 'bind';
    else if (GRUSS.has(w) && (i === 0 || r[i - 1] === 'gruss')) r[i] = 'gruss';
  }
  // Nomengruppen: Begleiter + Nomen
  for (i = 0; i < ws.length; i++) {
    if (r[i]) continue;
    let j = i;
    while (j < ws.length && !r[j] && ARTS.has(l[j])) j++;
    while (j < ws.length && !r[j] && /^[a-zäöü]/.test(ws[j]) && j > i && !wordInfo(l[j]).finite) j++;
    if (j < ws.length && !r[j] && /^[A-ZÄÖÜ]/.test(ws[j])) {
      const role = fi >= 0 && i < fi && !r.slice(0, i).includes('wer') && !r.includes('wer') ? 'wer' : (r.includes('wer') || fi < i ? 'was' : 'wer');
      for (let k = i; k <= j; k++) r[k] = role;
      i = j;
    }
  }
  for (i = 0; i < ws.length; i++) if (!r[i]) r[i] = 'info';
  // zusammenfassen
  const out = [];
  for (i = 0; i < ws.length; i++) {
    const prev = out[out.length - 1];
    if (prev && prev.r === r[i] && r[i] !== 'verb' && r[i] !== 'verb2') prev.t += ' ' + ws[i];
    else out.push({ t: ws[i], r: r[i] });
  }
  return out;
}

/** Hand-geprüfte Analyse aus dem Inhalt: [["Ich","wer"],["gehe","verb","Notiz"]] */
export function fromParts(parts) {
  return parts.map((p) => ({ t: p[0], r: p[1], note: p[2] || null }));
}
