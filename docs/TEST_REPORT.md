# Testbericht

**Datum:** 30.11.2026 · **Version:** 2.11.0
**Umgebung:** Node.js 22.23, Vitest 4.1, Playwright 1.63 (Chromium) mit Geräteprofil **iPhone 13** (390 × 844, Touch, Safari-User-Agent)

## Ergebnisse

| Prüfung | Befehl | Ergebnis |
|---|---|---|
| Typprüfung + Produktions-Build | `npm run build` | ✅ ohne Fehler, eigene Datei je Stufe und für die Themenseiten, Service Worker mit 25 vorab gespeicherten Dateien |
| Unit-Tests + Inhaltsprüfung | `npm test` | ✅ 2 923 / 2 923 |
| Browser-Tests (E2E) | `npm run test:e2e` | ✅ 15 / 15 |
| Smoke-Test Produktions-Build | Playwright gegen `vite preview` | ✅ Seite lädt, Manifest „Almanca Öğreniyorum“ (standalone), Service Worker registriert, keine Antwort-Markierungen, keine Konsolenfehler |
| GitHub Actions „Prüfen“ | `npm ci`, `npm test`, `npm run build` auf ubuntu-latest | ✅ erfolgreich |

### Inhaltsprüfung (`tests/content.test.ts`)
Für **jede** der 446 fertigen Lektionen:
- vollständiger Aufbau (Titel, Ziel, Einführung, Fähigkeit, Erklärung, Zusammenfassung, Wiederholungs- und Testpool)
- gültige Aufgaben (Lösungsindex, keine doppelten Optionen, Satzbausteine, Fehlerindex, Tipp-Antworten)
- **nur bereits eingeführte deutsche Wörter** – in Wortbeispielen, Erklärungen, Aufgaben, Antwortoptionen, Lesetexten und Dialogen
- türkische Aufgabenstellungen, Artikel bei Nomen, Okunuş in Vor-A1
- Ablauf mit Startwerten 1, 42, 99999: mindestens 15 Übungen, Abschlusskontrolle mit ≥ 5 Aufgaben, keine doppelten Aufgaben im Block, Wortübungen nur mit bekannten Wörtern
- Kursstruktur: 6 Stufen, alle Kapitel mit Unterkapiteln und Lektionen, eindeutige IDs
- Wörter (seit 2.8.0): kein Wort zweimal mit derselben Bedeutung, jedes Bild (Emoji) gehört zu genau einem Wort
- Aufbau (seit 2.9.0): keine Wortschatzlektion führt ein Gegensatzpaar oder Fast-Synonyme gleichzeitig ein (geprüfte Liste von 87 Paaren); Wortschatz- und Grammatiklektionen wechseln sich ab (höchstens 4 Wortlektionen am Stück, in B2 höchstens 7; kein Kapitel beginnt mit einer Wortlektion); A1: Satzklammer vor Inversion; Başlangıç: Grundregeln des Lesens direkt nach den ersten Wörtern

Gegenprobe: Ein absichtlich eingefügtes unbekanntes Wort („Wasser“ in Lektion 1) wurde erkannt.

### Themenseiten (`tests/theory.test.ts`, seit 2.10.0)
Für **jede** der 60 Themenseiten:
- ausführlich: Kurzfassung mit mindestens 2 Punkten, mindestens 4 Abschnitte, mindestens 8 Beispiele (Beispiele, Gegenüberstellungen, typische Fehler), kein leerer Abschnitt
- saubere Markierungen: gerade Anzahl von `` ` `` und `**` in türkischen Texten, keine Reste von `[ ] { }` nach dem Entfernen der Farbmarkierungen
- **nur bekannte deutsche Wörter:** Beispiele, deutsche Tabellenspalten und korrigierte Sätze benutzen nur Wörter, die bis zur Stufe der Seite im Kurs eingeführt sind (plus die auf der Seite erklärten Zusatzformen); deutsche Stellen im türkischen Text müssen irgendwo im Kurs vorkommen; absichtlich falsche Sätze werden nicht auf Wörter geprüft
- Aufbau: jede der 11 Gruppen hat Themen, eindeutige IDs, gültige Gruppen und Stufen, Verweise nur auf vorhandene andere Themen, Lektionen nur mit gültigen IDs
- Reihenfolgen: die empfohlene Reihenfolge enthält jedes Thema genau einmal, die Stufen werden auf dem Weg nie wieder leichter, Grundlagen stehen vor dem, was auf ihnen aufbaut (z. B. Artikel vor Akkusativ, Satzklammer vor Inversion, *zu* + Infinitiv vor *damit*); die Sortierung nach Schwierigkeit und nach Gruppen ist korrekt

### Lern-Engine (`tests/engine.test.ts`)
- Wiederholungssystem: eine richtige Antwort ≠ gelernt; mehrere am selben Tag zählen einmal; „Öğrenildi“ erst nach 3 Tagen, „Pekiştirildi“ nach langen Abständen; Fehler senken den Kasten, Korrektur am selben Tag befördert nicht
- Text-Hilfen: Wortzerlegung, Satzbausteine, nachsichtiger Vergleich getippter Antworten (Groß/Klein, ä→ae, ß→ss)
- Generatoren: Ablenker ohne Synonyme/überschneidende Bedeutungen, nur aus bekannten Wörtern
- Lektionsablauf: deterministisch je Startwert (Fortsetzen), richtige Reihenfolge der Abschnitte, 15–60 Übungen pro Lektion
- Wiederholung/Test: **nur bearbeitete Lektionen** (auch Ablenker), leere Auswahl mit Meldung, Kapiteltest für unbearbeitetes Kapitel leer, Tests variieren zwischen Durchläufen
- Speicher: Wiederholung falscher Antworten (genau einmal), Abschlusskontrolle wertet erste Versuche, nicht bestanden → neuer Versuch, Testauswertung je Lektion
- Sicherung: Export/Import ergibt denselben Stand; fremde/kaputte Dateien werden mit türkischer Meldung abgelehnt

### Aussprache (`tests/speech.test.ts`)
- Vorlesetext für **alle 4 006 Wörter und alle Beispielsätze**: nicht leer, mit Artikel, ohne „…“, Klammern, Schrägstriche oder doppelte Leerzeichen; Sonderfälle wie „Liebe … / Lieber …“ → „Liebe, Lieber“, „zum Beispiel (z. B.)“ → „zum Beispiel“
- Stimmenwahl: nie eine nicht-deutsche Stimme; „Anna“ (de-DE) vor Spaßstimmen; verbesserte Stimmen und de-DE bevorzugt

### Browser-Tests (`e2e/app.test.cjs`, iPhone 13)
1. Startseite: `lang="tr"`, Begrüßung, alle Hauptmenüs, kein horizontaler Scroll, keine Fehler
2. Navigation: Derslerim → Stufe → Kapitel → Lektion → Zurück → Ana sayfa; alle Bereiche mit Zurück; auch die letzte Lektion des Kurses (B2) ist fertig, nirgends mehr „Bu ders hazırlanıyor“; unbekannte Adresse mit Weg zurück
3. Lektion 1 komplett mit absichtlichen Fehlern: mind. 15 Übungen, ≥ 3 Übungsarten, Zusammenfassung mit „Zorlandığın yerler“, Status „abgeschlossen“, Startseite zeigt nächste Lektion und Tagesstatistik
4. Neuladen mitten in einer Lektion: gleiche Stelle, gleicher Fortschritt; Fortsetzen über „Dersime devam et“
5. Abschlusskontrolle absichtlich nicht bestanden → „Henüz tamam değil“, Lektion bleibt offen → neuer Versuch → abgeschlossen
6. Tekrar et: Tageswiederholung bis „Tekrar bitti!“, Kapitel-Wiederholung starten und beenden
7. Test yap: Genel test (10 Fragen) → Ergebnis; zweiter Test → Vergleich mit dem vorherigen; Liste der Tests; vorzeitig beenden → Ergebnis
8. Öğrendiklerim und Wortliste mit Suche
9. Ayarlar: Schriftgröße (kein horizontaler Scroll bei „Çok büyük“), Okunuş aus/an, Sicherung als Text → alles löschen → wiederherstellen; fehlerhafte Sicherung wird abgelehnt
10. Sehr große Schrift („Çok büyük“): ganze Lektion ohne Überbreite in jedem Schritt, breite Erklärtabellen als Karten, Wortkarte „Staatsangehörigkeit“ passt
11. Offline: nach dem ersten Laden ohne Netz neu laden und navigieren
12. Ladefehler: Stufen-Paket nicht erreichbar → türkische Meldung „Dersler yüklenemedi.“ ohne Überbreite → „Tekrar dene“ lädt die App
13. Aussprache (Sprachausgabe nachgebildet, weil das Test-Chromium keine Stimmen hat): „Dinle“ auf der Wortkarte liest das Wort vor – Sprache de-DE, Stimme „Anna“ statt englischer oder Spaßstimme, Tempo 0,9; in den Ayarlar Tempo „Yavaş“ (0,6) und „Sesi dene“ mit Anzeige der Stimme; Gerät ohne deutsche Stimme → nichts vorgelesen, türkischer Hinweis; ausgeschaltet → kein Knopf; bei sehr großer Schrift keine Überbreite; keine Fehler

14. Konu anlatımı: Karte auf der Startseite und Zurück; Themenliste mit 60 Themen; Sortierung: „Önerilen“ als Standard (nummeriert, beginnt mit den Leseregeln), „Zorluk“ mit Abschnitten Başlangıç bis B2 in anderer Reihenfolge, „Gruplar“ mit 11 Gruppen, die Wahl bleibt nach dem Neuladen erhalten; auf der Themenseite „Önerilen sıra · 7 / 60“ und „Sonraki / Önceki konu“ in dieser Reihenfolge; Suche „PRÄTERİTUM“ (Groß/Klein, Umlaut, türkisches İ) findet *Präteritum*, „qqqq“ zeigt „Bu aramaya uygun konu yok.“; Themenseite *fiil 2. yerde* mit Kurzfassung, Farblegende, ≥ 4 Abschnitten, Beispielen, Satzbau-Tabelle mit gefärbten Bausteinen und typischen Fehlern; Verweis auf ein verwechselbares Thema; Themenseite → Lektion (mit Hinweis „Önce önceki dersi …“ und „Yine de bu dersi başlat“) → Themenverweis in der Lektion → „Derse dön“ zurück in die Lektion; keine Fehler
15. Jede der 60 Themenseiten bei sehr großer Schrift: keine Rohmarkierungen (`[v:`, `**`, `` ` ``, `{ }`) im sichtbaren Text, kein horizontaler Scroll, keine Fehler

### Sichtprüfung
Bildschirmfotos (iPhone-Format) von Startseite, Wortkarte, Erklärung mit Tabelle, allen Übungsarten, Rückmeldung (richtig/falsch), Blockende, Zusammenfassung, Kursübersicht, Kapitel, Einstellungen wurden geprüft.
Korrigiert wurden dabei u. a.: abgeschnittener Titel in der Lektionsleiste, uneinheitliche Bild-Zuordnung bei Begrüßungen, Abstand eines Hinweiskastens.

Zusätzlich (2.1.0): Alle 48 Lektionen mit Erklärtabellen wurden automatisch im iPhone-Format bei normaler und bei sehr großer Schrift bis zum Ende der Erklärungen durchlaufen und jede Tabellenansicht auf Überbreite geprüft. Gefunden und behoben: abgeschnittene Tabellenspalten und – nur bei sehr großer Schrift – ein Weiter-Knopf („Alıştırmalara başla“), der rechts aus dem Bildschirm ragte.

Danach wurden 16 Lektionen mit besonders langen Wörtern (u. a. Formular, Berufe, Arzt, Verkehr, Orte, Zahlen bis 100) bei sehr großer Schrift **vollständig** durchgespielt – jede Übung und jede Rückmeldung – sowie alle Hauptseiten bei normaler und sehr großer Schrift geprüft: nichts ragt mehr über den Bildschirmrand, keine Fehler in der Konsole.

Für 2.2.0 wurden zusätzlich **alle 40 A2-Lektionen** bei sehr großer Schrift im iPhone-Format vollständig durchgespielt (jede Übung, jede Rückmeldung). Gefunden und behoben: ein sehr langes deutsches Wort mitten im türkischen Hinweistext (Bürgeramt-Lektion) ragte über den Rand → lange Wörter werden jetzt überall notfalls umbrochen (außer in Tabellen, die dann als Karten erscheinen). Außerdem wurden vier Stellen umformuliert, an denen eine türkische Endung direkt an einem hervorgehobenen deutschen Wort hing (z. B. „das Bürgeramt a gidersin“).

Für 2.3.0 (Stufen-Pakete) wurde zusätzlich mit zwei Probe-Builds geprüft, dass eine reine Oberflächen-Änderung keine Stufen-Datei verändert und eine Änderung nur in A2 nur die A2-Datei (und die kleine Startdatei) verändert.

Für 2.4.0 wurden **alle 40 B1-Lektionen** bei sehr großer Schrift im iPhone-Format vollständig durchgespielt (jede Übung, jede Rückmeldung): keine Überbreite, keine Fehler. Breite Tabellen (z. B. die Übersicht der Adjektivendungen) erscheinen als Karten, das längste neue Wort „Haftpflichtversicherung“ wird auf der Wortkarte sauber getrennt.

Für 2.5.0 wurden **alle 17 B1+-Lektionen** ebenso bei sehr großer Schrift vollständig durchgespielt: keine Überbreite, keine Fehler.

Für 2.7.0 (Aussprache anhören) wurden Wortkarte, Wortübersicht, Zusammenfassung, Wortliste und Einstellungen bei normaler und sehr großer Schrift auf Bildschirmfotos geprüft und zwölf Lektionen aus allen Stufen bei sehr großer Schrift vollständig durchgespielt: keine Überbreite, keine Fehler. Dabei gefunden und behoben: siehe unten (Wortübersicht).

Für 2.6.0 wurden **alle 27 B2-Lektionen** bei sehr großer Schrift im iPhone-Format vollständig durchgespielt (jede Übung, jede Rückmeldung, Zusammenfassung): keine Überbreite, alle Lektionen bis zum Ende, keine Fehler in der Konsole. Auch sehr lange neue Wörter wie „Vorsorgeuntersuchung“, „Gleichberechtigung“ oder „Mehrgenerationenhaus“ ragen nicht über den Bildschirmrand.

Für 2.8.0 (Wortschatz und Leseregeln) wurden 17 neue Lektionen aus allen Stufen bei sehr großer Schrift im iPhone-Format vollständig durchgespielt – u. a. *Nasıl? (3)*, *Hareket fiilleri*, *Vücudumuz (2)*, *Televizyon*, *Şekiller ve ölçüler*, *Devlet ve siyaset*, *Din ve ibadet*, *Aile (B1+)*, *Tatlar*, *Banka ve birikim*, *Konut piyasası*, *Aşk ve evlilik*, *Nüfus ve göç*, *Deyimler (2) und (3)*, *Üniversite (1)* und die Leselektion *Yabancı kelimeler*: keine Überbreite, alle bis zum Ende, keine Fehler. Bildschirmfotos der Verb-Tabelle (*sich scheiden lassen*), der Deyim-Erklärung und einer Deyim-Lückenaufgabe wurden geprüft. Smoke-Test des Produktions-Builds: Seite lädt, Manifest, Service Worker, keine Antwort-Markierungen, keine Fehler.

Für 2.9.0 (Reihenfolge und Aufbau nach Forschung) wurden die umgestellten Lektionen bei sehr großer Schrift im iPhone-Format vollständig durchgespielt: *Fiil ikinci sırada* an der neuen Stelle, *Uzun ve kısa sesliler* und *Sonda sertleşen harfler* (jetzt Kapitel 3), *Saat kaç?* und *Randevu* (mit den vorgezogenen Wörtern *zuerst, immer, manchmal, nie*), die Wortlektionen *Nasıl? (1)*, *Nerede?*, *Banka* (mit dem verschobenen Hinweis zu *Ziehen/Drücken*), *Yönler ve şehirler*, *Göç*, *Etki*, *Özet* und *Toplumsal değişim*: keine Überbreite, alle bis zum Ende, keine Fehler. Bildschirmfotos der Kapitelübersichten (Başlangıç mit *Okuma kuralları (1)* als Kapitel 3, A1 mit *Modal fiiller ve fiilin yeri*) wurden geprüft.

## Bei der Prüfung gefundene und behobene Fehler
- **Umbau 2.9.0:** Beim gleichmäßigen Verteilen der Wortlektionen standen 28 Wortlektionen vor der Grammatiklektion, deren Wörter ihre Beispielsätze brauchen (z. B. *Ev* vor *links/rechts*) → die Abhängigkeit wird jetzt angegeben (`after`), die Lektion rückt entsprechend nach hinten. Drei A1-Lektionen kamen durch vorgezogene Wörter auf mehr als 60 Übungen → die Wörter wurden stattdessen auf das Kapitel *Zaman* verteilt.
- **Wortschatz-Ausbau (2.8.0):** Die Inhaltsprüfung fand beim Schreiben der neuen Lektionen u. a. Beispielsätze mit Wörtern, die an dieser Stelle noch nicht eingeführt waren (z. B. *schon* in A1, *Klimawandel* vor dem Umwelt-Kapitel) → umformuliert; Wörter, die es schon gab (*bereuen, Abzug, Überstunde*), und gleiche Schreibung mit anderer Bedeutung (*Arm*/*arm*, *Folge*, *Versprechen*) → entfernt bzw. eigene ID; zwei Wörter mit demselben Bild (🧶) → Bild entfernt
- **Wortübersicht mit Lautsprecher-Knopf (2.7.0):** Der zusätzliche Knopf machte die Spalte mit dem deutschen Wort so schmal, dass lange Wörter Buchstabe für Buchstabe untereinander standen („verwitwet“ schon bei normaler Schrift) – die Überbreiten-Prüfung meldet das nicht, gefunden auf den Bildschirmfotos → die türkische Bedeutung (und in der Zusammenfassung der Status) steht jetzt unter dem deutschen Wort, der Knopf rechts daneben
- **GitHub-Prüflauf (2.4.0):** Der Test „jede Lektion hat 15–60 Übungen“ prüfte alle Lektionen in einem einzigen Test; mit über 140 Lektionen dauerte das lokal 4,1 s und auf GitHub länger als das Zeitlimit von 5 s → jetzt ein Test pro Lektion (lokal höchstens 85 ms)
- **Lange Wörter** wie „Staatsangehörigkeit“ oder „Krankenschwester“ waren auf der Wortkarte bei sehr großer Schrift breiter als der Bildschirm, die ganze Seite verrutschte seitlich → die Wortgröße richtet sich nach der Wortlänge, deutsche Wörter werden notfalls umbrochen (auf dem iPhone mit Silbentrennung)
- **Untere Leiste der Lektion** ragte bei sehr großer Schrift rechts aus dem Bildschirm (langer Knopf „Alıştırmalara başla“) → „Geri“ zeigt bei großer Schrift nur den Pfeil, Knopftexte dürfen umbrechen
- **Breite Erklärtabellen** (3 und mehr Spalten, lange deutsche Wörter) wurden auf dem iPhone rechts abgeschnitten (z. B. „am Nachmitta…“), bei sehr großer Schrift auch schmalere Tabellen → Tabellen messen jetzt selbst, ob sie passen, und zeigen ihre Zeilen sonst als Karten untereinander; Satzbau-Tabellen erscheinen als Satz aus beschrifteten Bausteinen mit hervorgehobenem Verb
- Zwei neue Lektionen hatten mehr als 60 Übungen (Bir günüm: 64, Şehirdeki yerler: 63) → gekürzt
- Inhaltsprüfung fand erfundene Wortformen als falsche Antwortoptionen („habst“, „wartt“) → durch echte, aber falsche Formen ersetzt
- Inhaltsprüfung fand Wörter, die noch nicht eingeführt waren (z. B. „viel“, „an der Kasse“, „den Doktor“, „Kinder“ vor der Einführung) → ersetzt
- Alternative Satzstellungen bei Satzbausteinen waren mit den Bausteinen nicht baubar (Großschreibung) → entfernt
- Falsche türkische Übersetzung („Vaktim yok / Vaktim var“ für *Ich habe Zeit*) → korrigiert
- Testerwartung zur Wiederholung falscher Antworten präzisiert (eine Wiederholung, nicht zwei)

## Nicht getestet / Einschränkungen
- **Echtes Safari/WebKit auf dem iPhone** (in dieser Umgebung nur Chromium verfügbar). Empfehlung: nach der Veröffentlichung einmal auf dem iPhone durchklicken und „Zum Home-Bildschirm“ testen.
- **Echte Sprachausgabe:** Klang der deutschen Stimme auf dem iPhone, Lautstärke und Stummschalter (hier gibt es keine Stimmen, die Ausgabe wurde im Test nachgebildet). Empfehlung: auf dem iPhone einmal „Ayarlar → Sesli okunuş → Sesi dene“ antippen.
- Die Veröffentlichung von 2.8.0 auf GitHub Pages: sie geschieht erst nach dem Merge nach `main` (der Ablauf selbst läuft seit den früheren Versionen zuverlässig).
- Teilen/Download der Sicherungsdatei über das iOS-Teilen-Menü (im Test über die Text-Sicherung geprüft).

Für 2.10.0 (Konu anlatımı) wurden Bildschirmfotos im iPhone-Format geprüft: Themenliste, Themenseiten mit Kurzfassung, Farblegende, Satzbau-Bausteinen in Rollenfarben (*Almanca cümlenin temeli*, *Yan cümle*, *dass ve ob*), breite Tabellen als Karten (*Präteritum*), Zahlentabellen (*Sayılar*), Themenverweise in einer Lektion und „Derse dön“. Gefunden und behoben: Satzbau-Tabellen zeigten die Farbmarkierungen roh an (`[s:Ich]`); deutsche Wörter innerhalb von Fettdruck erschienen mit Backticks. Alle 60 Seiten werden außerdem bei jedem Browser-Testlauf bei sehr großer Schrift geprüft (Test 15).

Für 2.11.0 (Themen sortieren) wurde die Themenliste in allen drei Reihenfolgen bei normaler, großer und sehr großer Schrift auf Bildschirmfotos geprüft. Gefunden und behoben: Bei sehr großer Schrift brachen die Knopf-Beschriftungen mitten im Wort um, und Nummer und Stufen-Etikett ließen dem Titel der Themenkarte zu wenig Platz. Jetzt rutschen die Knöpfe bei Bedarf untereinander, und Nummer, Stufe und Gruppe stehen über dem Titel.
