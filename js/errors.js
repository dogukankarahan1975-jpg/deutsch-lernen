// errors.js – Regelbasierte Fehlererkennung für typische Lernerfehler
// (besonders bei Türkisch als Erstsprache) und die Fehlerdatenbank.
// Reines Modul ohne DOM. Es erkennt NUR die hier beschriebenen Muster –
// es ist keine allgemeine Grammatikprüfung.

import { words, norm, normSentence, capFirst, splitSentences, PERSONS } from './text.js';

const DAY = 86400000;

// ---------- Kategorien (für Anzeige, Fortschritt und Lehrplan) ----------
export const CATEGORIES = {
  wortstellung: { de: 'Wo steht das Verb?', tr: 'Fiil nerede durur?', unit: 'verb-platz-2' },
  vergangenheit: { de: 'Über gestern sprechen', tr: 'Geçmişi anlatmak', unit: 'perfekt' },
  satzklammer: { de: 'Verb mit zwei Teilen', tr: 'İki parçalı fiil', unit: 'perfekt' },
  modalverb: { de: 'möchte / kann / muss + Verb', tr: 'möchte / kann / muss + fiil', unit: 'modalverben' },
  verbform: { de: 'Verbform (ich gehe, du gehst)', tr: 'Fiil çekimi (ich gehe, du gehst)', unit: 'verbformen' },
  praeposition: { de: 'Wohin? Wo? (zum, zur, im …)', tr: 'Nereye? Nerede? (zum, zur, im …)', unit: 'wo-wohin' },
  artikel_praep: { de: 'der/die/das nach mit, bei, zu', tr: 'mit, bei, zu sonrası artikel', unit: 'wo-wohin' },
  artikel: { de: 'der, die, das', tr: 'der, die, das (artikel)', unit: 'artikel' },
  verneinung: { de: 'nicht oder kein', tr: 'nicht mi kein mi', unit: 'verneinung' },
  trennbar: { de: 'Verben mit zwei Teilen (anrufen)', tr: 'Ayrılan fiiller (anrufen)', unit: 'trennbare-verben' },
  nebensatz: { de: 'Sätze mit weil / dass', tr: 'weil / dass cümleleri', unit: 'weil-dass' },
  rechtschreibung: { de: 'Schreiben: groß und klein', tr: 'Yazım: büyük ve küçük harf', unit: 'laute' },
  hoeflichkeit: { de: 'Sie oder du', tr: 'Sie mi, du mu', unit: 'arzt' },
};

// ---------- Regeln mit Erklärungen ----------
export const RULES = {
  v2: {
    cat: 'wortstellung', sev: 'orange',
    de: 'Im deutschen Satz steht das Verb an Platz 2. Steht am Anfang ein Wort wie „gestern“ oder „morgen“, kommt direkt danach das Verb – und erst dann „ich“.',
    tr: 'Almancada çekimli fiil cümlenin 2. yerindedir. Cümle „gestern/morgen“ gibi bir kelimeyle başlarsa hemen ardından fiil gelir, sonra „ich“.',
  },
  vfinal: {
    cat: 'wortstellung', sev: 'orange',
    de: 'Im Türkischen steht das Verb am Ende. Im deutschen Satz steht es an Platz 2: „Ich gehe morgen zum Arzt.“',
    tr: 'Türkçede fiil sondadır. Almanca normal cümlede fiil 2. yerdedir: „Ich gehe morgen zum Arzt.“',
  },
  tense: {
    cat: 'vergangenheit', sev: 'orange',
    de: 'Wenn du über gestern erzählst, benutzt du die Vergangenheit: „ich bin … gegangen“, „ich habe … gemacht“. Bei „sein“ und „haben“ sagt man meist „ich war“, „ich hatte“.',
    tr: 'Dünü anlatırken geçmiş zaman kullanılır: „ich bin … gegangen“ (gittim), „ich habe … gemacht“ (yaptım). „sein/haben“ için genelde „ich war“ (idim), „ich hatte“ (vardı) denir.',
  },
  aux: {
    cat: 'vergangenheit', sev: 'gruen',
    de: 'Bei Bewegung (gehen, fahren, kommen) sagt man „ich bin … gegangen“. Bei den meisten anderen Verben „ich habe … gemacht“.',
    tr: 'Hareket fiillerinde (gehen, fahren, kommen) „bin“ kullanılır: „ich bin gegangen“. Çoğu diğer fiilde „habe“: „ich habe gemacht“.',
  },
  klammer_perfekt: {
    cat: 'satzklammer', sev: 'gruen',
    de: 'Das Verb hat hier zwei Teile: Teil 1 („habe“ oder „bin“) steht an Platz 2, Teil 2 („gegangen“, „gemacht“) ganz am Ende.',
    tr: 'Fiil burada iki parçalı: 1. parça („habe/bin“) 2. yerde, 2. parça („gegangen/gemacht“) en sonda.',
  },
  modal_form: {
    cat: 'modalverb', sev: 'orange',
    de: 'Nach „möchte“, „kann“ oder „muss“ kommt das zweite Verb in der Grundform (gehen, machen) – und zwar ans Ende.',
    tr: '„möchte, kann, muss“tan sonra ikinci fiil yalın hâliyle (gehen, machen) cümlenin sonuna gelir – Türkçedeki gibi fiil sonda!',
  },
  klammer_modal: {
    cat: 'satzklammer', sev: 'gruen',
    de: 'Nach „möchte“, „kann“, „muss“ steht das zweite Verb ganz am Ende: „Ich muss morgen zum Arzt gehen.“',
    tr: '„möchte, kann, muss“ ile kullanılan ikinci fiil en sona gider: „Ich muss morgen zum Arzt gehen.“',
  },
  agree: {
    cat: 'verbform', sev: 'gruen',
    de: 'Das Verb ändert sich mit der Person: ich gehe, du gehst, er geht, wir gehen.',
    tr: 'Fiil kişiye göre değişir: ich gehe (giderim), du gehst (gidersin), er geht (gider), wir gehen (gideriz). Türkçedeki kişi ekleri gibi.',
  },
  place_to: {
    cat: 'praeposition', sev: 'orange',
    de: 'Wenn du sagst, wohin du gehst, brauchst du ein kleines Wort davor: zum Arzt, zur Bank, in den Supermarkt, nach Hause.',
    tr: 'Türkçede „doktora“ deriz (-a/-e eki). Almancada bunun yerine kelimenin önüne küçük bir kelime gelir: zum Arzt, zur Bank, nach Hause.',
  },
  place_at: {
    cat: 'praeposition', sev: 'orange',
    de: 'Wenn du sagst, wo du bist, brauchst du ein kleines Wort davor: beim Arzt, in der Bank, im Supermarkt, zu Hause.',
    tr: 'Türkçede „doktorda“ deriz (-da/-de eki). Almancada kelimenin önüne küçük bir kelime gelir: beim Arzt, im Supermarkt, zu Hause.',
  },
  prep_case: {
    cat: 'artikel_praep', sev: 'gruen',
    de: 'Nach „mit, bei, zu, von, aus, nach, seit“ ändert sich der Begleiter: mit dem Bus, mit der Bahn, mit den Kindern.',
    tr: '„mit, bei, zu, von, aus, nach, seit“ten sonra artikel değişir: mit dem Bus (otobüsle), mit der Bahn (trenle).',
  },
  contract: {
    cat: 'artikel_praep', sev: 'gruen',
    de: 'Zwei kleine Wörter werden oft eins: zu dem → zum, zu der → zur, bei dem → beim, in dem → im, in das → ins.',
    tr: 'İki küçük kelime çoğu zaman birleşir: zu dem → zum, zu der → zur, bei dem → beim, in dem → im.',
  },
  art_gender: {
    cat: 'artikel', sev: 'gruen',
    de: 'Jedes Nomen hat seinen Begleiter: der, die oder das. Lerne das Wort immer zusammen mit dem Begleiter.',
    tr: 'Her ismin kendi artikeli var: der, die veya das. Kelimeyi hep artikeliyle birlikte öğren.',
  },
  kein: {
    cat: 'verneinung', sev: 'orange',
    de: 'Vor einem Nomen sagt man „kein“: Ich habe keine Zeit. „nicht“ benutzt man bei Verben und bei Wörtern wie „gut“: Ich komme nicht.',
    tr: 'İsmi olumsuz yaparken „kein“ kullanılır: Ich habe keine Zeit (vaktim yok). „nicht“ fiil ve sıfatlarla: Ich komme nicht (gelmiyorum).',
  },
  sep: {
    cat: 'trennbar', sev: 'orange',
    de: 'Manche Verben haben zwei Teile: anrufen → „Ich rufe dich an.“ Der kleine Teil („an“) geht ans Ende.',
    tr: 'Bazı fiiller ikiye ayrılır: anrufen → „Ich rufe dich an.“ Küçük parça („an“) cümlenin sonuna gider.',
  },
  weil: {
    cat: 'nebensatz', sev: 'gruen',
    de: 'Nach „weil“ und „dass“ geht das Verb ans Ende: „…, weil ich krank bin.“ Beim Sprechen hört man oft „weil ich bin krank“ – beim Schreiben gilt das als Fehler.',
    tr: '„weil“ (çünkü) ve „dass“tan sonra fiil sona gider: „…, weil ich krank bin.“ Konuşurken „weil ich bin krank“ da duyulur ama yazıda yanlış sayılır.',
  },
  cap_noun: {
    cat: 'rechtschreibung', sev: 'gruen',
    de: 'Nomen (Dinge, Personen, Orte) schreibt man groß: der Termin, die Bank.',
    tr: 'Almancada isimler büyük harfle başlar: der Termin, die Bank.',
  },
  cap_start: {
    cat: 'rechtschreibung', sev: 'gruen',
    de: 'Ein Satz beginnt mit einem großen Buchstaben.',
    tr: 'Cümle büyük harfle başlar.',
  },
  formal: {
    cat: 'hoeflichkeit', sev: 'gruen',
    de: 'Beim Arzt, bei der Bank, bei Kunden und bei Fremden sagt man „Sie“, nicht „du“: „Können Sie mir helfen?“',
    tr: 'Doktorda, bankada, müşteriyle ve tanımadığın kişilerle „du“ (sen) değil „Sie“ (siz) denir: „Können Sie mir helfen?“',
  },
};

// ---------- Wortlisten ----------
const SUBJ = { ich: ['ich'], du: ['du'], er: ['er'], es: ['er'], man: ['er'], sie: ['er', 'sie'], wir: ['wir'], ihr: ['ihr'] };
const COORD = new Set(['und', 'aber', 'oder', 'denn', 'sondern']);
const SUBORD = new Set(['weil', 'dass', 'wenn', 'ob', 'obwohl', 'damit', 'bevor', 'nachdem']);
const QWORDS = new Set(['wer', 'was', 'wann', 'wo', 'wohin', 'woher', 'wie', 'warum', 'wieso', 'welche', 'welcher', 'welches', 'wieviel', 'wie viel']);
const FRONT = new Set([
  'gestern', 'heute', 'morgen', 'vorgestern', 'übermorgen', 'jetzt', 'dann', 'danach', 'später', 'zuerst', 'manchmal',
  'oft', 'immer', 'nie', 'bald', 'abends', 'morgens', 'mittags', 'nachmittags', 'nachts', 'montags', 'dienstags',
  'mittwochs', 'donnerstags', 'freitags', 'samstags', 'sonntags', 'leider', 'vielleicht', 'hier', 'dort', 'da',
  'endlich', 'normalerweise', 'meistens', 'deshalb', 'trotzdem', 'außerdem',
  'am', 'im', 'um', 'seit', 'letzte', 'letzten', 'letztes', 'nächste', 'nächsten', 'nächstes', 'jeden', 'jede', 'jedes',
  'diese', 'diesen', 'dieses', 'vor', 'nach', 'in', 'bei', 'beim',
]);
const PREP_ART = new Set([
  'zu', 'zum', 'zur', 'in', 'im', 'ins', 'nach', 'bei', 'beim', 'an', 'am', 'auf', 'aus', 'von', 'vom', 'der', 'die', 'das',
  'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'mein', 'meine', 'meinem', 'meinen', 'meiner', 'dein',
  'deine', 'deinem', 'deinen', 'unser', 'unsere', 'unserem', 'unseren', 'sein', 'seine', 'seinem', 'seinen', 'ihre',
  'ihrem', 'ihren', 'kein', 'keine', 'keinen', 'vor', 'hinter', 'neben', 'über', 'unter', 'zwischen', 'durch', 'für',
  'gegen', 'ohne', 'um', 'mit', 'seit', 'ab', 'bis', 'diese', 'diesen', 'diesem', 'dieser', 'welche', 'welchen',
]);
const PLACES = {
  arzt: { to: 'zum Arzt', at: 'beim Arzt', person: true },
  ärztin: { to: 'zur Ärztin', at: 'bei der Ärztin', person: true },
  zahnarzt: { to: 'zum Zahnarzt', at: 'beim Zahnarzt', person: true },
  friseur: { to: 'zum Friseur', at: 'beim Friseur', person: true },
  bank: { to: 'zur Bank', at: 'in der Bank' },
  supermarkt: { to: 'in den Supermarkt', at: 'im Supermarkt' },
  arbeit: { to: 'zur Arbeit', at: 'bei der Arbeit' },
  schule: { to: 'zur Schule', at: 'in der Schule' },
  apotheke: { to: 'zur Apotheke', at: 'in der Apotheke' },
  krankenhaus: { to: 'ins Krankenhaus', at: 'im Krankenhaus' },
  hause: { to: 'nach Hause', at: 'zu Hause' },
  stadt: { to: 'in die Stadt', at: 'in der Stadt' },
  post: { to: 'zur Post', at: 'bei der Post' },
  rathaus: { to: 'zum Rathaus', at: 'im Rathaus' },
  markt: { to: 'zum Markt', at: 'auf dem Markt' },
  bahnhof: { to: 'zum Bahnhof', at: 'am Bahnhof' },
  park: { to: 'in den Park', at: 'im Park' },
  kindergarten: { to: 'in den Kindergarten', at: 'im Kindergarten' },
  praxis: { to: 'in die Praxis', at: 'in der Praxis' },
  bäckerei: { to: 'zur Bäckerei', at: 'in der Bäckerei' },
  türkei: { to: 'in die Türkei', at: 'in der Türkei' },
  jobcenter: { to: 'zum Jobcenter', at: 'beim Jobcenter' },
};
const MOTION = new Set(['gehen', 'fahren', 'kommen', 'laufen', 'fliegen', 'reisen']);
const LOCATION = new Set(['sein', 'arbeiten', 'wohnen', 'bleiben', 'sitzen', 'einkaufen', 'kaufen']);
const KEIN_NOUNS = new Set(['zeit', 'geld', 'hunger', 'durst', 'auto', 'kinder', 'termin', 'ahnung', 'problem', 'lust', 'arbeit', 'wohnung', 'fieber', 'karte', 'bon', 'kleingeld', 'tüte', 'kassenbon', 'versichertenkarte']);
// Partizipien, die wie Adjektive mit „sein“ stehen: „Die Post ist geöffnet.“
const STATAL = new Set(['geöffnet', 'geschlossen', 'gesperrt', 'bezahlt', 'verheiratet', 'geschieden', 'verletzt', 'erkältet', 'besetzt', 'gebucht', 'verloren', 'erledigt', 'angemeldet', 'versichert', 'kaputtgegangen', 'überwiesen', 'ausgefüllt', 'unterschrieben', 'repariert']);
const PAST_RE = /\b(gestern|vorgestern|letzte woche|letzten (montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|monat|sommer|winter)|letztes (jahr|wochenende)|vor (zwei|drei|vier|fünf|sechs|einem|einer|ein paar|\d+) (tag|tagen|woche|wochen|monat|monaten|jahr|jahren|stunde|stunden))\b/;
const CONTRACT = { 'zu dem': 'zum', 'zu der': 'zur', 'bei dem': 'beim', 'in dem': 'im', 'in das': 'ins', 'an dem': 'am', 'von dem': 'vom', 'an das': 'ans' };
const DAT_PREP = new Set(['mit', 'bei', 'zu', 'von', 'aus', 'nach', 'seit']);
const DAT_ART = { m: 'dem', n: 'dem', f: 'der' };
const NOM_ART = { m: 'der', n: 'das', f: 'die' };
const ARTG = { der: 'm', die: 'f', das: 'n' };
const BAD_ART = { m: ['die', 'das'], f: ['das'], n: ['die', 'der'] };

// ---------- Verbtabellen (werden aus dem Wörterbuch gebaut) ----------
let T = null;
let DICT = null;

export function initGrammar(dictionary) {
  DICT = dictionary;
  T = { inf: new Map(), form: new Map(), p2: new Map(), joined: new Map(), modal: new Map(), aux: new Map(), prt: new Map() };
  for (const e of dictionary.entries) {
    const v = e.vf;
    if (!v) continue;
    const inf = e.de.toLowerCase();
    T.inf.set(inf, { inf, v, modal: !!v.modal });
    for (const p of PERSONS) {
      if (!v[p]) continue;
      const base = v[p].split(' ')[0].toLowerCase();
      if (!T.form.has(base)) T.form.set(base, []);
      T.form.get(base).push({ inf, person: p });
      if (v.sep) T.joined.set(v.sep + base, { inf, person: p, base, part: v.sep });
      if (v.modal) T.modal.set(base, { inf, person: p });
      if (inf === 'haben' || inf === 'sein') T.aux.set(base, { aux: inf, person: p });
    }
    if (v.p2) T.p2.set(v.p2.toLowerCase(), { inf, aux: v.aux || 'haben' });
    if (v.prt) for (const p of PERSONS) if (v.prt[p]) T.prt.set(v.prt[p].toLowerCase(), { inf, person: p });
  }
}

/** Infos zu einem Wort für die Satzanalyse. */
export function wordInfo(w) {
  const lw = String(w).toLowerCase();
  if (!T) return {};
  const parts = new Set();
  for (const f of forms(lw)) {
    const x = T.inf.get(f.inf);
    if (x && x.v.sep) parts.add(x.v.sep);
  }
  return {
    finite: isFinite(lw), inf: T.inf.has(lw), p2: T.p2.has(lw), modal: T.modal.has(lw),
    aux: T.aux.has(lw), particles: parts,
  };
}

function forms(lw) { return T.form.get(lw) || []; }
function isFinite(lw) { return T.form.has(lw) || T.prt.has(lw); }
function conj(inf, person) {
  const x = T.inf.get(inf);
  return x && x.v[person] ? x.v[person].split(' ')[0] : null;
}
function prt(inf, person) {
  const x = T.inf.get(inf);
  return x && x.v.prt ? x.v.prt[person] : null;
}
function infOf(lw) {
  if (T.inf.has(lw)) return lw;
  const f = forms(lw)[0];
  return f ? f.inf : null;
}

function pickPerson(subjLw, subjTok, verbLw) {
  let cands = SUBJ[subjLw] || null;
  if (!cands) return null;
  if (subjLw === 'sie' && /^Sie$/.test(subjTok)) cands = ['sie', 'er'];
  if (cands.length === 1) return cands[0];
  const fs = forms(verbLw).map((f) => f.person);
  for (const c of cands) if (fs.includes(c)) return c;
  return cands[0];
}

// ---------- Hauptfunktion ----------
/**
 * Prüft einen Text auf bekannte Fehlermuster.
 * ctx: { mode: 'speak'|'write', focus: [Kategorien], formal: bool }
 * Ergebnis: { errors: [...], correction: string|null, positives: [regelIds] }
 */
export function checkText(text, ctx = {}) {
  if (!T) throw new Error('initGrammar() fehlt');
  const sentences = splitSentences(text);
  const errors = [];
  const positives = new Set();
  const corrected = [];
  let changed = false;
  let afterComma = false;
  for (const s of sentences) {
    // Nach einer Anrede mit Komma („Liebe Frau Weber,“) geht es klein weiter
    const r = checkSentence(s, { ...ctx, continued: afterComma });
    afterComma = /,\s*$/.test(s);
    errors.push(...r.errors);
    r.positives.forEach((p) => positives.add(p));
    corrected.push(r.correction);
    if (r.changed) changed = true;
  }
  // gleiche Regel im selben Text nur einmal melden
  const seen = new Set();
  const uniq = errors.filter((e) => (seen.has(e.rule) ? false : seen.add(e.rule)));
  return { errors: uniq, correction: changed ? corrected.join(' ') : null, positives: [...positives] };
}

function checkSentence(raw, ctx) {
  const endM = raw.match(/[.!?]+$/);
  const end = endM ? endM[0] : '';
  const question = end.includes('?');
  const body = raw.replace(/[.!?]+$/, '');
  // In Teilsätze trennen (an Komma und vor „und/aber/oder …“), Trenner merken
  const pieces = body.split(/(\s*[,;:](?!\d)\s*|\s+(?=(?:und|aber|oder|denn|sondern)\s))/i);
  const clauseStrs = [];
  const seps = [];
  for (let i = 0; i < pieces.length; i += 2) {
    if (!words(pieces[i]).length) continue;
    clauseStrs.push(pieces[i]);
    seps.push(i + 1 < pieces.length ? (/[,;:]/.test(pieces[i + 1]) ? pieces[i + 1].trim() + ' ' : ' ') : '');
  }
  const errors = [];
  const positives = new Set();
  const outClauses = [];
  const add = (rule, before, extra = {}) => errors.push({ rule, cat: RULES[rule].cat, original: raw, ...extra });

  clauseStrs.forEach((cs) => {
    const c = words(cs);
    // führende Bindewörter (und, aber …) abtrennen
    const lead = [];
    while (c.length && COORD.has(c[0].toLowerCase())) lead.push(c.shift());
    const L = () => c.map((w) => w.toLowerCase());
    const sub = c.length && SUBORD.has(c[0].toLowerCase());
    const q = question || (c.length && QWORDS.has(c[0].toLowerCase()));
    detectPositives(c, sub, positives);

    // A: zu dem → zum …
    for (let i = 0; i < c.length - 1; i++) {
      const two = (c[i] + ' ' + c[i + 1]).toLowerCase();
      if (CONTRACT[two]) {
        add('contract');
        c.splice(i, 2, CONTRACT[two]);
      }
    }
    // B: mit + der/die/das/den + Nomen → Dativ
    for (let i = 0; i < c.length - 2; i++) {
      const l = L();
      if (!DAT_PREP.has(l[i])) continue;
      if (!['der', 'die', 'das', 'den'].includes(l[i + 1])) continue;
      const e = nounEntry(c[i + 2]);
      if (!e || !e.g || norm(c[i + 2]) !== norm(e.de)) continue; // nur Einzahl
      const want = DAT_ART[e.g];
      if (want && l[i + 1] !== want) {
        add('prep_case');
        c[i + 1] = want;
      }
    }
    // C: falscher Begleiter (nur Hinweis, Korrektur nur am Satzanfang)
    for (let i = 0; i < c.length - 1; i++) {
      const l = L();
      const e = nounEntry(c[i + 1]);
      if (!e || !e.g || norm(c[i + 1]) !== norm(e.de)) continue;
      if ((BAD_ART[e.g] || []).includes(l[i])) {
        if (i > 0 && DAT_PREP.has(l[i - 1])) continue;
        add('art_gender', null, { note: `${NOM_ART[e.g]} ${e.de}` });
        if (i === 0) c[i] = capFirst(NOM_ART[e.g]);
      }
    }
    // D: fehlende Präposition vor Orten (zum Arzt, nach Hause …)
    {
      const l = L();
      const infs = l.map((w) => infOf(w) || (T.p2.get(w) || {}).inf).filter(Boolean);
      const motion = infs.some((x) => MOTION.has(x));
      const loc = infs.some((x) => LOCATION.has(x));
      for (let i = 1; i < c.length; i++) {
        const key = norm(c[i]);
        const pl = PLACES[key];
        if (!pl) continue;
        if (PREP_ART.has(L()[i - 1])) continue;
        if (motion) {
          add('place_to', null, { note: pl.to });
          c.splice(i, 1, ...pl.to.split(' '));
          i += pl.to.split(' ').length - 1;
        } else if (loc && !(pl.person && infs.includes('sein'))) {
          add('place_at', null, { note: pl.at });
          c.splice(i, 1, ...pl.at.split(' '));
          i += pl.at.split(' ').length - 1;
        }
      }
    }
    // E: nicht + Nomen → kein
    for (let i = 0; i < c.length - 1; i++) {
      const l = L();
      if (l[i] !== 'nicht') continue;
      let j = i + 1;
      if (['ein', 'eine', 'einen'].includes(l[j])) j++;
      if (j >= c.length) continue;
      const key = norm(c[j]);
      if (!KEIN_NOUNS.has(key)) continue;
      const e = nounEntry(c[j]);
      const plural = e && e.pl && norm(e.pl) === key;
      const nominative = l.some((w) => T.aux.get(w)?.aux === 'sein');
      const g = plural ? 'pl' : e?.g || 'f';
      const k = g === 'pl' || g === 'f' ? 'keine' : g === 'm' && !nominative ? 'keinen' : 'kein';
      add('kein', null, { note: `${k} ${c[j]}` });
      c.splice(i, j - i, k);
    }
    // G: anrufe → rufe … an
    if (!sub) {
      for (let i = 0; i < c.length; i++) {
        const jn = T.joined.get(c[i].toLowerCase());
        if (!jn || T.inf.has(c[i].toLowerCase())) continue;
        if (L().some((w) => T.modal.has(w))) break;
        add('sep', null, { note: `${jn.base} … ${jn.part}` });
        c[i] = jn.base;
        c.push(jn.part);
        break;
      }
    }
    // F: Modalverb + konjugiertes Verb / Infinitiv nicht am Ende
    {
      const l = L();
      const m = l.findIndex((w) => T.modal.has(w));
      if (m >= 0 && !sub) {
        for (let i = m + 1; i < c.length; i++) {
          const w = c[i].toLowerCase();
          if (SUBJ[w] || T.modal.has(w) || T.aux.has(w)) continue;
          const jn = T.inf.has(w) ? null : T.joined.get(w);
          const f = jn ? { inf: jn.inf } : (forms(w).find((x) => x.person !== 'wir' && x.person !== 'sie') && !T.inf.has(w) ? forms(w)[0] : null);
          if (f) {
            add('modal_form', null, { note: f.inf });
            c.splice(i, 1);
            c.push(f.inf);
            break;
          }
          if (T.inf.has(w) && i < c.length - 1 && !SUBJ[w]) {
            add('klammer_modal');
            c.splice(i, 1);
            c.push(w);
            break;
          }
        }
      }
    }
    // J: falsches Hilfsverb (habe gegangen → bin gegangen)
    {
      const l = L();
      const ai = l.findIndex((w) => T.aux.has(w));
      const pi = l.findIndex((w) => T.p2.has(w));
      if (ai >= 0 && pi >= 0) {
        const a = T.aux.get(l[ai]);
        const want = T.p2.get(l[pi]).aux;
        if (want && a.aux !== want && !(a.aux === 'sein' && STATAL.has(l[pi]))) {
          const repl = conj(want, a.person);
          if (repl) {
            add('aux', null, { note: `${repl} … ${l[pi]}` });
            c[ai] = matchCase(c[ai], repl);
          }
        }
      }
    }
    // H: Person und Verb passen nicht (ich geht, er gehen)
    {
      const l = L();
      const hasHelper = l.some((w) => T.modal.has(w) || (T.aux.has(w) && l.some((x) => T.p2.has(x))));
      for (let i = 0; i < c.length; i++) {
        if (!isSubj(c, i)) continue;
        for (const j of [i + 1, i - 1]) {
          if (j < 0 || j >= c.length) continue;
          const w = l[j];
          const fs = forms(w);
          if (!fs.length || SUBJ[w]) continue;
          if (hasHelper && T.inf.has(w)) continue;
          const allowed = SUBJ[l[i]].slice();
          if (l[i] === 'sie') allowed.push('sie');
          if (fs.some((f) => allowed.includes(f.person))) continue;
          const person = pickPerson(l[i], c[i], w);
          const right = conj(fs[0].inf, person);
          if (right && right !== w) {
            add('agree', null, { note: `${c[i]} ${right}` });
            c[j] = matchCase(c[j], right);
          }
        }
        break;
      }
    }
    // I: Vergangenheit fehlt (gestern + Präsens)
    {
      // „seit gestern“ beschreibt etwas, das bis jetzt andauert → Präsens ist richtig
      const lowStr = L().join(' ').replace(/\bseit (vor)?gestern\b/g, '');
      const l = L();
      if (PAST_RE.test(lowStr) && !l.some((w) => T.p2.has(w) || T.prt.has(w))) {
        const si = l.findIndex((w, k) => isSubj(c, k));
        const fi = l.findIndex((w, k) => k !== si && isFinite(w) && !T.modal.has(w));
        if (fi >= 0) {
          const w = l[fi];
          const inf = infOf(w);
          const x = inf && T.inf.get(inf);
          if (x && !x.modal) {
            const person = si >= 0 ? pickPerson(l[si], c[si], w) : forms(w)[0]?.person || 'er';
            if (inf === 'sein' || inf === 'haben') {
              const r = prt(inf, person);
              if (r) {
                add('tense', null, { note: r });
                c[fi] = matchCase(c[fi], r);
              }
            } else if (x.v.p2) {
              const auxF = conj(x.v.aux || 'haben', person);
              if (auxF) {
                add('tense', null, { note: `${auxF} … ${x.v.p2}` });
                // abgetrennten Verbteil am Ende entfernen
                if (x.v.sep && c[c.length - 1].toLowerCase() === x.v.sep) c.pop();
                if (sub) {
                  c[fi] = x.v.p2;
                  c.push(auxF);
                } else {
                  c[fi] = matchCase(c[fi], auxF);
                  c.push(x.v.p2);
                }
              }
            }
          }
        }
      }
    }
    // K: Partizip nicht am Ende (habe gegangen zum Arzt)
    if (!sub && !q) {
      const l = L();
      const ai = l.findIndex((w) => T.aux.has(w));
      const pi = l.findIndex((w, k) => k > ai && T.p2.has(w));
      if (ai >= 0 && pi > ai && pi < c.length - 1) {
        add('klammer_perfekt');
        const [p] = c.splice(pi, 1);
        c.push(p);
      }
    }
    // M: Verb am Ende wie im Türkischen (Ich morgen zum Arzt gehe)
    if (!sub && !q && c.length >= 3) {
      const l = L();
      if (isSubj(c, 0) && !isFinite(l[1]) && !l.some((w) => T.modal.has(w) || T.aux.has(w))) {
        const last = c.length - 1;
        const w = l[last];
        if (isFinite(w) || T.inf.has(w)) {
          const inf = infOf(w);
          const person = pickPerson(l[0], c[0], w);
          let v = c[last];
          if (inf && person) {
            const right = conj(inf, person);
            if (right && right !== w) {
              add('agree', null, { note: `${c[0]} ${right}` });
              v = right;
            }
          }
          add('vfinal');
          c.splice(last, 1);
          c.splice(1, 0, v);
          const jn = inf && T.inf.get(inf);
          if (jn && jn.v.sep && v.toLowerCase() === jn.v[person]?.split(' ')[0]) c.push(jn.v.sep);
        }
      }
    }
    // L: Verb an Platz 2 nach Zeitangabe (Gestern ich gehe → Gestern gehe ich)
    if (!sub && !q) {
      const l = L();
      const s = l.findIndex((w, k) => isSubj(c, k));
      if (s > 0 && s <= 4 && s + 1 < c.length && FRONT.has(l[0])) {
        const before = l.slice(0, s);
        const v = l[s + 1];
        if (!before.some((w) => isFinite(w)) && isFinite(v) && !SUBJ[v]) {
          add('v2');
          const tmp = c[s];
          c[s] = c[s + 1];
          c[s + 1] = tmp;
        }
      }
    }
    // N: weil/dass – Verb ans Ende
    if (sub) {
      const l = L();
      const endsWithVerb = isFinite(l[l.length - 1]) && !T.inf.has(l[l.length - 1]) || T.modal.has(l[l.length - 1]) || T.aux.has(l[l.length - 1]);
      if (l.length >= 4 && isSubj(c, 1) && isFinite(l[2]) && !endsWithVerb) {
        const sev = ctx.mode === 'speak' && l[0] === 'weil' ? 'gruen' : 'orange';
        add('weil', null, { sevOverride: sev });
        const [v] = c.splice(2, 1);
        c.push(v);
      }
    }
    // P: „du“ in höflicher Situation
    if (ctx.formal && L().some((w) => ['du', 'dich', 'dir', 'dein', 'deine', 'deinen', 'deinem', 'deiner'].includes(w))) {
      add('formal');
    }
    outClauses.push([...lead, ...c].join(' '));
  });

  let corr = outClauses.map((c, i) => c + (i < outClauses.length - 1 ? seps[i] || ' ' : '')).join('');
  // O: Groß-/Kleinschreibung (nur beim Schreiben)
  if (ctx.mode === 'write') {
    const ws = words(raw);
    if (ws.length && /^[a-zäöü]/.test(ws[0]) && !ctx.continued) add('cap_start');
    for (let i = 1; i < ws.length; i++) {
      if (/^[a-zäöüß]/.test(ws[i]) && DICT.onlyNoun(ws[i])) {
        add('cap_noun', null, { note: capFirst(ws[i]) });
        break;
      }
    }
    corr = corr
      .split(' ')
      .map((w, i) => (i > 0 && /^[a-zäöüß]/.test(w) && DICT.onlyNoun(w.replace(/[^\wäöüß]/g, '')) ? capFirst(w) : w))
      .join(' ');
  }
  const endsComma = /,\s*$/.test(raw);
  corr = (ctx.continued ? corr : capFirst(corr)) + (endsComma ? ',' : end || '.');
  const rawFlat = body.replace(/\s*([,;:])(?!\d)\s*/g, '$1 ').replace(/\s+/g, ' ').trim();
  const changed = errors.length > 0 && (ctx.mode === 'write'
    ? corr.replace(/[.!?]+$/, '') !== rawFlat
    : normSentence(corr) !== normSentence(raw));
  for (const e of errors) e.correction = changed ? corr : null;
  return { errors, positives, correction: changed ? corr : raw, changed };
}

/** Ist das Wort an Stelle i ein Subjekt-Pronomen? („Ihr Name“ ist kein Subjekt-„ihr“) */
function isSubj(c, i) {
  const w = (c[i] || '').toLowerCase();
  if (!SUBJ[w]) return false;
  const nx = c[i + 1] || '';
  if (w === 'ihr' && /^[A-ZÄÖÜ]/.test(nx) && !SUBJ[nx.toLowerCase()]) return false;
  return true;
}

function nounEntry(tok) {
  const list = DICT.all(tok).filter((e) => e.pos === 'n');
  return list[0] || null;
}
function matchCase(orig, repl) {
  return /^[A-ZÄÖÜ]/.test(orig) ? capFirst(repl) : repl;
}

// Richtige Anwendung erkennen (für „selbstständig vermieden“)
function detectPositives(c, sub, pos) {
  const l = c.map((w) => w.toLowerCase());
  if (!sub && l.length >= 3 && FRONT.has(l[0]) && !SUBJ[l[0]]) {
    const vi = l.findIndex((w) => isFinite(w));
    if (vi > 0 && vi <= 3 && SUBJ[l[vi + 1]] && !l.slice(0, vi).some((w) => SUBJ[w])) pos.add('v2');
  }
  if (PAST_RE.test(l.join(' ')) && l.some((w) => T.aux.has(w)) && l.some((w) => T.p2.has(w))) pos.add('tense');
  for (let i = 1; i < l.length; i++) {
    if (PLACES[l[i]] && ['zum', 'zur', 'nach', 'ins', 'den', 'die'].includes(l[i - 1])) pos.add('place_to');
  }
  const m = l.findIndex((w) => T.modal.has(w));
  if (m >= 0 && T.inf.has(l[l.length - 1]) && l.length - 1 > m) { pos.add('modal_form'); pos.add('klammer_modal'); }
  if (sub && l[0] === 'weil' && l.length >= 3 && isFinite(l[l.length - 1])) pos.add('weil');
}

// ---------- Schweregrad ----------
/** Grün / Orange (Rot entscheidet der Gesprächsmodus bei Missverständnissen). */
export function severity(err, ctx = {}, db = {}) {
  if (err.sevOverride === 'gruen' && !(ctx.focus || []).includes(err.cat)) return 'gruen';
  if ((ctx.focus || []).includes(err.cat)) return 'orange';
  const r = db[err.rule];
  if (r && r.count >= 2 && r.days && r.days.length >= 2) return 'orange';
  return err.sevOverride || RULES[err.rule].sev;
}

// ---------- Fehlerdatenbank ----------
export const STATUS = {
  erstmalig: { de: 'zum ersten Mal', tr: 'ilk kez' },
  korrigiert: { de: 'schon erklärt', tr: 'açıklandı' },
  haeufig: { de: 'kommt öfter vor', tr: 'sık oluyor' },
  erneut: { de: 'wieder passiert', tr: 'yine oldu' },
  vermieden: { de: 'machst du jetzt richtig', tr: 'artık doğru yapıyorsun' },
};

export function dayKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Fehler und richtige Anwendungen in die Datenbank eintragen. */
export function recordErrors(db, errors, positives = [], now = Date.now()) {
  const day = dayKey(now);
  const hit = new Set();
  for (const e of errors) {
    hit.add(e.rule);
    let r = db[e.rule];
    if (!r) r = db[e.rule] = { rule: e.rule, cat: e.cat, count: 0, days: [], ex: [], first: now, last: 0, shown: 0, avoided: 0, status: 'erstmalig' };
    const prevLast = r.last;
    const prevStatus = r.status;
    r.count += 1;
    if (!r.days.includes(day)) r.days.push(day);
    if (r.days.length > 30) r.days = r.days.slice(-30);
    r.last = now;
    r.avoided = 0;
    if (e.original) {
      r.ex.unshift({ o: e.original, c: e.correction || null, n: e.note || null, d: now });
      r.ex = r.ex.slice(0, 5);
    }
    if (prevStatus === 'vermieden' || (r.shown > 0 && prevLast && now - prevLast > DAY && prevStatus === 'korrigiert')) r.status = 'erneut';
    else if (r.count >= 3 && r.days.length >= 2) r.status = 'haeufig';
    else if (r.count === 1) r.status = 'erstmalig';
  }
  for (const p of positives) {
    const r = db[p];
    if (!r || hit.has(p)) continue;
    r.avoided += 1;
    if (r.avoided >= 3) r.status = 'vermieden';
  }
  return db;
}

/** Fehler wurde erklärt. */
export function markShown(db, rule) {
  const r = db[rule];
  if (!r) return;
  r.shown += 1;
  if (r.status === 'erstmalig') r.status = 'korrigiert';
}

/** Ist das ein echtes, wiederkehrendes Problem? (nicht jeder Ausrutscher zählt) */
export function isRecurring(r) {
  return !!r && r.status !== 'vermieden' && r.count >= 2 && r.days.length >= 2;
}
