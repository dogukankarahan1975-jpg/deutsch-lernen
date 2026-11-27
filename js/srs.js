// srs.js – Nachvollziehbarer Wiederholungsplan (SM-2-orientierte Variante).
// Reines Modul ohne DOM.
//
// Bewertung einer Antwort (q, 0–5):
//   selbstständig richtig     → 5
//   richtig nach einem Tipp   → 3
//   richtig erst mit Hilfe    → 2  (zählt als „noch nicht sicher“)
//   falsch                    → 1
// q ≥ 3: Abstand wächst (1 Tag → 3 Tage → Abstand × Leichtigkeit)
// q < 3: Abstand beginnt neu, Wiederholung noch heute bzw. morgen.

export const DAY = 86400000;
export const MAX_INTERVAL = 180;

export function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function newItem(id, type, ref, meta = {}, now = Date.now()) {
  return { id, type, ref, meta, ef: 2.5, reps: 0, interval: 0, due: now, lapses: 0, history: [], created: now };
}

/** Erstes Kennenlernen in einer Lerneinheit: erste Wiederholung morgen. */
export function introduce(item, now = Date.now()) {
  item.reps = 1;
  item.interval = 1;
  item.due = startOfDay(now) + DAY;
  item.history.push({ d: now, q: 4, help: 1, ok: true, intro: true });
  return item;
}

/** help: 0 = ohne Hilfe, 1 = nach Tipp, 2 = mit Lösung/Hilfe */
export function quality(correct, help) {
  if (!correct) return 1;
  if (help >= 2) return 2;
  if (help === 1) return 3;
  return 5;
}

/** Antwort eintragen und nächsten Termin berechnen. */
export function review(item, correct, help = 0, now = Date.now()) {
  const q = quality(correct, help);
  const prevIndependent = item.history.some((h) => h.q === 5 && startOfDay(h.d) < startOfDay(now));
  if (q >= 3) {
    item.reps += 1;
    if (item.reps === 1) item.interval = 1;
    else if (item.reps === 2) item.interval = 3;
    else item.interval = Math.min(MAX_INTERVAL, Math.round(item.interval * item.ef));
    item.due = startOfDay(now) + item.interval * DAY;
  } else {
    item.reps = 0;
    item.interval = 0;
    item.lapses += 1;
    item.due = now; // heute noch einmal
  }
  item.ef = Math.max(1.3, Math.min(2.8, item.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))));
  item.history.push({ d: now, q, help, ok: !!correct, later: q === 5 && prevIndependent });
  if (item.history.length > 20) item.history = item.history.slice(-20);
  return item;
}

/** Lernstatus in Worten: neu, gelernt, unsicher, wiederholen, gefestigt */
export function status(item, now = Date.now()) {
  if (!item.history.length) return 'neu';
  if (item.due <= now) return 'wiederholen';
  const last = item.history[item.history.length - 1];
  if (last.q < 3) return 'unsicher';
  const lastTwo = item.history.slice(-2);
  if (item.interval >= 21 && lastTwo.length === 2 && lastTwo.every((h) => h.q === 5)) return 'gefestigt';
  return 'gelernt';
}

export const STATUS_TEXT = {
  neu: { de: 'Neu', tr: 'Yeni', icon: '🆕' },
  gelernt: { de: 'Gelernt', tr: 'Öğrenildi', icon: '🙂' },
  unsicher: { de: 'Unsicher', tr: 'Emin değil', icon: '🤔' },
  wiederholen: { de: 'Wiederholen', tr: 'Tekrar zamanı', icon: '🔁' },
  gefestigt: { de: 'Gefestigt', tr: 'Pekişti', icon: '💪' },
};

function fmtDate(ts) {
  const d = new Date(ts);
  return `${d.getDate()}.${d.getMonth() + 1}.`;
}

/** Warum wird das heute wiederholt? (Transparenz) */
export function reason(item, now = Date.now()) {
  const last = item.history[item.history.length - 1];
  if (!last) return { de: 'Das ist neu für dich.', tr: 'Bu senin için yeni.' };
  const when = startOfDay(last.d) === startOfDay(now) ? 'heute' : `am ${fmtDate(last.d)}`;
  const whenTr = startOfDay(last.d) === startOfDay(now) ? 'bugün' : `${fmtDate(last.d)} tarihinde`;
  if (last.intro) return { de: `Du hast das ${when} neu gelernt. Jetzt prüfen wir, ob du es noch weißt.`, tr: `Bunu ${whenTr} yeni öğrendin. Şimdi hâlâ hatırlıyor musun, bakıyoruz.` };
  if (!last.ok) return { de: `Wir wiederholen das, weil die Antwort ${when} noch nicht richtig war.`, tr: `Bunu tekrar ediyoruz, çünkü ${whenTr} cevap henüz doğru değildi.` };
  if (last.q === 2) return { de: `Wir wiederholen das, weil du es ${when} nur mit Hilfe konntest.`, tr: `Bunu tekrar ediyoruz, çünkü ${whenTr} ancak yardımla yapabildin.` };
  if (last.q === 3) return { de: `Wir wiederholen das, weil du ${when} einen Tipp gebraucht hast.`, tr: `Bunu tekrar ediyoruz, çünkü ${whenTr} bir ipucuna ihtiyacın oldu.` };
  return {
    de: `${when === 'heute' ? 'Heute' : capital(when)} war es richtig. Jetzt prüfen wir, ob du es noch weißt (Abstand: ${item.interval} ${item.interval === 1 ? 'Tag' : 'Tage'}).`,
    tr: `${whenTr} doğruydu. Şimdi hâlâ hatırlıyor musun, bakıyoruz (ara: ${item.interval} gün).`,
  };
}
function capital(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/** Wann kommt es wieder? */
export function nextText(item, now = Date.now()) {
  const days = Math.round((startOfDay(item.due) - startOfDay(now)) / DAY);
  if (days <= 0) return { de: 'heute noch einmal', tr: 'bugün bir kez daha' };
  if (days === 1) return { de: 'morgen', tr: 'yarın' };
  return { de: `in ${days} Tagen`, tr: `${days} gün sonra` };
}

/** Fällige Einträge (älteste zuerst). */
export function dueItems(srs, now = Date.now(), limit = 20) {
  return Object.values(srs)
    .filter((i) => i.history.length && i.due <= now)
    .sort((a, b) => a.due - b.due)
    .slice(0, limit);
}

/** Zählung nach Status. */
export function counts(srs, now = Date.now()) {
  const c = { neu: 0, gelernt: 0, unsicher: 0, wiederholen: 0, gefestigt: 0 };
  for (const i of Object.values(srs)) c[status(i, now)]++;
  return c;
}
