// curriculum.js – Lehrplan-Logik: Was kommt als Nächstes und warum?
// Fortschritt pro Fähigkeit, Beherrschung, Wiederholungen.
import { dueItems, startOfDay, DAY } from './srs.js';
import { CATEGORIES, isRecurring } from './errors.js';

export const SKILLS = [
  { id: 'sprechen', de: 'Sprechen', tr: 'Konuşma', icon: '🗣️' },
  { id: 'hoeren', de: 'Hören', tr: 'Dinleme', icon: '👂' },
  { id: 'lesen', de: 'Lesen', tr: 'Okuma', icon: '📖' },
  { id: 'schreiben', de: 'Schreiben', tr: 'Yazma', icon: '✍️' },
  { id: 'wortschatz', de: 'Wörter', tr: 'Kelimeler', icon: '🔤' },
  { id: 'grammatik', de: 'Sätze bauen', tr: 'Cümle kurma', icon: '🧩' },
  { id: 'alltag', de: 'Alltag allein schaffen', tr: 'Günlük hayatı tek başına', icon: '🏠' },
];

export const LEVELS = [
  { de: 'Noch am Anfang', tr: 'Henüz başlangıçta' },
  { de: 'Erste Wörter', tr: 'İlk kelimeler' },
  { de: 'Einfache Sätze', tr: 'Basit cümleler' },
  { de: 'Alltag mit Hilfe', tr: 'Yardımla günlük hayat' },
  { de: 'Alltag gut', tr: 'Günlük hayat iyi' },
  { de: 'Sehr gut', tr: 'Çok iyi' },
];
export const CEFR_HINT = ['A1 (Anfang)', 'A1', 'A1', 'A2', 'B1 (Anfang)', 'B1'];

export const UNIT_STATUS = {
  neu: { de: 'noch nicht gelernt', tr: 'henüz öğrenilmedi', icon: '⏳' },
  begonnen: { de: 'angefangen', tr: 'başlandı', icon: '▶️' },
  wiederholen: { de: 'nochmal üben', tr: 'tekrar çalış', icon: '🔄' },
  test: { de: 'kannst du vielleicht schon – kurzer Test', tr: 'belki zaten biliyorsun – kısa test', icon: '❔' },
  beherrscht: { de: 'kannst du', tr: 'biliyorsun', icon: '✅' },
};

export function unitState(p, id) {
  return p.units[id] || { status: 'neu' };
}

export function prereqsMet(p, unit) {
  return (unit.prereq || []).every((id) => {
    const s = unitState(p, id).status;
    return s === 'beherrscht' || s === 'test';
  });
}

/** Ist die Einheit erledigt (beherrscht oder durch Test übersprungen)? */
export function isDone(p, id) {
  return unitState(p, id).status === 'beherrscht';
}

/**
 * Nächster sinnvoller Schritt mit Begründung (Transparenz).
 * Ergebnis: { type: 'placement'|'review'|'unit'|'test'|'transfer'|'talk', id, de, tr, whyDe, whyTr }
 */
export function nextStep(p, content, now = Date.now()) {
  const units = content.units.units;
  const byId = new Map(units.map((u) => [u.id, u]));
  if (!p.placement) {
    return {
      type: 'placement', de: 'Einstufung: Was kannst du schon?', tr: 'Seviye belirleme: Neler biliyorsun?',
      whyDe: 'Zuerst schauen wir, was du schon kannst. So lernst du nichts doppelt.', whyTr: 'Önce neler bildiğine bakalım. Böylece bildiğin şeyleri tekrar öğrenmezsin.',
    };
  }
  const due = dueItems(p.srs, now, 999);
  if (due.length >= 8) {
    return {
      type: 'review', de: `Wiederholen (${due.length})`, tr: `Tekrar (${due.length})`,
      whyDe: `${due.length} Dinge sind heute dran. Wiederholen zur richtigen Zeit hilft dem Gedächtnis am meisten.`,
      whyTr: `Bugün ${due.length} şeyin tekrar zamanı geldi. Doğru zamanda tekrar, hafızaya en çok yardım eder.`,
    };
  }
  // wiederkehrender Fehler → passende Einheit
  const rec = recurringErrors(p).find((r) => {
    const uid = CATEGORIES[r.cat]?.unit;
    const u = uid && byId.get(uid);
    if (!u) return false;
    const st = unitState(p, uid);
    return !(st.lastDate && now - st.lastDate < 3 * DAY);
  });
  if (rec) {
    const uid = CATEGORIES[rec.cat].unit;
    const u = byId.get(uid);
    const ex = rec.ex[0];
    return {
      type: 'unit', id: uid, de: u.title, tr: u.titleTr, icon: u.icon,
      whyDe: `Dieser Fehler kommt öfter vor: „${CATEGORIES[rec.cat].de}“${ex ? ` (z. B. „${ex.o}“)` : ''}. Darum üben wir das jetzt – mit einer anderen Erklärung.`,
      whyTr: `Bu hata sık oluyor: „${CATEGORIES[rec.cat].tr}“. Bu yüzden şimdi bunu başka bir açıklamayla çalışıyoruz.`,
      alt: true,
    };
  }
  // Transfer: beherrschte Einheit nach einiger Zeit in neuer Situation prüfen
  for (const u of units) {
    const st = unitState(p, u.id);
    if (st.status === 'beherrscht' && st.masteredAt && now - st.masteredAt > 5 * DAY && !st.transferAt && u.final?.some((x) => x.transfer)) {
      return {
        type: 'transfer', id: u.id, de: `Neue Situation: ${u.title}`, tr: `Yeni durum: ${u.titleTr}`, icon: '🔁',
        whyDe: 'Vor ein paar Tagen hast du das gelernt. Kannst du es jetzt auch in einer neuen Situation – ohne Hilfe?',
        whyTr: 'Bunu birkaç gün önce öğrendin. Şimdi yeni bir durumda da – yardımsız – yapabilir misin?',
      };
    }
  }
  // nächste Einheit in der Reihenfolge
  for (const id of content.units.order) {
    const u = byId.get(id);
    if (!u) continue;
    const st = unitState(p, id);
    if (st.status === 'beherrscht') continue;
    if (!prereqsMet(p, u) && st.status !== 'wiederholen' && st.status !== 'begonnen') continue;
    if (st.status === 'test') {
      return {
        type: 'test', id, de: `Kurzer Test: ${u.title}`, tr: `Kısa test: ${u.titleTr}`, icon: u.icon,
        whyDe: 'Das kannst du vielleicht schon. Ein kurzer Test zeigt es – dann sparst du Zeit.',
        whyTr: 'Bunu belki zaten biliyorsun. Kısa bir test gösterir – böylece zaman kazanırsın.',
      };
    }
    return {
      type: 'unit', id, de: u.title, tr: u.titleTr, icon: u.icon,
      whyDe: st.status === 'wiederholen' ? 'Beim letzten Mal war es noch schwer. Heute erklären wir es anders.' : u.why,
      whyTr: st.status === 'wiederholen' ? 'Geçen sefer henüz zordu. Bugün başka türlü açıklıyoruz.' : u.whyTr,
      alt: st.status === 'wiederholen',
    };
  }
  if (due.length) {
    return { type: 'review', de: `Wiederholen (${due.length})`, tr: `Tekrar (${due.length})`, whyDe: 'Ein paar Dinge sind heute dran.', whyTr: 'Bugün birkaç şeyin tekrar zamanı.' };
  }
  return {
    type: 'talk', de: 'Gespräch üben', tr: 'Konuşma alıştırması',
    whyDe: 'Alle Einheiten sind geschafft! Jetzt hilft viel Sprechen in echten Situationen.',
    whyTr: 'Bütün üniteler bitti! Şimdi gerçek durumlarda çok konuşmak yardımcı olur.',
  };
}

/** Wiederkehrende Fehler, häufigste zuerst. */
export function recurringErrors(p) {
  return Object.values(p.errors).filter(isRecurring).sort((a, b) => b.count - a.count);
}

/**
 * Fortschritt pro Fähigkeit – getrennt nach Hilfe-Stufe:
 * mitHilfe, nachTipp, selbst, spaeter (später erneut selbstständig).
 */
export function skillStats(p) {
  const out = {};
  for (const s of SKILLS) out[s.id] = { total: 0, mitHilfe: 0, nachTipp: 0, selbst: 0, spaeter: 0, falsch: 0, recent: [] };
  const lastIndep = new Map();
  for (const a of p.attempts) {
    const s = out[a.skill];
    if (!s || a.placement || a.practice) continue;
    s.total++;
    if (a.self) { s.mitHilfe++; continue; }
    if (!a.correct && a.help < 2) s.falsch++;
    else if (a.help >= 2) s.mitHilfe++;
    else if (a.help === 1) s.nachTipp++;
    else {
      s.selbst++;
      if (a.k) {
        const prev = lastIndep.get(a.k);
        if (prev != null && startOfDay(prev) < startOfDay(a.d)) s.spaeter++;
        lastIndep.set(a.k, a.d);
      }
    }
    s.recent.push(a.correct && a.help === 0 ? 1 : 0);
    if (s.recent.length > 20) s.recent.shift();
  }
  for (const s of Object.values(out)) {
    s.rate = s.recent.length ? s.recent.reduce((x, y) => x + y, 0) / s.recent.length : null;
  }
  return out;
}

/** Einstufungs-Ergebnis → Einheitenstatus (bekannt → Kurztest, Lücke → normal). */
export function applyPlacement(p, content, result) {
  const g = result.areas.grammatik?.level ?? 0;
  const a = result.areas.alltag?.level ?? 0;
  const l = result.areas.lesen?.level ?? 0;
  const w = result.areas.schreiben?.level ?? 0;
  for (const u of content.units.units) {
    const st = p.units[u.id] || { status: 'neu' };
    if (st.status === 'beherrscht') continue;
    const gap = (result.gaps || []).includes(u.id);
    let known = false;
    if (u.kind === 'grammatik') known = u.level < g;
    else if (u.kind === 'alltag') known = u.level < a && u.level < Math.max(g, 1);
    else if (u.kind === 'schrift') known = l >= 3 && w >= 3;
    st.status = known && !gap ? 'test' : 'neu';
    p.units[u.id] = st;
  }
}
