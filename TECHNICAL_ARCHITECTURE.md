# Technische Architektur

## Entscheidung in einem Satz

Eine **statische Progressive Web App** (HTML, CSS, JavaScript-Module, **ohne Build-Schritt und ohne Bibliotheken**), gehostet auf **GitHub Pages**, Daten nur **lokal im Browser** (IndexedDB, Sicherungskopie in localStorage), offline-fähig per **Service Worker**, Sprache über die **Web Speech API** des Browsers – mit Ersatzlösungen.

## Warum so?

| Anforderung | Lösung | Begründung |
|---|---|---|
| Dauerhaft 0 € | GitHub Pages + nur statische Dateien | Kein Server, keine Datenbank, keine API-Schlüssel, nichts mit Kontingent. GitHub Pages ist für öffentliche Repositories kostenlos. |
| Wartbar | Kein Framework, kein Build | Dateien können direkt auf GitHub bearbeitet werden. Nichts veraltet durch Abhängigkeiten. |
| Smartphone | Mobile-first, PWA (installierbar) | Startet wie eine App vom Home-Bildschirm, funktioniert offline. |
| Datenschutz | Alles lokal, kein Konto | Keine personenbezogenen Daten verlassen das Gerät (Ausnahme: Spracherkennung des Browsers, s. u.). |
| Inhalte erweiterbar | `content/*.json` getrennt vom Code | Lehrplan, Wörterbuch, Gespräche, Texte sind reine Daten. |

### Bewusste Entscheidung: kein KI-Sprachmodell

Der Auftrag nennt eine „KI-Deutschlern-App“, verbietet aber kostenpflichtige APIs und zeitlich begrenzte Gratis-Kontingente. Geprüfte Optionen:

| Option | Kosten | Bewertung |
|---|---|---|
| OpenAI / Claude / Gemini API | kostenpflichtig oder Kontingent | **ausgeschlossen** (Auftrag) |
| Sprachmodell im Browser (z. B. WebLLM, WebGPU) | kostenlos | 1–2 GB Download, braucht starke Hardware/WebGPU, auf vielen Handys zu langsam; kleine Modelle machen selbst Grammatikfehler – für eine Lernerin gefährlich |
| Chrome „Built-in AI“ | kostenlos | nur Chrome-Desktop/ausgewählte Geräte, nicht iPhone |
| **Regelbasierter Tutor + vorbereitete Inhalte** | kostenlos | **gewählt**: verlässlich, korrekt, offline, schnell, transparent |

Der „Lehrer“ der App ist daher **regelbasiert**: vorbereitete, geprüfte Gespräche mit Absichtserkennung über Schlüsselwörter, eine Fehlererkennung für die typischen Fehlermuster, adaptive Einstufung und ein nachvollziehbarer Wiederholungsplan. Er führt **keine völlig freien Gespräche** über beliebige Themen. Das ist ehrlich dokumentiert und in der App sichtbar („Die App erkennt nur bestimmte typische Fehler“).

## Was funktioniert wo?

| Funktion | Vollständig lokal | Braucht Internet | Browser-abhängig | Mögliche Einschränkung |
|---|---|---|---|---|
| Lerneinheiten, Übungen, Wörterbuch, Satzanalyse | ✅ | nur beim ersten Laden | – | – |
| Einstufung, Lehrplan, Wiederholungsplan, Fortschritt | ✅ | – | – | – |
| Fehlererkennung (Schreiben/getippt) | ✅ | – | – | erkennt nur definierte Muster |
| Speicherung des Lernstands | ✅ (IndexedDB + localStorage) | – | ja | iOS kann Website-Daten nach ~7 Tagen Nichtnutzung löschen, **wenn die App nicht zum Home-Bildschirm hinzugefügt ist** → installieren + Sicherung |
| Export/Import (Sicherung) | ✅ | – | – | – |
| Offline-Nutzung | ✅ nach dem ersten Laden | – | Service Worker nötig | – |
| **Sprachausgabe (Vorlesen)** | meist ✅ (Gerätestimmen) | manche Stimmen online | ja | Stimme/Qualität je Gerät; ohne Stimme: Text statt Audio, Hören „nicht geprüft“ |
| **Spracherkennung (Mikrofon)** | ❌ (meist) | ✅ meist ja | **ja** | Android/Chrome: Audio geht an Google; iPhone: Apple; in installierter iOS-App teils nicht verfügbar; Firefox: (noch) nicht → Tastatur / Tastatur-Diktat |
| Installation als App | – | einmalig | ja | iPhone: nur über Safari „Zum Home-Bildschirm“ |

## Recherche: Spracherkennung und Sprachausgabe (Stand November 2026)

- **iOS Safari:** `webkitSpeechRecognition` ist seit Safari 14.5 (iOS) vorhanden, caniuse führt die Unterstützung als „teilweise“ – <https://caniuse.com/speech-recognition>. Für installierte Web-Apps (Home-Bildschirm) gibt es widersprüchliche Berichte: Ein WebKit-Fehlerbericht und Entwicklerforen melden, dass es dort nicht funktioniert – <https://bugs.webkit.org/show_bug.cgi?id=225298>, <https://developer.apple.com/forums/thread/748048>; whatpwacando.today schreibt teils das Gegenteil – <https://whatpwacando.today/speech-recognition>. **Konsequenz:** Die App prüft zur Laufzeit, zeigt bei `service-not-allowed` eine verständliche Meldung („öffne die App in Safari oder nutze die Tastatur“) und bietet immer die Tastatur an. Auf echtem iPhone **nicht getestet** (siehe TEST_REPORT.md).
- **Chrome:** Spracherkennung über einen Cloud-Dienst; seit Chrome 139 gibt es auf dem Desktop optional Erkennung **auf dem Gerät** (`processLocally`) – <https://caniuse.com/mdn-api_speechrecognition_processlocally>. Laut Chromium-Entwicklern unterstützen **Android und ChromeOS** die On-Device-Erkennung derzeit nicht – <https://mail-archive.com/blink-dev@chromium.org/msg16524.html>. **Konsequenz:** Auf Android-Handys wird Audio an Google übertragen; das steht in der App und in PRIVACY.md.
- **Firefox:** Mozilla hat im September 2026 eine reine On-Device-Implementierung angekündigt (Intent to prototype and ship) – <https://groups.google.com/a/mozilla.org/g/dev-platform/c/6f4l8P9hO6o>. Bis dahin: Tastatur.
- **Sprachausgabe** (`speechSynthesis`) ist in allen großen mobilen Browsern vorhanden; welche deutsche Stimme es gibt, hängt vom Gerät ab. Die App bevorzugt lokale `de-DE`-Stimmen und zeigt in „Einstellungen → Technik“ die verwendete Stimme an.

**Schutz vor falscher Bewertung:** Nach jeder Spracheingabe zeigt die App „Ich habe gehört: …“ und fragt „Hast du das gesagt?“. Nur bestätigte Texte werden bewertet. Bei niedriger oder unbekannter Sicherheit (der Browser meldet `confidence`) erscheint „Ich bin nicht sicher, ob ich dich richtig verstanden habe.“ Missverständnisse (ROT) lösen eine Rückfrage aus, keine Grammatikbewertung.

## Aufbau des Codes

```
index.html               Einstieg
manifest.webmanifest     PWA-Daten (Name, Icons)
sw.js                    Service Worker (Offline, versionierter Cache)
css/app.css              Design (große Schrift, ruhig, mobil)
js/
  app.js                 Start, Inhalte laden, Navigation (Hash-Router), Update-Hinweis
  ctx.js                 gemeinsamer Zustand (Wörterbuch, Inhalte)
  store.js               Lernprofil: IndexedDB + localStorage-Kopie, Export/Import, Migration
  srs.js                 Wiederholungsplan (SM-2-Variante), Begründungstexte
  errors.js              regelbasierte Fehlererkennung + Fehlerdatenbank (Status)
  analysis.js            Satzanalyse (Rollen: Wer? Wann? Wohin? …)
  text.js                Zerlegung in Wörter/Sätze, Wörterbuch-Index
  speech.js              Sprachausgabe/-erkennung mit Fehlerbehandlung
  voice-ui.js            Eingabe per Stimme (mit Bestätigung) oder Tastatur
  words-ui.js            anklickbare Wörter, Wörterbuch-Fenster, Satzbau-Fenster
  exercises.js           Übungstypen + Hilfe-Stufen
  curriculum.js          Lehrplan-Logik: nächster Schritt + Begründung, Fortschritt
  placement.js           adaptive Einstufung (Treppenverfahren)
  dialogue.js            Gesprächsmodus (GRÜN/ORANGE/ROT, türkische Befehle)
  views-main.js          Start, Lernen (10 Schritte), Wiederholen, Wissenstest
  views-more.js          Sprechen, Alltag, Lesen, Schreiben, Fortschritt, Einstellungen …
content/                 alle Lerninhalte als JSON (siehe CURRICULUM.md)
tests/                   unit.test.mjs (Node), e2e.py (Chrome/Playwright)
```

## Datenmodell (lokal gespeichert)

```jsonc
{
  "schema": 1,
  "settings": { "rate": 0.85, "fontScale": 1, "onboarded": true, "micConsent": true },
  "placement": { "date": 0, "areas": { "lesen": { "level": 3, "n": 5, "provisional": false } }, "gaps": ["wo-wohin"] },
  "placementRun": null,                        // laufende Einstufung (Pause möglich)
  "units": { "arzt": { "status": "beherrscht", "masteredAt": 0, "finalScore": 1, "transferAt": 0 } },
  "srs": { "w:termin": { "type": "word", "ef": 2.5, "reps": 2, "interval": 3, "due": 0, "history": [] } },
  "errors": { "v2": { "cat": "wortstellung", "count": 3, "days": ["2026-11-27"], "status": "haeufig", "ex": [{ "o": "Gestern ich gehe …", "c": "Gestern bin ich …" }] } },
  "attempts": [{ "d": 0, "skill": "sprechen", "k": "u:arzt:ex:2", "help": 0, "correct": true }],
  "looked": { "überweisung": 3 }, "readDone": {}, "writeDone": {}, "dialogs": {}, "transfer": {}
}
```

Fehlende Felder werden beim Laden ergänzt (`migrate()`), damit spätere Versionen alte Sicherungen lesen können.

## Algorithmen

### Wiederholungsplan (`srs.js`)
SM-2-orientiert: Qualität q aus Antwort und Hilfe (5/3/2/1). q ≥ 3: Wiederholung n=1 → 1 Tag, n=2 → 3 Tage, danach Abstand × EF (1,3 ≤ EF ≤ 2,8; max. 180 Tage). q < 3: zurück auf Anfang, heute noch einmal. EF += 0,1 − (5−q)·(0,08 + (5−q)·0,02). Begründung („Warum heute?“) wird aus dem letzten Eintrag der Historie erzeugt.

### Einstufung (`placement.js`)
Pro Bereich ein Treppenverfahren: Start auf Stufe 2 (Sprechen: 1); richtig ohne Hilfe → Stufe +1, sonst −1. Ende nach max. 5–6 Aufgaben, nach 2 Fehlern auf Stufe 1 oder nach Erfolg auf Stufe 5. Ergebnis = höchste Stufe mit mehr richtigen als falschen Antworten. **Vorläufig**, wenn < 4 Aufgaben, bei Sprechen immer (automatische Sprachbewertung ist begrenzt), bei Selbsteinschätzung (kein Mikrofon) und bei „nicht prüfbar“ (keine Sprachausgabe → Hören). GER nur als „Orientierung“ bei ≥ 4 Aufgaben und nicht vorläufig.

### Fehlererkennung (`errors.js`)
Regeln auf Satzteilebene (Satz → Teilsätze an Komma/„und“), Verbformen kommen aus dem Wörterbuch (Konjugationstabellen). Erkannte Muster:

| Regel | Beispiel | Korrektur |
|---|---|---|
| Verb an Platz 2 nach Zeitangabe | Gestern ich gehe … | Gestern gehe ich … |
| Verb am Ende (wie Türkisch) | Ich morgen zum Arzt gehe. | Ich gehe morgen zum Arzt. |
| Vergangenheit fehlt | Gestern ich gehe Arzt. | Gestern bin ich zum Arzt gegangen. |
| haben/sein im Perfekt | Ich habe gegangen. | Ich bin gegangen. |
| Partizip nicht am Ende | Ich habe gekauft Brot. | Ich habe Brot gekauft. |
| Modalverb + konjugiertes Verb | Ich möchte gehe … | Ich möchte … gehen. |
| Infinitiv nicht am Ende | Ich muss gehen zum Arzt. | Ich muss zum Arzt gehen. |
| Person/Verb passt nicht | Er gehen … | Er geht … |
| Präposition fehlt (Ort) | Ich gehe Arzt / Supermarkt. | zum Arzt / in den Supermarkt |
| Dativ nach mit/bei/zu | mit der Bus | mit dem Bus |
| zu dem → zum … | zu dem Arzt | zum Arzt |
| falscher Begleiter (Hinweis) | Die Tisch | der Tisch |
| nicht statt kein | Ich habe nicht Zeit. | Ich habe keine Zeit. |
| trennbares Verb | Ich anrufe … | Ich rufe … an. |
| weil + Verb an Platz 2 | …, weil ich bin krank. | …, weil ich krank bin. (beim Sprechen nur GRÜN) |
| Groß-/Kleinschreibung (Schreiben) | ich habe einen termin | Ich habe einen Termin. |
| du statt Sie (formell) | Kannst du mir helfen? (Arzt) | Hinweis auf „Sie“ |

Qualitätssicherung: Automatischer Test auf **0 Fehlalarme in 751 korrekten Sätzen** der Inhalte und 61 Unit-Tests.

## Offline und Updates

`sw.js` lädt beim Installieren alle Dateien in einen **versionierten Cache** (`deutsch-lernen-1.0.0`). Danach werden alle Dateien aus dem Cache geliefert. Bei einer neuen Version (VERSION in `sw.js` erhöht) zeigt die App „Eine neue Version ist da – Neu laden“. Ein Unit-Test prüft, dass jede Datei in der Offline-Liste steht.

## Kompatibilität

- Ziel: iOS Safari ≥ 14, Android Chrome ≥ 90, Desktop Chrome/Edge/Firefox/Safari aktuell.
- Bewusst **keine Regex-Lookbehinds** (`(?<=…)`), da Safari < 16.4 sie nicht kennt.
- Kein Build-Schritt, ES-Module nativ.
- Barrierefreiheit: Mindestgröße der Knöpfe 46–64 px, sichtbarer Fokus, `aria-label`s, Farben nie allein bedeutungstragend (Begleiter zusätzlich als Text), `prefers-reduced-motion` respektiert, Schriftgröße in 3 Stufen einstellbar.

## Kosten-Prüfung

- Der Browser-Test protokolliert jede Netzwerkanfrage: **nur eigene Dateien** (keine externen Domains, keine Schriftarten-CDNs, keine Analyse-Dienste, keine APIs).
- Keine API-Schlüssel oder Zugangsdaten im Code.
- GitHub Pages: kostenlos für öffentliche Repositories (Nutzungsgrenzen von GitHub Pages wie Bandbreite gelten, sind für eine Familien-App aber weit entfernt).
