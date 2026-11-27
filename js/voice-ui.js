// voice-ui.js – Eingabe per Stimme (mit Bestätigung) oder Tastatur.
// Grundsatz: Erst wenn die Lernerin bestätigt „Ja, das habe ich gesagt“,
// wird die Antwort bewertet. Unsichere Erkennung wird angezeigt.
import { h, bi, btn, openSheet, closeSheet } from './ui.js';
import { stt, confidenceLevel } from './speech.js';
import * as store from './store.js';

export function micConsentNeeded() {
  return stt.supported && store.get().settings.micConsent == null;
}

/** Einmalige Erklärung zum Mikrofon und Datenschutz. */
export function askMicConsent() {
  return new Promise((resolve) => {
    const p = store.get();
    openSheet(h('div', {},
      bi('Sprechen mit dem Mikrofon', 'Mikrofonla konuşmak', 'big'),
      bi('Dein Telefon macht aus deiner Stimme Text. Dafür schickt der Browser die Aufnahme oft an seinen Anbieter (bei Android meist Google, beim iPhone Apple). Diese App speichert keine Aufnahmen und schickt nichts an andere.',
        'Telefonun sesini yazıya çevirir. Bunun için tarayıcı kaydı genellikle kendi sağlayıcısına gönderir (Android\'de çoğunlukla Google, iPhone\'da Apple). Bu uygulama ses kaydı saklamaz ve başka kimseye bir şey göndermez.'),
      bi('Dafür brauchst du meistens Internet. Du kannst immer auch tippen.', 'Bunun için çoğu zaman internet gerekir. Her zaman yazarak da cevap verebilirsin.', 'muted'),
      h('div', { class: 'col gap' },
        btn('🎤', 'Verstanden – Mikrofon benutzen', 'Anladım – mikrofonu kullan', () => { p.settings.micConsent = true; store.save(); closeSheet(); resolve(true); }, 'primary'),
        btn('⌨️', 'Nein, nur Tastatur', 'Hayır, sadece klavye', () => { p.settings.micConsent = false; store.save(); closeSheet(); resolve(false); }))), { title: 'Mikrofon' });
  });
}

/**
 * Eingabefeld für Antworten.
 * onText(text, { source, confidence }) wird erst nach Bestätigung aufgerufen.
 */
export function voiceInput({ onText, placeholder = 'Deine Antwort … / Cevabın …', preferType = false, multiline = false } = {}) {
  const p = store.get();
  const canVoice = () => stt.supported && p.settings.micConsent !== false;
  const wrap = h('div', { class: 'vin' });
  const status = h('div', { class: 'vin-status', 'aria-live': 'polite' });
  const area = h('div', { class: 'vin-area' });

  function showButtons() {
    area.replaceChildren();
    status.replaceChildren();
    const row = h('div', { class: 'vin-row' });
    if (canVoice()) {
      row.append(h('button', { class: 'mic', type: 'button', 'aria-label': 'Sprechen / Konuş', onclick: startVoice }, '🎤', h('span', {}, 'Sprechen'), h('small', {}, 'Konuş')));
    }
    row.append(h('button', { class: 'kbd', type: 'button', 'aria-label': 'Tippen / Yaz', onclick: () => showKeyboard('') }, '⌨️', h('span', {}, 'Tippen'), h('small', {}, 'Yaz')));
    area.append(row);
    if (!stt.supported) {
      area.append(bi('Spracherkennung gibt es in diesem Browser nicht. Tipp: Auf der Tastatur ist oft ein 🎤 – damit kannst du auch sprechen.',
        'Bu tarayıcıda ses tanıma yok. İpucu: Klavyede genelde bir 🎤 vardır – onunla da konuşabilirsin.', 'muted small'));
    }
  }

  async function startVoice() {
    if (micConsentNeeded()) {
      const ok = await askMicConsent();
      if (!ok) return showButtons();
    }
    area.replaceChildren();
    const live = h('div', { class: 'vin-live' }, '…');
    const stop = h('button', { class: 'mic on', type: 'button', onclick: () => stt.stop() }, '⏹', h('span', {}, 'Fertig'), h('small', {}, 'Bitti'));
    status.replaceChildren(bi('Ich höre zu … Sprich jetzt.', 'Dinliyorum … Şimdi konuş.'));
    area.append(live, stop);
    try {
      const res = await stt.listen({ onInterim: (t) => { live.textContent = t || '…'; } });
      confirm(res.text, res.confidence);
    } catch (err) {
      status.replaceChildren(bi(err.de || 'Fehler', err.tr || 'Hata', 'warn'));
      area.replaceChildren();
      const row = h('div', { class: 'vin-row' },
        h('button', { class: 'mic', type: 'button', onclick: startVoice }, '🔁', h('span', {}, 'Nochmal'), h('small', {}, 'Tekrar')),
        h('button', { class: 'kbd', type: 'button', onclick: () => showKeyboard('') }, '⌨️', h('span', {}, 'Tippen'), h('small', {}, 'Yaz')));
      area.append(row);
    }
  }

  function confirm(text, conf) {
    const lvl = confidenceLevel(conf);
    const badge = {
      sicher: bi('Ich habe dich gut verstanden.', 'Seni iyi anladım.', 'ok small'),
      unsicher: bi('Ich bin nicht sicher, ob ich dich richtig verstanden habe.', 'Seni doğru anladığımdan emin değilim.', 'warn small'),
      unbekannt: bi('Bitte prüfe: Stimmt der Text?', 'Lütfen kontrol et: Yazı doğru mu?', 'muted small'),
    }[lvl];
    status.replaceChildren(badge);
    area.replaceChildren(
      h('div', { class: 'vin-heard' }, h('div', { class: 'lab' }, 'Ich habe gehört · Duyduğum:'), h('div', { class: 'heard' }, `„${text}“`)),
      bi('Hast du das gesagt?', 'Bunu mu söyledin?'),
      h('div', { class: 'col gap' },
        btn('✔', 'Ja, das habe ich gesagt', 'Evet, bunu söyledim', () => { area.replaceChildren(); status.replaceChildren(); onText(text, { source: 'voice', confidence: conf }); }, 'primary'),
        h('div', { class: 'row gap' },
          btn('🔁', 'Nochmal sprechen', 'Tekrar konuş', startVoice),
          btn('✏️', 'Text ändern', 'Düzelt', () => showKeyboard(text)))));
  }

  function showKeyboard(initial) {
    status.replaceChildren();
    const inp = multiline
      ? h('textarea', { class: 'inp', rows: 4, placeholder, autocapitalize: 'sentences', spellcheck: 'false', 'aria-label': 'Antwort' })
      : h('input', { class: 'inp', type: 'text', placeholder, autocapitalize: 'sentences', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Antwort', enterkeyhint: 'done' });
    inp.value = initial || '';
    const send = () => {
      const v = inp.value.trim();
      if (!v) { inp.focus(); return; }
      area.replaceChildren();
      onText(v, { source: 'keyboard', confidence: null });
    };
    if (!multiline) inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
    area.replaceChildren(inp, h('div', { class: 'row gap' },
      btn('✔', 'Fertig', 'Tamam', send, 'primary'),
      canVoice() ? btn('🎤', 'Lieber sprechen', 'Konuşmayı tercih et', startVoice) : null));
    setTimeout(() => inp.focus(), 50);
  }

  wrap.append(status, area);
  wrap.reset = () => (preferType || !canVoice() ? showKeyboard('') : showButtons());
  wrap.reset();
  return wrap;
}
