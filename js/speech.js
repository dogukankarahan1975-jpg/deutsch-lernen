// speech.js – Sprachausgabe (Text → Sprache) und Spracherkennung (Sprache → Text)
// über die kostenlose Web Speech API des Browsers. Mit Ersatzlösungen,
// wenn eine Funktion fehlt. Die App behauptet nie, etwas sicher erkannt zu
// haben, wenn die Erkennung unsicher ist.

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

let voices = [];
let deVoice = null;
let trVoice = null;
let rateBase = 0.85;
let speaking = false;

function pickVoices() {
  if (!window.speechSynthesis || typeof window.speechSynthesis.getVoices !== 'function') return;
  voices = window.speechSynthesis.getVoices() || [];
  const de = voices.filter((v) => /^de(-|_|$)/i.test(v.lang));
  // lokale Stimmen bevorzugen (funktionieren offline)
  deVoice = de.find((v) => v.localService && /de-DE/i.test(v.lang)) || de.find((v) => /de-DE/i.test(v.lang)) || de[0] || null;
  const tr = voices.filter((v) => /^tr/i.test(v.lang));
  trVoice = tr.find((v) => v.localService) || tr[0] || null;
}

export const tts = {
  get supported() {
    return typeof window !== 'undefined' && !!window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function';
  },
  get hasGerman() {
    return !!deVoice;
  },
  get hasTurkish() {
    return !!trVoice;
  },
  get voiceName() {
    return deVoice ? `${deVoice.name}${deVoice.localService ? '' : ' (online)'}` : null;
  },
  get voiceLocal() {
    return deVoice ? !!deVoice.localService : null;
  },
  get speaking() {
    return speaking;
  },
  init() {
    if (!this.supported) return;
    pickVoices();
    window.speechSynthesis.onvoiceschanged = pickVoices;
    // manche Browser liefern Stimmen erst später
    setTimeout(pickVoices, 500);
    setTimeout(pickVoices, 2000);
  },
  setRate(r) {
    rateBase = r;
  },
  getRate() {
    return rateBase;
  },
  /** Text vorlesen. Liefert ein Promise, das nach dem Sprechen erfüllt wird. */
  speak(text, { lang = 'de-DE', slow = false, rate } = {}) {
    return new Promise((resolve) => {
      if (!this.supported || !text) return resolve(false);
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        const v = lang.startsWith('tr') ? trVoice : deVoice;
        if (v) u.voice = v;
        u.rate = rate || (slow ? Math.max(0.5, rateBase - 0.2) : rateBase);
        u.pitch = 1;
        let done = false;
        const finish = (ok) => {
          if (done) return;
          done = true;
          speaking = false;
          resolve(ok);
        };
        u.onend = () => finish(true);
        u.onerror = () => finish(false);
        speaking = true;
        window.speechSynthesis.speak(u);
        // Sicherheitsnetz: manche Browser melden das Ende nicht
        setTimeout(() => finish(true), Math.min(20000, 1500 + text.length * 120 / (u.rate || 1)));
      } catch {
        speaking = false;
        resolve(false);
      }
    });
  },
  stop() {
    if (this.supported) window.speechSynthesis.cancel();
    speaking = false;
  },
};

// ---------- Spracherkennung ----------
const ERR = {
  'not-allowed': { de: 'Das Mikrofon ist nicht erlaubt. Du kannst es in den Einstellungen des Telefons erlauben – oder die Tastatur benutzen.', tr: 'Mikrofon izni yok. Telefon ayarlarından izin verebilir veya klavyeyi kullanabilirsin.' },
  'service-not-allowed': { de: 'Spracherkennung ist hier nicht möglich. Tipp: Öffne die App direkt im Browser (Safari/Chrome) oder benutze die Tastatur (auch das Mikrofon auf der Tastatur).', tr: 'Ses tanıma burada kullanılamıyor. İpucu: Uygulamayı doğrudan tarayıcıda (Safari/Chrome) aç veya klavyeyi (klavyedeki mikrofonu da) kullan.' },
  'no-speech': { de: 'Ich habe nichts gehört. Bitte noch einmal – etwas lauter.', tr: 'Hiçbir şey duymadım. Lütfen bir kez daha – biraz daha yüksek sesle.' },
  'audio-capture': { de: 'Kein Mikrofon gefunden.', tr: 'Mikrofon bulunamadı.' },
  network: { de: 'Die Spracherkennung braucht Internet. Bitte Internet prüfen oder die Tastatur benutzen.', tr: 'Ses tanıma için internet gerekli. İnterneti kontrol et veya klavyeyi kullan.' },
  aborted: { de: 'Aufnahme abgebrochen.', tr: 'Kayıt iptal edildi.' },
  'language-not-supported': { de: 'Deutsch wird von der Spracherkennung auf diesem Gerät nicht unterstützt.', tr: 'Bu cihazda ses tanıma Almancayı desteklemiyor.' },
  timeout: { de: 'Die Aufnahme hat zu lange gedauert. Bitte noch einmal.', tr: 'Kayıt çok uzun sürdü. Lütfen tekrar dene.' },
  unknown: { de: 'Die Spracherkennung hat nicht geklappt. Bitte noch einmal oder die Tastatur benutzen.', tr: 'Ses tanıma çalışmadı. Lütfen tekrar dene veya klavyeyi kullan.' },
};

let active = null;

export const stt = {
  get supported() {
    return !!SR;
  },
  get listening() {
    return !!active;
  },
  /**
   * Einmal zuhören. Ergebnis: { text, confidence (0–1 oder null), alternatives: [] }
   * confidence = null heißt: der Browser sagt nicht, wie sicher er ist.
   */
  listen({ lang = 'de-DE', onInterim, maxMs = 15000 } = {}) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject({ code: 'unsupported', ...ERR.unknown });
      try {
        if (active) active.abort();
      } catch { /* egal */ }
      const rec = new SR();
      active = rec;
      rec.lang = lang;
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      rec.continuous = false;
      let finalText = '';
      let conf = null;
      let alts = [];
      let settled = false;
      const timer = setTimeout(() => {
        try { rec.stop(); } catch { /* egal */ }
      }, maxMs);
      const done = (fn, val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        active = null;
        fn(val);
      };
      rec.onresult = (ev) => {
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const r = ev.results[i];
          if (r.isFinal) {
            finalText += r[0].transcript;
            const c = typeof r[0].confidence === 'number' ? r[0].confidence : null;
            // Einige Browser melden 0, wenn sie es nicht wissen
            conf = c && c > 0 ? c : null;
            alts = Array.from(r).map((a) => a.transcript).slice(1);
          } else {
            interim += r[0].transcript;
          }
        }
        if (onInterim) onInterim(finalText + interim);
      };
      rec.onerror = (ev) => {
        const code = ev.error || 'unknown';
        done(reject, { code, ...(ERR[code] || ERR.unknown) });
      };
      rec.onend = () => {
        if (finalText.trim()) done(resolve, { text: finalText.trim(), confidence: conf, alternatives: alts });
        else done(reject, { code: 'no-speech', ...ERR['no-speech'] });
      };
      try {
        rec.start();
      } catch (e) {
        done(reject, { code: 'unknown', ...ERR.unknown, detail: String(e) });
      }
    });
  },
  stop() {
    try {
      if (active) active.stop();
    } catch { /* egal */ }
  },
};

/** Wie sicher ist die Erkennung? 'sicher' | 'unsicher' | 'unbekannt' */
export function confidenceLevel(conf) {
  if (conf == null) return 'unbekannt';
  if (conf >= 0.75) return 'sicher';
  return 'unsicher';
}
