# 🇩🇪 Deutsch lernen – Almanca öğren

Kostenlose Lern-App für Deutsch als Zweitsprache – gemacht für eine erwachsene Lernerin mit Türkisch als Muttersprache, die schon lange in Deutschland lebt und im Alltag Deutsch spricht, aber Grammatik, Lesen und Schreiben gezielt verbessern möchte.

**Ziel:** selbstständig zum Arzt, zur Bank, Briefe und Rechnungen verstehen, Formulare ausfüllen, Nachrichten schreiben – und an einer Supermarktkasse arbeiten.

> Türkçe: Ücretsiz Almanca öğrenme uygulaması. Reklam yok, hesap yok. Bilgiler telefonda kalır.

**App öffnen:** <https://dogukankarahan1975-jpg.github.io/deutsch-lernen/>

---

## Was die App kann

- **Einstufung** in 7 Bereichen (Sprechen, Hören, Wörter, Lesen, Sätze bauen, Alltag, Schreiben) – getrennt bewertet, mit Kompetenzprofil
- **Persönlicher Lernplan**: „Heute für dich“ mit Begründung („Warum?“)
- **18 Lerneinheiten** mit je 10 Schritten – Grammatik über Alltagssituationen, ohne Fachwörter
- **Jedes Wort antippbar** (Türkisch, einfache Erklärung, Beispiel, der/die/das, Mehrzahl, Verbformen)
- **Satzanalyse** 🧩: „Wer? Was macht er/sie? Wann? Wohin?“
- **Sprechen** mit der App (Mikrofon oder Tastatur) in 11 Rollenspielen – Arzt, Bank, Bäckerei, Nachbarin, Kasse
- **Türkische Hilfe** jederzeit: „Türkçe anlat“, „Anlamadım“, „Daha yavaş“, „Tekrar“
- **Fehlerkorrektur** in drei Stufen (🟢 später, 🟠 kurz erklärt, 🔴 Missverständnis klären)
- **Wiederholen** zur richtigen Zeit – mit Erklärung, warum heute
- **Lesen** (10 Alltagstexte) und **Schreiben** (vom Wort bis zur E-Mail)
- **Fortschritt** ehrlich gemessen: mit Hilfe · nach Tipp · selbstständig · später wieder selbstständig
- Funktioniert **offline**, **Sicherung** und **Wiederherstellung** per Datei

Was die App **nicht** ist: Sie benutzt **keine KI-Sprachmodelle** (das würde Geld kosten oder Daten an Dritte schicken). Der „Lehrer“ ist regelbasiert und arbeitet mit vorbereiteten, geprüften Inhalten. Er erkennt typische Fehler – aber nicht alle. Details: [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md).

---

## 📱 Auf dem Handy installieren

### iPhone (Safari)
1. Den Link oben in **Safari** öffnen (nicht in Chrome oder WhatsApp).
2. Unten auf das **Teilen-Symbol** tippen (Viereck mit Pfeil nach oben).
3. Nach unten scrollen → **„Zum Home-Bildschirm“** tippen.
4. Oben rechts **„Hinzufügen“** tippen.
5. Die App „Deutsch“ liegt jetzt auf dem Home-Bildschirm.

Wichtig beim iPhone: Nur so bleiben die Lerndaten dauerhaft gespeichert. Falls das Mikrofon in der installierten App nicht geht: Link in Safari öffnen oder die Tastatur (mit 🎤-Diktat) benutzen.

### Android (Chrome)
1. Den Link in **Chrome** öffnen.
2. Oben rechts auf **⋮** (drei Punkte) tippen.
3. **„App installieren“** oder **„Zum Startbildschirm hinzufügen“** tippen.
4. **„Installieren“** bestätigen.

### 🇹🇷 Telefona kurulum (anne için)
**iPhone:** Linki **Safari**'de aç → alttaki **paylaş** düğmesine bas (yukarı oklu kare) → **„Ana Ekrana Ekle“** → **„Ekle“**.
**Android:** Linki **Chrome**'da aç → sağ üstteki **⋮** → **„Uygulamayı yükle“** veya **„Ana ekrana ekle“** → **„Yükle“**.
Sonra uygulamayı ana ekrandaki **„Deutsch“** simgesinden aç.

---

## 🛠️ Veröffentlichen mit GitHub Pages (einmalig)

1. Auf GitHub das Repository **deutsch-lernen** öffnen.
2. **Settings** (Zahnrad) → links **Pages**.
3. Bei **Source**: „Deploy from a branch“.
4. Bei **Branch**: `main` und Ordner `/ (root)` wählen → **Save**.
5. Nach 1–2 Minuten ist die App unter <https://dogukankarahan1975-jpg.github.io/deutsch-lernen/> erreichbar.

Das Repository muss **öffentlich** sein, damit GitHub Pages kostenlos ist. Öffentlich ist nur der Code – die Lerndaten bleiben auf dem Handy.

## ✏️ Änderungen und Updates

- Inhalte liegen in `content/` (JSON). Neue Wörter: `content/dictionary.json`; Einheiten: `content/units.json`; Gespräche: `content/dialogues.json`; Lesetexte: `content/texts.json`; Schreibaufgaben: `content/writing.json`; Einstufung: `content/placement.json`.
- **Nach jeder Änderung** in `sw.js` die Zeile `const VERSION = '1.0.0'` erhöhen (z. B. `1.0.1`). Dann zeigt die App auf dem Handy „Neue Version – Neu laden“.
- Neue Dateien zusätzlich in die Liste `ASSETS` in `sw.js` eintragen (ein Test prüft das).

### Aufbau einer Einheit (Kurzform)
```jsonc
{ "id": "arzt", "kind": "alltag", "level": 2, "icon": "🩺",
  "title": "…", "titleTr": "…", "goal": "…", "goalTr": "…", "why": "…", "whyTr": "…",
  "prereq": ["verb-platz-2"], "focus": ["hoeflichkeit"],
  "words": ["arzt", "termin"],              // IDs aus dictionary.json
  "explain": [{ "pic": "📞", "de": [{ "de": "Satz", "tr": "Çeviri", "parts": [["Ich","wer"],["gehe","verb"]] }], "text": "…", "textTr": "…", "compare": "DE↔TR" }],
  "explainAlt": [ … ], "examples": [ … ],
  "exercises": [{ "type": "choice", "q": "Ich ___ …", "opts": ["…"], "a": 0, "hint": "…", "hintTr": "…" }],
  "apply": { "type": "free", "mode": "speak", "prompt": "…", "need": [{ "label": "Termin", "any": ["termin"] }], "model": "…" },
  "final": [ …, { "type": "free", "transfer": true, … } ],
  "patterns": [{ "id": "p-arzt-1", "q": "Ich habe ___ gestern Fieber.", "a": "seit", "opts": ["seit","um"] }] }
```
Übungstypen: `choice`, `listen`, `order`, `type`, `dictation`, `match`, `speak`, `free`.

## 🧪 Tests

```bash
node --test tests/unit.test.mjs        # 61 Unit-Tests (keine Pakete nötig)
python3 -m http.server 8765 &          # lokaler Server
python3 tests/e2e.py                   # 45 Browser-Tests (Playwright + Chrome)
```
Ergebnisse: [TEST_REPORT.md](TEST_REPORT.md).

## 📚 Dokumentation

- [LEARNING_METHODOLOGY.md](LEARNING_METHODOLOGY.md) – Lernmethoden, Forschung, Grenzen
- [CURRICULUM.md](CURRICULUM.md) – Lehrplan, Reihenfolge, Abdeckung
- [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) – Technik, was offline/online/browserabhängig ist
- [PRIVACY.md](PRIVACY.md) – Datenschutz
- [TEST_REPORT.md](TEST_REPORT.md) – Testbericht
- [CHANGELOG.md](CHANGELOG.md) – Änderungen

## Kosten

0 €. Keine Abos, keine kostenpflichtigen Dienste, keine API-Schlüssel. Alle Inhalte sind selbst erstellt.
