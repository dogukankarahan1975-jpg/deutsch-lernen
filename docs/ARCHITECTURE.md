# Architektur

## Überblick

| Schicht | Ordner | Aufgabe |
|---|---|---|
| Inhalte | `src/content/` | Stufen, Kapitel, Unterkapitel, Lektionen, Wörter, Übungen – reine Daten, getrennt von der Oberfläche |
| Lernlogik | `src/engine/` | Lektionsablauf, automatische Wortübungen, Wiederholungssystem, Wiederholungen und Tests, Auswertungen |
| Lernstand | `src/store/` | Zustand (zustand) mit sofortiger Speicherung in `localStorage`, Export/Import |
| Oberfläche | `src/pages/`, `src/components/`, `src/ui/` | Seiten, Übungskomponenten, Designsystem |
| Theorie | `src/content/theory/` | Themenseiten „Konu anlatımı“ – Daten wie die Lektionen, als eigenes Paket |
| Routing | `src/router.ts` | Kleiner Hash-Router (`#/dersler/…`) |
| PWA | `vite.config.ts` | Manifest, Service Worker (Workbox, Vorab-Cache aller Dateien) |

Technik: React 19, TypeScript (strict), Vite 8, Tailwind CSS 4, zustand 5, vite-plugin-pwa (Workbox). Keine Laufzeit-Abhängigkeit von externen Diensten.

## Inhalte als Daten

`src/content/types.ts` beschreibt alle Inhalte. Eine Lektion (`LessonInput`) enthält:

- `words`: neue Wörter (Deutsch, Artikel, Mehrzahl, Türkisch, Okunuş, Bild/Farbe, Beispiel, Hinweis, Formen, Kategorie, Synonymgruppe)
- `skills`: die Fähigkeiten der Lektion (Typ `grammar`, `vocab`, `letters`, `reading`, `communication`)
- `explain`: Erklärkarten (Text, Beispiele, TR↔DE-Paare, Buchstabenkarten, Tabellen, Tipp, typischer Fehler). Tabellen zeigt `src/components/ExplainTable.tsx`: Passt eine Tabelle nicht in die Bildschirmbreite (z. B. bei sehr großer Schrift), erscheinen ihre Zeilen als Karten untereinander; Satzbau-Tabellen (`layout: 'slots'`) erscheinen als Satz aus beschrifteten Bausteinen.
- `practice`, `review`, `test`: geschriebene Aufgaben für Übung, Wiederholung und Abschlusskontrolle/Tests
- `summary`, `reuse` (frühere Wörter, die wieder geübt werden), `known` (zusätzlich eingeführte Formen), `gen` (Optionen für automatische Übungen)

Geplante Lektionen (`PlannedLesson`) haben nur Titel, Ziel und Stichpunkte. Sie werden angezeigt, aber nie als gelernt gezählt und nie in Tests verwendet. Seit 2.6.0 sind alle Lektionen fertig; der Mechanismus bleibt für spätere Erweiterungen erhalten. Nach der letzten Lektion zeigt die Zusammenfassung dann „Kursun son dersini bitirdin – tebrikler!“ statt „Yeni dersler hazırlanıyor“.

Schreibhilfen (`src/content/helpers.ts`): `noun`, `verb`, `adj`, `phrase` … für Wörter; `gap`, `meaning`, `translate`, `situation`, `compare`, `fix`, `pick`, `order`, `err`, `tf`, `match`, `spell`, `typeIn`, `read` für Aufgaben.

### Wortschatzlektionen (`src/content/vocab.ts`)

Die Wortschatzlektionen („Kelime hazinesi“) werden nicht von Hand mit Aufgaben gefüllt, sondern aus Wörtern mit Beispielsatz erzeugt. `N`, `V`, `A`, `D`, `P`, `O` legen Nomen (mit Artikel und Mehrzahl), Verben (mit er/sie-Form und Perfekt), Adjektive, Adverbien, Wendungen und sonstige Wörter an; im Beispielsatz markieren geschweifte Klammern das neue Wort (`'Ich {reibe} den Käse.'`). `vocab()` baut daraus eine normale Lektion:

- **Wortformen** werden automatisch ergänzt, damit die Inhaltsprüfung Beispielsätze und Tabellen versteht: Verben (ich/du/er/ihr, Vorsilbe, *sich*, Perfekt), Nomen (Mehrzahl, Dativ-Mehrzahl, Genitiv-*s*, schwache Nomen), Adjektive (Endungen).
- **Erklärkarten:** Nomen-Tabelle *Tekil | Çoğul | Anlamı*, Verb-Tabelle *Fiil | ich | er/sie | Anlamı* (ab A2 mit Perfekt), sonst Beispielsätze; dazu optionale Hinweise (`notes`).
- **Aufgaben:** Lückensätze mit türkischer Bedeutung (Ablenker sind die markierten Formen anderer Wörter derselben Lektion), Satzverständnis (Satz → türkische Bedeutung) und Satzbau aus kurzen Beispielsätzen. Die übrigen Wortübungen (Bedeutung, Bild, Zuordnen, Artikel, Schreiben) erzeugt die Engine wie bei jeder Lektion.
- `withVocab(chapter, byChapter)` verteilt die Wortschatzlektionen eines Kapitels gleichmäßig zwischen die Grammatiklektionen (Wortlektion *j* folgt auf Grammatiklektion ⌊(j + ½) · G / W⌋). Grund: verteiltes, abwechselndes Lernen (siehe Lehrplan, „Forschungsgrundlage“). Braucht eine Wortlektion Wörter aus einer bestimmten Grammatiklektion, steht diese in `after` (`vocab({ …, after: 'a1-mengen' })`); die Wortlektion kommt dann frühestens danach. Bei `beforeLast` (A1-Gesamtwiederholung) bleibt das letzte Unterkapitel am Ende. Die Zuordnung zu den Kapiteln steht am Ende jeder `levels/*/kelime.ts`.

Wörter, die schon früher im Kurs vorkommen, behalten ihre ID (Lernstand bleibt erhalten); gleiche Schreibung mit anderer Bedeutung bekommt eine eigene ID (`folge-serie`, `versprechen-n`). Die Inhaltsprüfung meldet doppelte Wörter mit gleicher Bedeutung und doppelt vergebene Bilder. Die Tests unter „Aufbau“ sichern die forschungsbasierte Reihenfolge: keine Gegensatzpaare oder Fast-Synonyme gleichzeitig neu in einer Wortlektion, keine langen Wortblöcke, Satzklammer vor Inversion in A1, Grundregeln des Lesens direkt nach den ersten Wörtern.

### Stufen-Pakete und Laden beim Start

Jede Stufe ist ein eigenes Paket: `src/content/levels/index.ts` listet sie als `import()`-Aufrufe (`LEVEL_LOADERS`), Vite baut daraus je Stufe eine eigene Datei (`basla-….js`, `a1-….js`, `a2-….js`, …). Die Stufen-Dateien hängen nur von den kleinen Schreibhilfen (`build.ts`, `helpers.ts`) ab, nicht vom übrigen App-Code.

- `main.tsx` ruft beim Start `loadContent()` auf: alle Stufen-Pakete werden **gleichzeitig** geladen, danach baut `registerLevels()` die Registry auf, und erst dann erscheint die App. Bis dahin bleibt „Yükleniyor…“ aus `index.html` stehen. Deshalb bleiben alle Nachschlage-Funktionen (`lessonById`, `wordsUpTo` …) synchron – Seiten und Lern-Engine merken vom Laden nichts.
- Schlägt das Laden fehl (erster Start ohne Internet, Verbindung bricht ab), erscheint auf Türkisch „Dersler yüklenemedi.“ mit dem Knopf „Tekrar dene“. Der Lernstand ist davon nicht betroffen.
- Vorteil bei Updates: Ändert sich nur der Inhalt einer Stufe, bekommen nur deren Datei und die kleine Startdatei einen neuen Namen; der Service Worker lädt nur diese neu. Ändert sich nur die Oberfläche, bleiben alle Stufen-Dateien unverändert (geprüft durch zwei Probe-Builds).
- Die Unit-Tests laden die Inhalte genauso (`tests/setup.ts`).

### Übungsarten

| Art (`kind`) | Darstellung |
|---|---|
| `choice` | Auswahl – Bedeutung, Übersetzung, Lückentext, Situation, Dialog, Lesetext, Sätze vergleichen, Satz korrigieren, Bild ↔ Wort |
| `tf` | Richtig/Falsch (Bild oder türkische Bedeutung gegenüber deutschem Satz) |
| `match` | Paare zuordnen (Wort ↔ Bedeutung, Wort ↔ Bild, Person ↔ Verbform) |
| `order` | Satzbausteine ordnen |
| `error` | Falsches Wort im Satz antippen, danach die Korrektur sehen |
| `spell` | Wort aus Buchstaben legen |
| `type` | Wort eintippen (mit ä/ö/ü/ß-Tasten; Groß-/Kleinschreibung und ae/oe/ue/ss werden nachsichtig mit Hinweis akzeptiert) |

## Lektionsablauf (`engine/lessonPlan.ts`)

`buildLessonPlan(lesson, seed, finalAttempt)` erzeugt die Schritte:
Giriş → Wortkarten → Wortübersicht → (kurzer Wiedererkennungsblock) → Erklärungen → Übungsblöcke à 5 → Tekrar → Son kontrol → Özet.

- Automatische Wortübungen (`engine/generate.ts`): Wort→Bedeutung, Bedeutung→Wort, Bild→Wort, Wort→Bild, Richtig/Falsch, Zuordnen, Buchstaben, Artikel.
- **Ablenker** stammen nur aus Wörtern, die bis zu dieser Lektion eingeführt wurden. Bevorzugt aus derselben Kategorie. Ausgeschlossen sind Wörter derselben Synonymgruppe (z. B. *tschüss*/*Auf Wiedersehen*) und Wörter mit überschneidender Bedeutung (z. B. *danke*/*danke schön*).
- Reihenfolge: vom Wiedererkennen (Stufe 1) zum Zuordnen/Übersetzen (Stufe 2) zum Bilden (Stufe 3).
- **Deterministisch:** Der Ablauf hängt nur vom Startwert ab. Der Startwert wird gespeichert, deshalb geht eine unterbrochene Lektion genau an derselben Aufgabe weiter. „Dersi baştan başlat“ erzeugt einen neuen Startwert und damit neue Aufgaben.

Im Block: Eine falsche Antwort wird einmal hinten wieder eingereiht. In der Abschlusskontrolle gibt es keine Wiederholung. Gewertet werden die ersten Versuche; ab 75 % ist die Lektion abgeschlossen.

## Wiederholungssystem (`engine/srs.ts`)

Jedes Wort (`w:<id>`) und jede Fähigkeit (`s:<id>`) hat Statistik und einen Leitner-Kasten 0–6 (Abstände 0, 1, 3, 7, 14, 30, 60 Tage).

- Erste richtige Antwort: Kasten 1, fällig morgen.
- Beförderung nur, wenn das Element fällig ist **und** heute noch nicht befördert wurde. Mehrere richtige Antworten am selben Tag zählen einmal.
- Falsche Antwort: Kasten −2 (mindestens 1), sofort fällig. Die nächste richtige Antwort plant nur „morgen“, befördert aber nicht.
- Status: **Yeni** (nie geübt), **Öğreniliyor** (Kasten 1–2), **Tekrar edilmeli** (fällig oder letzter Versuch falsch), **Öğrenildi** (Kasten ≥ 3, also an mindestens drei Tagen richtig), **Pekiştirildi** (Kasten ≥ 5, auch nach 1–2 Wochen Pause richtig).

## Wiederholungen und Tests (`engine/sessions.ts`)

Als „bearbeitet“ gilt eine Lektion, die abgeschlossen ist oder in der die Übungen erreicht wurden. Nur diese Lektionen liefern Aufgaben – auch die Ablenker kommen nur aus ihren Wörtern.

- **Tekrar et:** `due` (fällige und unsichere Elemente zuerst), `mistakes` (offene Fehler + unsichere Elemente), `words`, `grammar`, `random`, `level`/`chapter`/`topic`/`lesson`. In Wiederholungen werden falsche Antworten einmal wiederholt.
- **Test yap:** `all`, `level`, `chapter`, `topic`, `vocab`, `grammar`, `mistakes`, `random`. Gleichmäßige Verteilung auf die Lektionen (Round-Robin), etwa halb geschriebene Aufgaben (bevorzugt aus dem Testpool) und halb Wortaufgaben. Keine langen Folgen derselben Aufgabenart. Jeder Test wird neu zusammengestellt.
- **Ergebnis:** richtig/falsch, Prozent, Auswertung je Lektion und Bereich (Kelimeler, Dilbilgisi, Harfler ve okuma, Okuma ve anlama, Günlük konuşma), Vergleich mit dem letzten Test derselben Art, Empfehlungen.

## Aussprache anhören (`ui/speech.ts`, `ui/Speak.tsx`)

- Vorgelesen wird mit der **eingebauten Sprachausgabe des Geräts** (Web Speech API, `speechSynthesis`): kein Server, kein Schlüssel, keine Kosten. Auf dem iPhone spricht eine deutsche iOS-Stimme, die auf dem Gerät läuft (auch offline). Es gibt kein Mikrofon und keine Aufnahme.
- `speechText()` bildet den Vorlesetext: Artikel + Wort (`der Tisch`), ohne Platzhalter „…“/„___“, ohne Klammerzusätze („(KI)“, „(z. B.)“), „/“ wird zur Pause („Liebe, Lieber“). `tests/speech.test.ts` prüft das für alle Wörter und Beispielsätze.
- `pickGermanVoice()` wählt nur **deutsche** Stimmen (`de-*`): bevorzugt `de-DE`, verbesserte Stimmen (Premium/Enhanced/Erweitert), bekannte gute Stimmen (z. B. Anna) und lokale Stimmen; Spaßstimmen (Eddy, Grandma …) nur als letzte Wahl. Hat das Gerät Stimmen, aber keine deutsche, wird **nichts** vorgelesen (eine falsche Aussprache wäre schlimmer) und ein türkischer Hinweis erscheint. Meldet der Browser (noch) keine Stimmen, wird mit `lang = de-DE` vorgelesen.
- `speak()` wird direkt im Tipp-Ereignis aufgerufen (iOS spielt sonst nichts ab), bricht eine laufende Ausgabe ab und nutzt das Tempo aus den Einstellungen (normal 0,9 / langsam 0,6).
- iPhone-Stummschalter: Vor dem Vorlesen stellt `prepareAudio()` die Audio-Sitzung auf „playback“ (`navigator.audioSession`, Safari ab iOS 16.4) und spielt 0,1 s Stille über ein `<audio>`-Element ab.
- Wächter: Beginnt die Ausgabe nicht innerhalb von 1,8 s, folgt ein zweiter Versuch mit der Standardstimme (`lang = de-DE`, ohne feste Stimme); beginnt auch er nicht, meldet `onNoStart` einen türkischen Hinweis. „Sesi dene“ in den Ayarlar zeigt die deutschen Stimmen des Geräts und das Ergebnis.
- Knöpfe: Wortkarte (Wort und Beispielsatz), Wortübersicht, Zusammenfassung („Kelimelerin durumu“), Wortliste, Beispielsätze und Buchstabenkarten in den Erklärungen. **Nicht** in Übungen: Es gibt keine Hör-Aufgaben, und der Knopf soll keine Lösung verraten.
- Einstellungen: `ses` (an/aus, Standard an) und `sesHizi` (`normal`/`yavas`). Ältere gespeicherte Stände und Sicherungen bekommen die Standardwerte automatisch.

## Theoriebereich „Konu anlatımı“ (`content/theory/`, `pages/TheoryPages.tsx`)

- **Daten:** `types.ts` beschreibt eine Themenseite (`TheoryTopic`): Gruppe, Stufe, türkischer Titel, deutscher Fachbegriff, Kurzfassung, Abschnitte aus Bausteinen (Absatz, Beispiele, Tabelle, Schritte, Liste, Gegenüberstellung, typische Fehler, Regel-/Tipp-/Achtung-Kasten), Verweise auf verwechselbare Themen (`confuse`), Lektionen (`lessons`), Zusatzwörter (`known`) und Suchwörter. Eine Datei je Gruppe (`cumle.ts`, `zaman.ts`, `soru.ts`, `fiil.ts`, `isim.ts`, `hal.ts`, `edat.ts`, `sifat.ts`, `yan.ts`, `kip.ts`, `pratik.ts`), Reihenfolge in `topics.ts`, Gruppen in `index.ts`.
- **Laden:** `loadTheory()` lädt `topics.ts` per `import()`: ein eigenes Paket (rund 265 KB, 83 KB komprimiert), das erst beim ersten Öffnen eines Themas oder einer Lektion mit Themenverweis geladen wird. Der Service Worker speichert es vorab, offline funktioniert also alles. Während des Ladens steht „Konular yükleniyor …“, bei einem Fehler eine türkische Meldung.
- **Farbrollen:** In deutschen Texten markiert `[v:…]` usw. das Satzglied (`engine/text.ts`: `splitRoles`, `rolesIn`, `stripMarks`). `De` (`ui/kit.tsx`) färbt die Rollen, `RoleLegend` zeigt nur die Farben, die auf der Seite vorkommen. In Satzbau-Tabellen (`layout: 'slots'`) bekommt ein Baustein, der ganz aus einer Rolle besteht, deren Farbe (`components/ExplainTable.tsx`). Die Vorlesefunktion entfernt die Markierungen (`ui/speech.ts`). Türkische Texte (`Tr`) dürfen deutsche Stellen auch innerhalb von Fettdruck enthalten.
- **Reihenfolgen:** `THEORY_PATH` (`content/theory/index.ts`) ist die empfohlene Lesereihenfolge: Stufe für Stufe wie im Kurs, Grundlagen vor dem, was auf ihnen aufbaut. `sortTopics(topics, sort)` liefert die Themen als `onerilen` (empfohlene Reihenfolge), `zorluk` (nach Stufe, innerhalb der Stufe nach Gruppe) oder `grup` (nach Gruppe). Die Wahl steht in den Einstellungen (`settings.konuSira`, Standard `onerilen`), bleibt also gespeichert und kommt mit in die Sicherung. Die Themenliste zeigt den Lernweg nummeriert, die Schwierigkeit mit einer Überschrift je Stufe, die Gruppen wie bisher; „Önceki / Sonraki konu“ folgt der gewählten Reihenfolge.
- **Seiten:** Themenliste mit Suche (Groß/Klein, deutsche Umlaute und türkische Sonderzeichen werden angeglichen) und Themenseite mit Kurzfassung, Farblegende, Inhaltsverzeichnis, Abschnitten, Verwechslungen, Lektionen sowie vorherigem und nächstem Thema. `TheoryLinks` zeigt auf Einführung und Zusammenfassung einer Lektion bis zu drei Themenseiten, deren `lessons` die Lektion enthalten (Hauptthema zuerst: die Lektion steht dort weiter vorn).

## Lernstand (`store/`)

`useProgress` (zustand + `persist`) speichert unter dem Schlüssel `almanca-ogreniyorum` in `localStorage`:
Einstellungen, letzte Position, Stand je Lektion (inkl. laufendem Durchgang: Startwert, Schritt, Block-Warteschlange), Statistik je Wort/Fähigkeit, Fehlerliste (max. 150), Testergebnisse (max. 60), Tagesaktivität (max. 400 Tage) und eine laufende Wiederholung/Test (zum Fortsetzen).

Jede Antwort wird **sofort** gespeichert. Ist der Speicher nicht verfügbar (z. B. privater Modus), zeigt die Startseite eine Warnung.

**Sicherung** (`store/backup.ts`): JSON mit Kennung `almanca-ogreniyorum`, Format 1. Export über das Teilen-Menü (iOS: z. B. WhatsApp, Dateien, Mail), Download oder als kopierbarer Text. Import aus Datei oder Text, mit Prüfung und Bestätigung.

## Routing und Veröffentlichung

- Hash-Routen (`#/`, `#/dersler`, `#/dersler/<stufe>`, `#/bolum/<kapitel>`, `#/ders/<lektion>`, `#/tekrar`, `#/tekrar/oturum`, `#/test`, `#/test/oturum`, `#/test/sonuc/<id>`, `#/konular`, `#/konular/<thema>`, `#/ogrendiklerim`, `#/ogrendiklerim/kelimeler`, `#/ayarlar`, `#/yardim`). Eine Themenseite mit `?ders=<lektion>` (aus einer Lektion geöffnet) führt mit „Zurück“ und „Derse dön“ wieder in die Lektion. Unbekannte Adressen zeigen eine Seite mit Weg zurück.
- „Geri“ führt immer zur logischen übergeordneten Seite (nicht zur Browser-Historie), damit es auch in der installierten iPhone-App ohne Browser-Zurück funktioniert.
- Vite-`base` = `/deutsch-lernen/` (über `BASE_PATH` änderbar). Der Service Worker cached alle Dateien vorab; neue Versionen werden im Hintergrund geladen und aktiviert. Beim Start werden Caches der Vorgängerversion 1.x gelöscht.

## Qualitätssicherung

- `tests/content.test.ts`: Struktur, eindeutige IDs, gültige Aufgaben, **nur bekannte deutsche Wörter je Lektion**, türkische Aufgabenstellungen, Artikel und Okunuş, genug Übungen je Lektion.
- `tests/theory.test.ts`: jede Themenseite: Kurzfassung, mindestens 4 Abschnitte und 8 Beispiele, saubere Markierungen (gerade Zahl von `` ` `` und `**`, keine Reste von `[ ] { }`), gültige Gruppen, Stufen, Verweise und Lektionen, **nur bis zur Stufe der Seite eingeführte deutsche Wörter** (Wortteile wie `-ieren` oder `ein·ge·kauft` ausgenommen, Zusatzformen in `known`).
- `tests/speech.test.ts`: Vorlesetexte aller Wörter und Beispielsätze, Wahl der deutschen Stimme.
- `tests/engine.test.ts`: Wiederholungssystem, Text-Hilfen, Generatoren, Lektionsablauf, Wiederholung/Test nur aus bearbeiteten Inhalten, Speicherlogik, Sicherung.
- `e2e/app.test.cjs`: Browser-Tests (Chromium mit iPhone-13-Emulation) gegen den E2E-Build (`--mode e2e`), in dem richtige Antworten als `data-correct` markiert sind, damit Lektionen automatisch gelöst werden können. Der Produktions-Build enthält diese Markierungen nicht.

## Bekannte Grenzen

- Getestet wurde in Chromium mit iPhone-Emulation, nicht in echtem Safari/WebKit. Auf echten iPhones bitte einmal durchklicken.
- Okunuş ist eine **ungefähre** Lesehilfe in türkischen Buchstaben, keine exakte Lautschrift.
- Klang und Qualität der Vorlesestimme hängen vom Gerät ab (iPhone: deutsche iOS-Stimme). Im Test-Chromium gibt es keine Stimmen; die Browser-Tests bilden die Sprachausgabe nach. Ob der Ton bei eingeschaltetem Stummschalter zu hören ist, entscheidet das Gerät.
- Bilder sind Emojis; ihr Aussehen hängt vom Betriebssystem ab (auf dem iPhone: Apple-Emojis).
- iOS kann Daten von Websites, die lange nicht geöffnet wurden, löschen. Als Home-Bildschirm-App ist das deutlich seltener. Regelmäßige Sicherung wird empfohlen.
- Satzbausteine prüfen die Reihenfolge des Hauptsatzes; alternative Wortstellungen werden nur akzeptiert, wenn sie in der Aufgabe hinterlegt sind.
