# Testbericht

**Version:** 1.0.0 · **Datum:** 27.11.2026
**Umgebung:** Linux, Google Chrome (headless) über Playwright, Node.js 22. Mobile Ansicht 390×844 und 320×568, Touch-Emulation.

## Zusammenfassung

| Testart | Ergebnis |
|---|---|
| Unit-Tests (Node, `tests/unit.test.mjs`) | **61/61 bestanden** |
| Browser-Tests (Chrome, `tests/e2e.py`) | **45/45 bestanden** |
| Fehlalarm-Prüfung der Fehlererkennung | **0 Fehlalarme** in 751 korrekten Sätzen aus allen Inhalten |
| Echte Geräte (iPhone, Android) | **nicht getestet** – kein Gerät verfügbar (siehe unten) |

## Wichtiger Hinweis zur Sprache in den Tests

Chrome ohne Bildschirm hat weder Mikrofon noch deutsche Stimmen. Sprachausgabe und Spracherkennung wurden deshalb **simuliert** (Mock). Getestet ist damit die **Logik** der App (Bestätigung, unsichere Erkennung, Fehlerfälle, Ersatzlösungen) – **nicht** die Qualität der echten Erkennung auf einem Handy.

## Browser-Tests (automatisch)

| Testfall | Erwartetes Ergebnis | Tatsächliches Ergebnis | Status |
|---|---|---|---|
| Erster Start zeigt türkische Begrüßung | Begrüßung auf Türkisch | sichtbar | ✅ bestanden |
| Einstufung komplett (7 Bereiche, adaptiv) | Profil mit 7 Bereichen | 35 Aufgaben, 7 Bereiche, 1× vorläufig | ✅ bestanden |
| Einstufung bestimmt Lehrplan | bekannte Einheiten → Kurztest | 6 Einheiten als „Kurztest“, Lücken: ['verb-platz-2', 'wo-wohin'] | ✅ bestanden |
| Speicherung nach Neustart | Einstufung bleibt erhalten | vorhanden | ✅ bestanden |
| Keine JS-Fehler in Einstufung | keine Konsolenfehler | keine | ✅ bestanden |
| Alle Lerneinheiten durchspielbar (10 Schritte) | 18 Einheiten beherrscht | 18/18 | ✅ bestanden |
| Wörter/Muster im Wiederholungsplan | > 100 Einträge | 178 Einträge | ✅ bestanden |
| Keine JS-Fehler in Einheiten | keine Konsolenfehler | keine | ✅ bestanden |
| Wort anklicken → Wörterbuch | Türkische Übersetzung im Fenster | 🇹🇷 randevu | ✅ bestanden |
| Satzanalyse (automatisch) | Satzteile mit Rollen | 8 Satzteile | ✅ bestanden |
| Türkische Übersetzung von Sätzen | TR-Knopf zeigt Übersetzung | 1 sichtbar | ✅ bestanden |
| Satzanalyse (geprüft): „Ich gehe morgen zum Arzt.“ | Wer? / Verb / Wann? / Wohin? | Wer? / Was macht er/sie? / Wann? / Wohin? | ✅ bestanden |
| Sprachausgabe (🔊) | Text wird vorgelesen | 1 Ausgabe(n) | ✅ bestanden |
| Wiederholung mit Begründung „Warum heute?“ | Begründung + neuer Termin | 12 Einträge mit größerem Abstand | ✅ bestanden |
| Wissenstest ohne Hilfe | Test läuft bis Ergebnis | Ergebnis angezeigt | ✅ bestanden |
| Fortschritts-Dashboard | 7 Fähigkeiten getrennt | 7 Fähigkeiten | ✅ bestanden |
| Alle Gespräche bis zum Ende spielbar | 11 Gespräche | 11/11 | ✅ bestanden |
| Fehlerkorrektur (ORANGE) im Gespräch | „Gestern ich gehe Arzt“ → Korrektur | Gestern bin ich zum Arzt gegangen. | ✅ bestanden |
| Türkische Hilfe im Gespräch („Türkçe anlat“) | türkische Erklärung erscheint | 5 türkische Hinweise | ✅ bestanden |
| „Tekrar“ wiederholt den Satz | erneut vorgelesen | 1× | ✅ bestanden |
| ROT: Missverständnis wird geklärt | Nachfrage statt Grammatikbewertung | Entschuldigung, das habe ich nicht ganz verstanden. Möchten  | ✅ bestanden |
| Unsichere Spracherkennung → Nachfrage | Hinweis „nicht sicher“ + Bestätigung, keine Bewertung | Hinweis sichtbar: True, Bewertungen vor Bestätigung: 0 | ✅ bestanden |
| Keine JS-Fehler in Gesprächen | keine Konsolenfehler | keine | ✅ bestanden |
| Alle Lesetexte mit Fragen | 10 Texte | 10/10 | ✅ bestanden |
| Alle Schreibaufgaben | 10 Aufgaben | 10/10 | ✅ bestanden |
| Schreibkorrektur (Groß/klein, weil, zum Arzt) | verbesserter Text | Hallo Frau schmidt, ich bin krank. Ich komme nicht, weil ich Fieber habe. Ich gehe zum Arzt. Viele Grüße. | ✅ bestanden |
| Datenschutz: Formular-Übung speichert nichts | Fehlerdatenbank unverändert | unverändert | ✅ bestanden |
| Keine JS-Fehler Lesen/Schreiben | keine Konsolenfehler | keine | ✅ bestanden |
| Ohne Spracherkennung: Tastatur statt Mikrofon | kein Mikrofonknopf, Eingabefeld sichtbar | Mikro: 0, Eingabe: 1 | ✅ bestanden |
| Ohne Mikrofon: Selbsteinschätzung Sprechen | 5 Kann-Fragen (vorläufig) | 5 Fragen | ✅ bestanden |
| Ohne Sprachausgabe: keine toten 🔊-Knöpfe, Hörübung als Text | kein 🔊, Text statt Audio | 🔊: 0, Text-Ersatz: 1 | ✅ bestanden |
| Ohne Sprachausgabe: Hören als „nicht geprüft“ markiert | Hören vorläufig/nicht geprüft | {"level": null, "n": 0, "provisional": true, "reasonDe": "Keine Sprachausgabe auf diesem G | ✅ bestanden |
| Keine JS-Fehler bei Fallbacks | keine Konsolenfehler | keine | ✅ bestanden |
| Export der Lerndaten | JSON-Datei mit Profil | deutsch-lernen-sicherung-2026-11-27.json | ✅ bestanden |
| Import der Lerndaten (Wiederherstellung) | Einheit wieder vorhanden | Status: begonnen | ✅ bestanden |
| Fehlerbehandlung: ungültige Sicherung | verständliche Meldung, nichts kaputt | Meldung angezeigt | ✅ bestanden |
| Offline-Start (Service Worker) | App startet ohne Internet | startet offline | ✅ bestanden |
| Offline: Lerneinheit nutzbar | Einheit lädt offline | ok | ✅ bestanden |
| PWA installierbar (Chrome-Prüfung) | keine Installations-Fehler | keine Fehler | ✅ bestanden |
| Manifest gültig | Name, Icons 192/512, standalone | Deutsch lernen – Almanca öğren | ✅ bestanden |
| Keine toten Schaltflächen (320px) | jeder Knopf hat eine Funktion | [] | ✅ bestanden |
| Kein seitliches Scrollen (320×568) | Inhalt passt in die Breite | passt | ✅ bestanden |
| Keine toten Schaltflächen (390px) | jeder Knopf hat eine Funktion | [] | ✅ bestanden |
| Kein seitliches Scrollen (390×844) | Inhalt passt in die Breite | passt | ✅ bestanden |
| Keine externen Aufrufe (keine kostenpflichtigen APIs) | nur eigene Dateien | nur localhost | ✅ bestanden |

## Unit-Tests (automatisch)

Geprüft u. a.: Wiederholungsalgorithmus (Abstände, Rückfall, Hilfe-Stufen, Grenzen, Begründungstexte), Fehlererkennung (15 typische Fehler mit exakter Korrektur, 17 korrekte Sätze ohne Alarm, Fehlerstatus erstmalig → korrigiert → häufig → vermieden → erneut), Einstufung (Treppenverfahren, Selbsteinschätzung, „vorläufig“), Satzanalyse, Vollständigkeit aller Inhalte (jede Einheit hat Transferaufgabe, jede Erklärung Türkisch, jedes Gespräch erreicht ein Ende, jeder Hilfe-Satz wird erkannt), Offline-Liste im Service Worker.

<details><summary>Alle 61 Unit-Tests</summary>

- ✅ Tokenisierung behält Satzzeichen und Wörter
- ✅ Wörterbuch findet Formen (Mehrzahl, Verbformen, Partizip)
- ✅ Fehler erkannt und korrigiert: „Gestern ich gehe Arzt.“
- ✅ Fehler erkannt und korrigiert: „Ich morgen Arzt gehen.“
- ✅ Fehler erkannt und korrigiert: „Ich habe gegangen zum Arzt.“
- ✅ Fehler erkannt und korrigiert: „Ich möchte gehe zum Arzt.“
- ✅ Fehler erkannt und korrigiert: „Ich muss gehen zum Arzt.“
- ✅ Fehler erkannt und korrigiert: „Ich anrufe meine Tochter.“
- ✅ Fehler erkannt und korrigiert: „Ich habe nicht Zeit.“
- ✅ Fehler erkannt und korrigiert: „Ich fahre mit der Bus.“
- ✅ Fehler erkannt und korrigiert: „Er gehen nach Hause.“
- ✅ Fehler erkannt und korrigiert: „Heute ich habe Kopfschmerzen.“
- ✅ Fehler erkannt und korrigiert: „Am Montag ich gehe zur Arbeit.“
- ✅ Fehler erkannt und korrigiert: „Gestern ich bin krank.“
- ✅ Fehler erkannt und korrigiert: „Gestern ich stehe um sechs Uhr auf.“
- ✅ Fehler erkannt und korrigiert: „Ich morgen einkaufen.“
- ✅ Fehler erkannt und korrigiert: „Ich arbeite Supermarkt.“
- ✅ Kein falscher Alarm: „Morgen gehe ich zum Arzt.“
- ✅ Kein falscher Alarm: „Ich bin Arzt.“
- ✅ Kein falscher Alarm: „Kann ich gehen?“
- ✅ Kein falscher Alarm: „Gestern war ich krank.“
- ✅ Kein falscher Alarm: „Ich möchte einen Termin machen.“
- ✅ Kein falscher Alarm: „Mir tut der Bauch weh.“
- ✅ Kein falscher Alarm: „Zahlen Sie bar oder mit Karte?“
- ✅ Kein falscher Alarm: „Ich weiß nicht.“
- ✅ Kein falscher Alarm: „Wir gehen nach Hause.“
- ✅ Kein falscher Alarm: „Sie geht zur Bank.“
- ✅ Kein falscher Alarm: „Ich stehe um sechs Uhr auf.“
- ✅ Kein falscher Alarm: „Gestern bin ich zum Arzt gegangen.“
- ✅ Kein falscher Alarm: „Ich kaufe Brot im Supermarkt ein.“
- ✅ Kein falscher Alarm: „Ich habe kein Geld.“
- ✅ Kein falscher Alarm: „Ich komme nicht, weil ich krank bin.“
- ✅ Kein falscher Alarm: „Können Sie mir helfen?“
- ✅ Kein falscher Alarm: „Ich habe seit drei Tagen Fieber.“
- ✅ weil + Verb an Platz 2: beim Sprechen grün, beim Schreiben orange
- ✅ Schreiben: Groß-/Kleinschreibung
- ✅ Höflichkeit: „du“ in formeller Situation
- ✅ Fehlerdatenbank: erstmalig → korrigiert → häufig → vermieden → erneut
- ✅ SRS: richtige Antworten vergrößern den Abstand
- ✅ SRS: falsche Antwort → heute nochmal, Abstand beginnt neu
- ✅ SRS: Hilfe zählt nicht als sicher gekonnt
- ✅ SRS: Leichtigkeit bleibt in Grenzen, gefestigt nach langen Abständen
- ✅ SRS: neu gelernt → morgen fällig, mit Begründung
- ✅ Einstufung: Treppe – richtig → schwerer, falsch → leichter
- ✅ Einstufung: Selbsteinschätzung und Ergebnis „vorläufig“
- ✅ Automatische Satzanalyse: Verb an Platz 2, Zeit, Richtung
- ✅ Inhalte: Wörterbuch eindeutig und vollständig
- ✅ Inhalte: alle Lerneinheiten vollständig (10-Schritte-Struktur)
- ✅ Inhalte: Einstufung – jede Stufe 1–5 in jedem Bereich
- ✅ Inhalte: Gespräche – alle Wege führen zu einem Ende
- ✅ Inhalte: Lesetexte und Schreibaufgaben
- ✅ Musterantworten der Einheiten lösen selbst keinen Fehleralarm aus
- ✅ Offline-Liste im Service Worker ist vollständig
- ✅ Wörterbuch deckt die Lerninhalte gut ab
- ✅ Kein Fehlalarm bei Zustand mit „sein“ (ist geöffnet / ist bezahlt)
- ✅ „seit gestern“ + Präsens ist richtig
- ✅ Mit „und“ verbundene Sätze werden einzeln geprüft
- ✅ Modalverb + trennbares Verb in Grundform ist richtig
- ✅ weil … Verb am Ende wird nicht bemängelt
- ✅ Keine Fehlalarme in allen korrekten Sätzen der Inhalte
- ✅ Briefe: nach „Liebe …,“ klein weiter; Datum und Beträge bleiben erhalten

</details>

## Abnahmekriterien (Auftrag) – Status

| # | Kriterium | Status | Nachweis / Einschränkung |
|---|---|---|---|
| 1 | Installation als PWA | ✅ Chrome-Prüfung ohne Fehler | iPhone/Android-Installation **nicht auf Gerät getestet** |
| 2 | Kleine Bildschirme | ✅ 320×568 und 390×844 ohne seitliches Scrollen | Screenshots geprüft |
| 3 | Navigation | ✅ alle Bereiche erreichbar | – |
| 4 | Speicherung | ✅ | IndexedDB + localStorage |
| 5 | Wiederherstellung nach Neustart | ✅ | – |
| 6 | Anklickbare Wörter | ✅ | Abdeckung Wörterbuch in Beispielsätzen ≈ 96 % |
| 7 | Türkische Übersetzungen | ✅ | jede Erklärung, jeder Beispiel- und Gesprächssatz |
| 8 | Satzanalysen | ✅ | geprüft (Lernsätze) und automatisch (gekennzeichnet) |
| 9 | Übungen | ✅ alle 18 Einheiten komplett durchgespielt | – |
| 10 | Fehlerkorrektur | ✅ | regelbasiert, 17 Muster; findet nicht alle Fehler |
| 11 | Wiederholungsalgorithmus | ✅ | – |
| 12 | Sprachaufnahme | ⚠️ Logik getestet (simuliert) | **echte Erkennung auf Gerät nicht getestet** |
| 13 | Sprachausgabe | ⚠️ Logik getestet (simuliert) | **Stimmenqualität auf Gerät nicht getestet** |
| 14 | Fehlende Spracherkennung | ✅ Tastatur + Selbsteinschätzung | – |
| 15 | Offline | ✅ Neustart ohne Internet | – |
| 16 | Export/Import | ✅ inkl. ungültiger Datei | – |
| 17 | Keine kostenpflichtigen API-Aufrufe | ✅ nur eigene Dateien geladen | – |
| 18 | Keine versteckten Kosten | ✅ | GitHub Pages kostenlos (öffentliches Repo) |
| 19 | Keine toten Schaltflächen | ✅ automatische Prüfung auf 16 Seiten | – |
| 20 | Keine Platzhalter | ✅ | geplante Inhalte sind nicht in der App sichtbar |

## Nicht getestet (mangels Gerät)

| Testfall | Erwartet | Status | Bekannte Einschränkung |
|---|---|---|---|
| iOS Safari: App öffnen, Einheit, Wörter | funktioniert wie in Chrome | **nicht getestet** | Code vermeidet Funktionen, die ältere Safari-Versionen nicht kennen (z. B. Regex-Lookbehind) |
| iOS Safari: „Zum Home-Bildschirm“ | App-Symbol, Vollbild | **nicht getestet** | – |
| iOS Safari: Mikrofon im Browser | Erkennung + Bestätigung | **nicht getestet** | braucht meist Internet; Apple verarbeitet die Aufnahme |
| iOS: Mikrofon in installierter App | Erkennung **oder** verständliche Meldung | **nicht getestet** | laut Berichten teils nicht verfügbar → Meldung + Tastatur |
| iOS: deutsche Stimme | Vorlesen auf Deutsch | **nicht getestet** | Stimme „Anna“ meist vorinstalliert |
| Android Chrome: Installation, Mikrofon, Stimme | wie Desktop-Chrome | **nicht getestet** | Audio geht an Google; Stimmen abhängig von „Google Sprachausgabe“ |
| Desktop Chrome (mit Bildschirm) | – | indirekt (headless Chrome) | echte Mikrofon-/Stimmentests nicht durchgeführt |

**Empfehlung für den ersten Test auf dem Handy der Mutter:** App öffnen → Einstellungen → „Stimme testen“ und „Mikrofon testen“. In „Technik auf diesem Gerät“ steht, was funktioniert.
