// views-more.js – Sprechen, Mein Alltag, Lesen, Schreiben, Fortschritt,
// Einstellungen, Datenschutz und Begrüßung.
import { h, bi, btn, header, bar, trBox, toast, confirmBox, shuffle, fmtDate } from './ui.js';
import { sentence } from './words-ui.js';
import { ctx } from './ctx.js';
import * as store from './store.js';
import { renderExercise } from './exercises.js';
import { dialogueList } from './dialogue.js';
import { SKILLS, LEVELS, skillStats, unitState, UNIT_STATUS, recurringErrors } from './curriculum.js';
import { counts, STATUS_TEXT } from './srs.js';
import { RULES, CATEGORIES, STATUS } from './errors.js';
import { profileCard } from './placement.js';
import { tts, stt } from './speech.js';
import { voiceInput } from './voice-ui.js';

export const APP_VERSION = '1.0.0';

// ---------- Sprechen ----------
export function speakView(root) {
  root.append(header('Sprechen', 'Konuşma'), h('main', { class: 'page' },
    h('div', { class: 'card' }, bi('Hier sprichst du mit der App. Sie spielt eine Person, du antwortest – mit Stimme oder Tastatur.', 'Burada uygulamayla konuşursun. Uygulama bir kişiyi oynar, sen cevap verirsin – sesle veya klavyeyle.'),
      trBox('Takıldığında aşağıdaki düğmeleri kullan: 🐢 „Daha yavaş“, 🔁 „Tekrar“, 🇹🇷 „Türkçe anlat“, ❓ „Anlamadım“. Bunları söyleyebilir veya yazabilirsin de. Ama cevabını hep Almanca vermeye çalış.', 'Wie funktioniert das?', 'Nasıl çalışır?'),
      !stt.supported ? bi('Spracherkennung gibt es in diesem Browser nicht – du antwortest mit der Tastatur.', 'Bu tarayıcıda ses tanıma yok – klavyeyle cevap verirsin.', 'warn small') : null),
    h('h2', { class: 'sec' }, 'Freie Gespräche', h('span', { class: 'tr' }, ' · Serbest konuşmalar')),
    dialogueList(['sprechen']),
    h('h2', { class: 'sec' }, 'Aussprache üben', h('span', { class: 'tr' }, ' · Telaffuz çalışması')),
    btn('🎙️', 'Sätze nachsprechen', 'Cümleleri tekrar et', () => ctx.go('#/nachsprechen')),
    h('h2', { class: 'sec' }, 'Rollenspiele im Alltag', h('span', { class: 'tr' }, ' · Günlük hayat rol oyunları')),
    btn('🏠', 'Mein Alltag', 'Günlük hayatım', () => ctx.go('#/alltag'))));
}

export function repeatView(root) {
  const p = store.get();
  const started = ctx.content.units.units.filter((u) => unitState(p, u.id).status !== 'neu');
  const src = (started.length ? started : ctx.content.units.units.slice(0, 3)).flatMap((u) => u.examples.map((x) => x));
  const list = shuffle(src).slice(0, 5);
  let i = 0;
  root.append(header('Nachsprechen', 'Tekrar et', '#/sprechen'));
  const main = h('main', { class: 'page' });
  root.append(main);
  const next = () => {
    main.replaceChildren();
    if (i >= list.length) {
      main.append(h('div', { class: 'card summary' }, h('div', { class: 'hero-ic' }, '👏'), bi('Gut gemacht!', 'Aferin!', 'big'), btn('🔁', 'Neue Sätze', 'Yeni cümleler', () => { root.replaceChildren(); repeatView(root); }), btn('🏠', 'Startseite', 'Ana sayfa', () => ctx.go('#/home'), 'primary')));
      return;
    }
    main.append(h('div', { class: 'prog-lbl small' }, `${i + 1} / ${list.length}`));
    main.append(renderExercise({ type: 'speak', say: list[i].de, tr: list[i].tr }, { onDone: (r) => { store.recordAttempt({ skill: r.skill, k: `rep:${list[i].de}`, help: r.help, correct: !!r.correct, self: !!r.selfReport }); i++; next(); } }));
  };
  next();
}

// ---------- Mein Alltag ----------
export function alltagView(root) {
  root.append(header('Mein Alltag', 'Günlük hayatım'), h('main', { class: 'page' },
    h('div', { class: 'card' }, bi('Echte Situationen üben: Arzt, Bank, Einkaufen, Nachbarn – und deine Arbeit an der Kasse.', 'Gerçek durumları çalış: doktor, banka, alışveriş, komşular – ve kasadaki işin.')),
    h('h2', { class: 'sec' }, 'Alltag', h('span', { class: 'tr' }, ' · Günlük hayat')),
    dialogueList(['alltag']),
    h('h2', { class: 'sec' }, 'Beruf: Kasse', h('span', { class: 'tr' }, ' · Meslek: kasa')),
    dialogueList(['beruf'])));
}

// ---------- Lesen ----------
export function readListView(root) {
  const p = store.get();
  const lvl = p.placement?.areas?.lesen?.level ?? null;
  const texts = ctx.content.texts.texts;
  root.append(header('Lesen', 'Okuma'), h('main', { class: 'page' },
    h('div', { class: 'card' }, bi('Lies kurze Texte aus dem Alltag. Tippe auf Wörter, die du nicht kennst.', 'Günlük hayattan kısa metinler oku. Bilmediğin kelimelere dokun.'),
      lvl != null ? bi(`Für dich passend: Stufe ${Math.max(1, lvl)}–${Math.min(5, lvl + 1)} ⭐`, `Sana uygun: seviye ${Math.max(1, lvl)}–${Math.min(5, lvl + 1)} ⭐`, 'muted small') : null),
    texts.map((t) => {
      const done = p.readDone[t.id];
      const fit = lvl != null && t.level >= Math.max(1, lvl) && t.level <= lvl + 1;
      return h('button', { class: `item ${fit ? 'fit' : ''}`, type: 'button', onclick: () => ctx.go(`#/lesen/${t.id}`) },
        h('span', { class: 'item-ic' }, t.icon),
        h('span', { class: 'item-main' }, h('span', { class: 'de' }, t.title), h('span', { class: 'tr' }, t.titleTr),
          h('span', { class: 'muted small' }, '⭐'.repeat(t.level), ` · ${t.kind}`, done ? ` · ✔ ${done.ok}/${done.n}` : '', fit ? ' · passt für dich' : '')),
        h('span', { class: 'item-go' }, '›'));
    })));
}

export function readView(root, id) {
  const t = ctx.content.texts.texts.find((x) => x.id === id);
  root.append(header(t ? t.title : 'Lesen', t ? t.titleTr : 'Okuma', '#/lesen'));
  const main = h('main', { class: 'page' });
  root.append(main);
  if (!t) { main.append(bi('Diesen Text gibt es nicht.', 'Bu metin yok.')); return; }
  const p = store.get();
  let audioUsed = false;
  const doc = h('div', { class: `card doc kind-${t.kind}` }, h('div', { class: 'doc-kind' }, t.icon, ' ', t.kind), t.lines.map((l) => sentence(l.de, { tr: l.tr, parts: l.parts })));
  doc.addEventListener('click', (e) => { if (e.target.closest('.say')) audioUsed = true; }, true);
  main.append(bi('Lies zuerst allein. Vorlesen (🔊) und Türkisch (TR) sind Hilfen.', 'Önce kendi başına oku. Sesli okuma (🔊) ve Türkçe (TR) yardımcıdır.', 'muted small'), doc,
    btn('❓', 'Fragen zum Text', 'Metinle ilgili sorular', () => questions(), 'primary'));
  if (ctx.content.texts.note) main.append(bi(ctx.content.texts.note, 'Metinlerdeki tüm kişi, firma ve hesap numaraları uydurmadır.', 'muted small'));
  let trUsed = false;
  doc.addEventListener('click', (e) => { if (e.target.closest('.tool') && e.target.textContent === 'TR') trUsed = true; }, true);
  function questions() {
    let i = 0;
    let ok = 0;
    const qs = t.questions;
    const next = () => {
      main.querySelectorAll('.qwrap').forEach((x) => x.remove());
      const w = h('div', { class: 'qwrap' });
      main.append(w);
      if (i >= qs.length) {
        p.readDone[t.id] = { ok, n: qs.length, d: Date.now() };
        store.save();
        w.append(h('div', { class: 'card summary' }, bi(`${ok} von ${qs.length} richtig.`, `${qs.length} sorudan ${ok} doğru.`, 'big'),
          audioUsed || trUsed ? bi('Du hast Hilfen benutzt – beim nächsten Mal versuch es ohne. 💪', 'Yardım kullandın – bir dahaki sefere yardımsız dene. 💪', 'muted small') : null,
          btn('📖', 'Nächster Text', 'Sonraki metin', () => ctx.go('#/lesen'), 'primary')));
        w.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const q = qs[i];
      const ex = { type: 'choice', skill: 'lesen', q: q.q, qTr: q.qTr, opts: q.opts, a: q.a };
      w.append(h('div', { class: 'prog-lbl small' }, `Frage ${i + 1} von ${qs.length}`), renderExercise(ex, { onDone: (r) => {
        const help = Math.max(r.help, audioUsed || trUsed ? 1 : 0);
        if (r.correct && help === 0) ok++;
        else if (r.correct) ok++;
        store.recordAttempt({ skill: 'lesen', k: `read:${t.id}:${i}`, help, correct: !!r.correct });
        i++;
        next();
      } }));
      w.scrollIntoView({ behavior: 'smooth' });
    };
    next();
  }
}

// ---------- Schreiben ----------
export function writeListView(root) {
  const p = store.get();
  root.append(header('Schreiben', 'Yazma'), h('main', { class: 'page' },
    h('div', { class: 'card' }, bi('Vom Wort bis zur E-Mail. Die App zeigt dir, was du verbessern kannst.', 'Kelimeden e-postaya kadar. Uygulama neyi düzeltebileceğini gösterir.'),
      bi('Tipp: Auf der Handy-Tastatur gibt es oft ein 🎤. Damit kannst du auch diktieren.', 'İpucu: Telefon klavyesinde genelde bir 🎤 vardır. Onunla dikte de edebilirsin.', 'muted small')),
    ctx.content.writing.tasks.map((t) => {
      const done = p.writeDone[t.id];
      return h('button', { class: 'item', type: 'button', onclick: () => ctx.go(`#/schreiben/${t.id}`) },
        h('span', { class: 'item-ic' }, t.icon),
        h('span', { class: 'item-main' }, h('span', { class: 'de' }, t.title), h('span', { class: 'tr' }, t.titleTr), h('span', { class: 'muted small' }, '⭐'.repeat(t.level), done ? ` · ✔ ${done.count}× geübt` : '')),
        h('span', { class: 'item-go' }, '›'));
    })));
}

export function writeView(root, id) {
  const t = ctx.content.writing.tasks.find((x) => x.id === id);
  root.append(header(t ? t.title : 'Schreiben', t ? t.titleTr : 'Yazma', '#/schreiben'));
  const main = h('main', { class: 'page' });
  root.append(main);
  if (!t) { main.append(bi('Diese Aufgabe gibt es nicht.', 'Bu görev yok.')); return; }
  const p = store.get();
  const items = t.kind === 'set' ? t.items : [t.ex];
  let i = 0;
  let ok = 0;
  const next = () => {
    main.replaceChildren();
    if (i >= items.length) {
      const rec = p.writeDone[t.id] || { count: 0 };
      rec.count++;
      rec.d = Date.now();
      rec.ok = ok;
      p.writeDone[t.id] = rec;
      store.save();
      main.append(h('div', { class: 'card summary' }, h('div', { class: 'hero-ic' }, '✍️'), bi(items.length > 1 ? `${ok} von ${items.length} richtig.` : ok ? 'Gut geschrieben!' : 'Geübt! Schau dir die Verbesserungen noch einmal an.', items.length > 1 ? `${items.length} görevden ${ok} doğru.` : ok ? 'Güzel yazdın!' : 'Çalıştın! Düzeltmelere bir kez daha bak.', 'big'),
        btn('🔁', 'Nochmal', 'Tekrar', () => { root.replaceChildren(); writeView(root, id); }),
        btn('✍️', 'Andere Aufgabe', 'Başka görev', () => ctx.go('#/schreiben'), 'primary')));
      return;
    }
    if (items.length > 1) main.append(h('div', { class: 'prog-lbl small' }, `${i + 1} / ${items.length}`));
    main.append(renderExercise({ ...items[i], skill: items[i].skill || 'schreiben' }, { focus: items[i].focus, onDone: (r) => {
      if (r.correct) ok++;
      store.recordAttempt({ skill: 'schreiben', k: `write:${t.id}:${i}`, help: r.help, correct: !!r.correct });
      i++;
      next();
    } }));
  };
  next();
}

// ---------- Fortschritt ----------
export function progressView(root) {
  const p = store.get();
  const stats = skillStats(p);
  const units = ctx.content.units.units;
  const done = units.filter((u) => unitState(p, u.id).status === 'beherrscht');
  const c = counts(p.srs);
  const errs = Object.values(p.errors).sort((a, b) => b.last - a.last);
  const looked = Object.entries(p.looked).sort((a, b) => b[1] - a[1]).slice(0, 8);
  root.append(header('Mein Fortschritt', 'İlerlemem'), h('main', { class: 'page' },
    h('div', { class: 'card' }, bi('Hier siehst du ehrlich, was du allein kannst – nicht nur eine Prozentzahl.', 'Burada tek başına neler yapabildiğini dürüstçe görürsün – sadece bir yüzde değil.'),
      trBox('„selbstständig“ = ipucu olmadan doğru. „nach Tipp“ = ipucundan sonra doğru. „mit Hilfe“ = çözüm gösterildi veya henüz olmadı. „später wieder allein“ = başka bir günde yine tek başına doğru – en önemli ölçü budur.', 'Was bedeuten die Zahlen?', 'Sayılar ne demek?')),
    h('h2', { class: 'sec' }, 'Fähigkeiten', h('span', { class: 'tr' }, ' · Beceriler')),
    SKILLS.map((s) => {
      const st = stats[s.id];
      const pl = p.placement?.areas?.[s.id];
      return h('div', { class: 'card skill' },
        h('div', { class: 'prow-head' }, h('span', { class: 'ic' }, s.icon), h('b', {}, s.de), h('span', { class: 'tr' }, ` · ${s.tr}`)),
        st.rate != null ? h('div', {}, bar(Math.round(st.rate * 10), 10, s.de), h('div', { class: 'muted small' }, `Zuletzt ${Math.round(st.rate * 100)} % allein richtig (letzte ${st.recent.length})`)) : bi('Noch keine Übungen.', 'Henüz alıştırma yok.', 'muted small'),
        st.total ? h('div', { class: 'stat4' },
          h('div', {}, h('b', {}, String(st.mitHilfe)), h('small', {}, 'mit Hilfe')),
          h('div', {}, h('b', {}, String(st.nachTipp)), h('small', {}, 'nach Tipp')),
          h('div', {}, h('b', {}, String(st.selbst)), h('small', {}, 'selbstständig')),
          h('div', {}, h('b', {}, String(st.spaeter)), h('small', {}, 'später wieder allein'))) : null,
        pl && pl.level != null ? h('div', { class: 'muted small' }, `Einstufung: ${LEVELS[pl.level].de}${pl.provisional ? ' (vorläufig)' : ''}`) : null);
    }),
    h('h2', { class: 'sec' }, 'Lerneinheiten', h('span', { class: 'tr' }, ' · Üniteler')),
    h('div', { class: 'card' }, bi(`${done.length} von ${units.length} geschafft`, `${units.length} üniteden ${done.length} tanesi tamam`), bar(done.length, units.length, 'Einheiten'),
      h('ul', { class: 'ulist' }, ctx.content.units.order.map((id) => {
        const u = ctx.unitsById.get(id);
        const st = unitState(p, id);
        const s = UNIT_STATUS[st.status] || UNIT_STATUS.neu;
        return h('li', {}, s.icon, ' ', u.title, h('span', { class: 'muted small' }, ` – ${s.de}${st.transferAt ? (st.transferOk === false ? ' · Transfer noch schwer' : ' · 🔁 Transfer geschafft') : ''}`));
      }))),
    h('h2', { class: 'sec' }, 'Wörter und Satzmuster', h('span', { class: 'tr' }, ' · Kelimeler ve kalıplar')),
    h('div', { class: 'card' }, h('div', { class: 'stat5' }, Object.entries(c).map(([k, v]) => h('div', {}, h('span', {}, STATUS_TEXT[k].icon), h('b', {}, String(v)), h('small', {}, STATUS_TEXT[k].de), h('small', { class: 'tr' }, STATUS_TEXT[k].tr))))),
    h('h2', { class: 'sec' }, 'Fehler, an denen wir arbeiten', h('span', { class: 'tr' }, ' · Üzerinde çalıştığımız hatalar')),
    h('div', { class: 'card' }, errs.length ? errs.map((r) => h('details', { class: 'errrow' },
      h('summary', {}, h('b', {}, CATEGORIES[r.cat].de), ` · ${r.count}× · `, h('span', { class: `st st-${r.status}` }, STATUS[r.status].de)),
      h('div', { class: 'tr' }, CATEGORIES[r.cat].tr, ' · ', STATUS[r.status].tr),
      r.ex[0] ? h('div', { class: 'corr' }, h('div', { class: 'muted small' }, `„${r.ex[0].o}“`), r.ex[0].c ? sentence(r.ex[0].c) : null) : null,
      bi(RULES[r.rule].de, RULES[r.rule].tr, 'small'))) : bi('Noch keine Fehler gespeichert.', 'Henüz kayıtlı hata yok.', 'muted'),
      bi('Ein Fehler zählt erst als „kommt öfter vor“, wenn er an mindestens zwei Tagen passiert ist.', 'Bir hata ancak en az iki farklı günde olursa „sık oluyor“ sayılır.', 'muted small')),
    looked.length ? h('div', {}, h('h2', { class: 'sec' }, 'Oft nachgeschlagen', h('span', { class: 'tr' }, ' · Sık bakılan kelimeler')),
      h('div', { class: 'card' }, h('div', { class: 'chips' }, looked.map(([w, n]) => h('span', { class: 'chip static' }, `${w} (${n}×)`))))) : null,
    h('h2', { class: 'sec' }, 'Einstufung', h('span', { class: 'tr' }, ' · Seviye belirleme')),
    p.placement ? profileCard(p.placement) : bi('Noch keine Einstufung.', 'Henüz seviye belirleme yok.', 'muted'),
    btn('🧭', p.placement ? 'Einstufung wiederholen' : 'Einstufung starten', p.placement ? 'Seviye belirlemeyi tekrarla' : 'Seviye belirlemeyi başlat', () => { p.placementRun = null; store.save(); ctx.go('#/einstufung'); }),
    btn('💾', 'Daten sichern', 'Verileri yedekle', () => doExport())));
}

export function profileView(root, params) {
  const p = store.get();
  root.append(header('Kompetenzprofil', 'Yetkinlik profili'), h('main', { class: 'page' },
    params.get('neu') ? h('div', { class: 'card hero' }, h('div', { class: 'hero-ic' }, '🎉'), bi('Einstufung geschafft! Danke.', 'Seviye belirleme bitti! Teşekkürler.', 'big'), bi('Jetzt planen wir deinen Weg.', 'Şimdi yolunu planlıyoruz.')) : null,
    p.placement ? profileCard(p.placement) : bi('Noch keine Einstufung.', 'Henüz seviye belirleme yok.'),
    btn('▶️', 'Zu meinem Lernplan', 'Öğrenme planıma git', () => ctx.go('#/home'), 'primary big')));
}

// ---------- Daten sichern/laden ----------
export function doExport() {
  const data = store.exportJSON();
  const blob = new Blob([data], { type: 'application/json' });
  const a = h('a', { href: URL.createObjectURL(blob), download: `deutsch-lernen-sicherung-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('Sicherung gespeichert. / Yedek kaydedildi.');
}

function doImport() {
  const inp = h('input', { type: 'file', accept: 'application/json,.json', style: 'display:none' });
  inp.addEventListener('change', async () => {
    const f = inp.files && inp.files[0];
    if (!f) return;
    try {
      const txt = await f.text();
      const ok = await confirmBox('Sicherung laden? Dein jetziger Stand wird ersetzt.', 'Yedek yüklensin mi? Şimdiki durumun değiştirilecek.', 'Laden', 'Yükle');
      if (!ok) return;
      await store.importJSON(txt);
      toast('Sicherung geladen. / Yedek yüklendi.');
      ctx.go('#/home');
    } catch (e) {
      toast(e.message || 'Fehler beim Laden', 4000);
    }
    inp.remove();
  });
  document.body.append(inp);
  inp.click();
}

// ---------- Einstellungen ----------
export function settingsView(root) {
  const p = store.get();
  const s = p.settings;
  const rateLbl = h('span', {}, rateText(s.rate));
  function rateText(r) { return r <= 0.7 ? 'sehr langsam · çok yavaş' : r <= 0.85 ? 'langsam · yavaş' : r <= 1 ? 'normal' : 'schnell · hızlı'; }
  const rate = h('input', { type: 'range', min: '0.5', max: '1.2', step: '0.05', value: String(s.rate), 'aria-label': 'Sprechtempo' });
  rate.addEventListener('input', () => { s.rate = parseFloat(rate.value); tts.setRate(s.rate); rateLbl.textContent = rateText(s.rate); store.save(); });
  const fontBtns = [1, 1.15, 1.3].map((f, i) => h('button', { type: 'button', class: `opt small ${s.fontScale === f ? 'sel' : ''}`, onclick: (e) => {
    s.fontScale = f; document.documentElement.style.setProperty('--fs', String(f)); store.save();
    e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('sel')); e.currentTarget.classList.add('sel');
  } }, ['A', 'A+', 'A++'][i]));
  const micBox = h('div', {});
  const tech = techStatus();
  root.append(header('Einstellungen', 'Ayarlar'), h('main', { class: 'page' },
    h('div', { class: 'card' }, h('div', { class: 'lab' }, '🔊 Sprechtempo · Konuşma hızı'), rate, h('div', { class: 'muted small' }, rateLbl),
      tts.supported ? btn('▶️', 'Stimme testen', 'Sesi dene', () => tts.speak('Guten Tag! Ich spreche jetzt so schnell.')) : bi('Sprachausgabe ist auf diesem Gerät nicht verfügbar.', 'Bu cihazda sesli okuma yok.', 'warn small')),
    h('div', { class: 'card' }, h('div', { class: 'lab' }, '🔠 Schriftgröße · Yazı boyutu'), h('div', { class: 'seg3' }, fontBtns)),
    h('div', { class: 'card' }, h('div', { class: 'lab' }, '🎤 Mikrofon testen · Mikrofonu dene'),
      stt.supported ? null : bi('Spracherkennung gibt es in diesem Browser nicht. Tipp: das 🎤 auf der Tastatur benutzen.', 'Bu tarayıcıda ses tanıma yok. İpucu: klavyedeki 🎤 düğmesini kullan.', 'warn small'),
      s.micConsent === false ? btn('🎤', 'Mikrofon wieder erlauben', 'Mikrofona tekrar izin ver', () => { s.micConsent = null; store.save(); ctx.go('#/einstellungen?r=' + Date.now()); }) : null,
      btn('🎙️', 'Test starten', 'Testi başlat', () => {
        micBox.replaceChildren(bi('Sag zum Beispiel: „Guten Morgen, wie geht es Ihnen?“', 'Örneğin şunu söyle: „Guten Morgen, wie geht es Ihnen?“', 'small'), voiceInput({ onText: (t, m) => {
          micBox.replaceChildren(bi(`Erkannt: „${t}“`, m.source === 'voice' ? 'Ses tanıma çalışıyor ✔' : 'Klavyeyle girildi', 'ok'));
        } }));
      }), micBox),
    h('div', { class: 'card' }, h('div', { class: 'lab' }, '💾 Daten · Veriler'),
      bi('Dein Lernstand ist nur auf diesem Gerät gespeichert. Mach ab und zu eine Sicherung – z. B. bevor du das Handy wechselst.', 'Öğrenme durumun sadece bu cihazda kayıtlı. Arada bir yedek al – örneğin telefon değiştirmeden önce.', 'small'),
      btn('⬇️', 'Sicherung speichern', 'Yedek kaydet', doExport),
      btn('⬆️', 'Sicherung laden', 'Yedek yükle', doImport),
      btn('🗑️', 'Alles löschen', 'Hepsini sil', async () => {
        const ok = await confirmBox('Wirklich alles löschen? Das kann man nicht rückgängig machen.', 'Gerçekten her şey silinsin mi? Bu geri alınamaz.', 'Löschen', 'Sil');
        if (ok) { await store.reset(); toast('Gelöscht. / Silindi.'); ctx.go('#/start'); }
      }, 'danger')),
    h('div', { class: 'card' }, h('div', { class: 'lab' }, '🛠️ Technik auf diesem Gerät · Bu cihazdaki teknik'),
      h('table', { class: 'tech' }, h('tbody', {}, tech.map(([k, v, ok]) => h('tr', {}, h('td', {}, k), h('td', { class: ok === true ? 'ok' : ok === false ? 'no' : '' }, v)))))),
    btn('🔒', 'Datenschutz', 'Gizlilik', () => ctx.go('#/datenschutz')),
    btn('👋', 'Einführung nochmal zeigen', 'Tanıtımı tekrar göster', () => ctx.go('#/start')),
    h('div', { class: 'muted small center' }, `Version ${APP_VERSION} · kostenlos · ohne Werbung · ohne Konto`)));
}

function techStatus() {
  const rows = [];
  rows.push(['Sprachausgabe (Vorlesen)', tts.supported ? (tts.hasGerman ? `ja – ${tts.voiceName}` : 'ja, aber keine deutsche Stimme gefunden') : 'nein', tts.supported && tts.hasGerman]);
  rows.push(['Spracherkennung (Mikrofon)', stt.supported ? 'ja (braucht meist Internet)' : 'nein – bitte Tastatur benutzen', stt.supported]);
  rows.push(['Offline nutzbar', 'serviceWorker' in navigator ? (navigator.serviceWorker.controller ? 'ja – App ist gespeichert' : 'nach dem ersten Neuladen') : 'nein', 'serviceWorker' in navigator ? !!navigator.serviceWorker.controller || null : false]);
  rows.push(['Speicher', store.getBackend() === 'indexeddb' ? 'IndexedDB (auf dem Gerät)' : store.getBackend() === 'localstorage' ? 'localStorage (auf dem Gerät)' : 'nur vorübergehend!', store.getBackend() !== 'memory']);
  rows.push(['Als App installiert', matchMedia('(display-mode: standalone)').matches || navigator.standalone ? 'ja' : 'nein (im Browser geöffnet)', null]);
  rows.push(['Internet', navigator.onLine ? 'verbunden' : 'offline', null]);
  return rows;
}

// ---------- Datenschutz ----------
export function privacyView(root) {
  root.append(header('Datenschutz', 'Gizlilik', '#/einstellungen'), h('main', { class: 'page' },
    h('div', { class: 'card prose' },
      bi('Kurz gesagt', 'Kısaca', 'big'),
      h('ul', {},
        h('li', {}, 'Kein Konto, keine Anmeldung, keine Werbung, kein Tracking.', h('div', { class: 'tr' }, 'Hesap yok, kayıt yok, reklam yok, takip yok.')),
        h('li', {}, 'Dein Lernstand bleibt auf deinem Gerät (im Browser-Speicher).', h('div', { class: 'tr' }, 'Öğrenme durumun cihazında (tarayıcı hafızasında) kalır.')),
        h('li', {}, 'Die App schickt deine Antworten an keinen Server.', h('div', { class: 'tr' }, 'Uygulama cevaplarını hiçbir sunucuya göndermez.')),
        h('li', {}, 'Ausnahme Mikrofon: Die Spracherkennung macht der Browser. Er schickt die Aufnahme oft an seinen Anbieter (Android/Chrome: meist Google; iPhone/Safari: Apple). Das kann die App nicht ändern. Du kannst immer die Tastatur benutzen.', h('div', { class: 'tr' }, 'İstisna mikrofon: Ses tanımayı tarayıcı yapar. Kaydı genellikle kendi sağlayıcısına gönderir (Android/Chrome: çoğunlukla Google; iPhone/Safari: Apple). Uygulama bunu değiştiremez. Her zaman klavyeyi kullanabilirsin.')),
        h('li', {}, 'Die App speichert keine Sprachaufnahmen.', h('div', { class: 'tr' }, 'Uygulama ses kaydı saklamaz.')),
        h('li', {}, 'Beim Vorlesen benutzt der Browser die Stimmen des Telefons. Manche Stimmen arbeiten online.', h('div', { class: 'tr' }, 'Sesli okumada tarayıcı telefonun seslerini kullanır. Bazı sesler internetle çalışır.')),
        h('li', {}, 'Du kannst alles sichern (Datei) und alles löschen – in den Einstellungen.', h('div', { class: 'tr' }, 'Ayarlardan her şeyi yedekleyebilir (dosya) ve silebilirsin.'))),
      bi('Gespeichert werden: Lernstand, Fehlerbeispiele (deine Sätze mit Fehlern, damit wir sie üben können), Wiederholungsplan, Einstellungen. Formular-Übungen werden nicht gespeichert.', 'Kaydedilenler: öğrenme durumu, hata örnekleri (çalışabilmemiz için hatalı cümlelerin), tekrar planı, ayarlar. Form alıştırmaları kaydedilmez.', 'small'))));
}

// ---------- Begrüßung ----------
export function onboardingView(root) {
  const p = store.get();
  let i = 0;
  const screens = [
    () => h('div', { class: 'card hero' }, h('div', { class: 'hero-ic big' }, '👋'),
      h('h1', { lang: 'tr', class: 'tr-main big' }, 'Merhaba!'),
      h('p', { lang: 'tr', class: 'tr-main' }, 'Bu uygulama Almancanı adım adım geliştirmene yardım eder: doktorda, bankada, alışverişte, işte ve yazarken.'),
      h('p', { class: 'muted' }, 'Hallo! Diese App hilft dir, dein Deutsch Schritt für Schritt zu verbessern.'),
      h('p', { lang: 'tr', class: 'tr-main small' }, 'Ücretsiz. Reklam yok. Hesap gerekmez. Bilgilerin telefonunda kalır.')),
    () => h('div', { class: 'card' }, h('h2', { lang: 'tr', class: 'tr-main' }, 'Nasıl kullanılır?'),
      h('ul', { class: 'howto' },
        h('li', {}, h('span', { class: 'big-ic' }, '🔊'), h('span', { lang: 'tr' }, 'Dinlemek için bu düğmeye bas.')),
        h('li', {}, h('span', { class: 'big-ic' }, '👆'), h('span', { lang: 'tr' }, 'Bir kelimeye dokun: Türkçesi ve açıklaması çıkar.')),
        h('li', {}, h('span', { class: 'big-ic' }, '🧩'), h('span', { lang: 'tr' }, 'Cümlenin nasıl kurulduğunu gösterir.')),
        h('li', {}, h('span', { class: 'big-ic' }, '🇹🇷'), h('span', { lang: 'tr' }, 'Zor bir şeyi Türkçe açıklar.')),
        h('li', {}, h('span', { class: 'big-ic' }, '🎤'), h('span', { lang: 'tr' }, 'Uygulamayla konuş. İstersen yazarak da cevap verebilirsin.')),
        h('li', {}, h('span', { class: 'big-ic' }, '💡'), h('span', { lang: 'tr' }, 'Takılırsan ipucu al.'))),
      tts.supported ? btn('🔊', 'Probier es aus', 'Dene', () => tts.speak('Hallo! Schön, dass du da bist.')) : null),
    () => h('div', { class: 'card hero' }, h('div', { class: 'hero-ic big' }, '🧭'),
      h('h2', { lang: 'tr', class: 'tr-main' }, 'Önce ne bildiğine bakalım'),
      h('p', { lang: 'tr', class: 'tr-main' }, 'Bu bir sınav değil! Sen zaten çok Almanca biliyorsun. Kısa görevlerle neleri iyi yaptığını ve neleri çalışmamız gerektiğini buluruz. Sonra sana özel bir plan yapıyoruz.'),
      h('p', { class: 'muted' }, 'Das ist keine Prüfung. Wir finden heraus, was du schon gut kannst – und was wir üben.')),
  ];
  const main = h('main', { class: 'page onboarding' });
  root.append(main);
  const render = () => {
    main.replaceChildren(h('div', { class: 'dots', 'aria-hidden': 'true' }, screens.map((_, k) => h('span', { class: k === i ? 'on' : '' }))), screens[i]());
    if (i < screens.length - 1) main.append(btn('➜', 'Weiter', 'Devam', () => { i++; render(); }, 'primary big'));
    else {
      main.append(btn('▶️', 'Einstufung starten', 'Seviye belirlemeyi başlat', () => { p.settings.onboarded = true; store.save(); store.requestPersist(); ctx.go('#/einstufung'); }, 'primary big'),
        btn('🏠', 'Später – erst umschauen', 'Sonra – önce etrafa bak', () => { p.settings.onboarded = true; store.save(); store.requestPersist(); ctx.go('#/home'); }));
    }
    if (i > 0) main.append(h('button', { class: 'linkbtn', type: 'button', onclick: () => { i--; render(); } }, '← Zurück · Geri'));
  };
  render();
}

export { fmtDate };
