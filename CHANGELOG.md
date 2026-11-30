# Änderungen

## 2.11.0 – 2026-11-30

**Konu anlatımı: Themen sortieren** (Wunsch: die Themen mit einem Knopf nach empfohlener Reihenfolge, in der alles aufeinander aufbaut, und nach Schwierigkeit ordnen).

- Neuer Umschalter **„Sıralama“** über der Themenliste: **„Önerilen“** – empfohlene Reihenfolge, in der jedes Thema auf den vorherigen aufbaut (nummeriert 1–60, Stufe für Stufe wie im Kurs, Grundlagen zuerst: z. B. Artikel vor Akkusativ, Satzklammer vor Inversion, *zu* + Infinitiv vor *damit / um … zu*); **„Zorluk“** – nach Schwierigkeit von Başlangıç bis B2, mit Überschrift je Stufe; **„Gruplar“** – nach Themengruppen. Die Wahl wird gespeichert, und „Önceki / Sonraki konu“ auf den Themenseiten folgt ihr (mit Anzeige „Önerilen sıra · 7 / 60“).
- Die Themenkarten zeigen Nummer, Stufe und Gruppe jetzt oben; der Titel hat die volle Breite und bleibt auch bei sehr großer Schrift gut lesbar.
- Die Hilfe-Seite erklärt die drei Reihenfolgen.
- Geprüft: 2 923 Unit-Tests (neu: empfohlene Reihenfolge vollständig, Stufen werden nie wieder leichter, Grundlagen zuerst, Sortierung nach Stufe und Gruppe), 15 Browser-Tests (erweitert um alle drei Ansichten und das Speichern der Wahl), Bildschirmfotos bei normaler, großer und sehr großer Schrift.

## 2.10.0 – 2026-11-30

**Neuer Bereich „Konu anlatımı“ (Theorie)** (Wunsch: alle wichtigen Themen an einer Stelle, sehr ausführlich und farbig erklärt – wie es funktioniert, wie man es anwendet und womit man es verwechseln kann –, ohne sich durch ganze Lektionen klicken zu müssen).

- **60 ausführliche Themenseiten in 11 Gruppen:** Cümle yapısı (7), Zamanlar (7), Soru sormak (4), Fiiller (8), İsimler ve zamirler (4), Hâller (4), Edatlar (3), Sıfatlar (2), Bağlaçlar ve yan cümleler (9), Kipler ve resmî dil (7), Günlük hayat (5). Erreichbar über die neue Karte **„Konu anlatımı“** auf der Startseite.
- **Jede Seite** hat eine Kurzfassung („Kısaca“), ein Inhaltsverzeichnis und 4–8 Abschnitte: Wozu dient das? Wie wird es gebildet (Schritt für Schritt, Satzbau-Bausteine, Tabellen)? Wann benutzt man es? Was ist anders als im Türkischen? Dazu Regel-, Tipp- und Achtung-Kästen, typische Fehler mit Korrektur und Begründung, **„Karıştırılan konular“** (Verweise auf leicht verwechselbare Themen) und die Lektionen, in denen das Thema geübt wird.
- **Abgrenzungen**, die oft verwechselt werden, z. B.: *Perfekt* oder *Präteritum* (und dass es den Unterschied *-di / -miş* im Deutschen nicht gibt), *-mıştı* ≈ Plusquamperfekt, *als / wenn / wann*, *dass / ob / wenn*, *weil / denn / deshalb*, *obwohl / trotzdem / trotz*, *damit / um … zu*, *nicht müssen* (nicht nötig) und *nicht dürfen* (verboten), die drei Aufgaben von *werden*, *seit / vor*, *zu Hause / nach Hause*, *liegen / legen*, *sein / ihr*, *konnte / könnte*, *halb neun* = 8:30.
- **Farben für Satzglieder** in allen deutschen Beispielen: Verb, Subjekt, Akkusativ, Dativ, Genitiv, Zeit/Ort/Art, Konjunktion/Fragewort, Verneinung – mit Farblegende auf jeder Seite. Satzbau-Tabellen zeigen jeden Baustein in seiner Farbe.
- Suche (Groß/Klein und Umlaute egal), Lautsprecher-Knopf bei jedem Beispiel, „Önceki / Sonraki konu“.
- **Verknüpfung mit den Lektionen:** Auf der Einführung und der Zusammenfassung einer Lektion erscheinen bis zu drei passende Themenseiten (das Hauptthema zuerst). Von dort führt **„Derse dön“** zurück an dieselbe Stelle der Lektion.
- **Nur bekannte Wörter:** Die deutschen Beispiele einer Themenseite benutzen nur Wörter, die bis zu ihrer Stufe im Kurs eingeführt sind, und wenige auf der Seite selbst erklärte Formen (z. B. Konjugationstabellen). Ein neuer Test prüft das für jede Seite.
- Die Hilfe-Seite erklärt den neuen Bereich und die Farben.
- Technik: Die Themenseiten sind ein eigenes Paket (rund 83 KB komprimiert), das erst beim Öffnen geladen und für die Offline-Nutzung vorab gespeichert wird. In türkischen Texten dürfen fett gedruckte Stellen jetzt auch deutsche Wörter enthalten.
- Beim Schreiben aufgefallen, noch nicht geändert: Der Kurs hat keine eigene Lektion zum Imperativ (*Komm! Kommen Sie!*) und keine zu Ordnungszahlen im Datum (*am dritten Mai*). Beide Themen gibt es jetzt als Themenseite.
- Geprüft: 2 919 Unit-Tests (davon 182 für die Themenseiten), 15 Browser-Tests (zwei neue: Themenliste, Suche, Themenseite, Verweise, Lektion und zurück; jede Themenseite bei sehr großer Schrift ohne Überbreite und ohne Rohmarkierungen).

## 2.9.0 – 2026-11-30

**Reihenfolge und Aufbau nach Sprachlern-Forschung.** Es wurden keine Inhalte neu geschrieben, sondern vorhandene umgeordnet. Quellen und Begründungen stehen im Lehrplan (Abschnitt „Forschungsgrundlage“).

- **Wortschatz und Grammatik wechseln sich ab:** Die Wortschatzlektionen stehen nicht mehr als Block am Kapitelende (vorher bis zu 14 hintereinander), sondern sind gleichmäßig zwischen die Grammatiklektionen verteilt. Verteiltes, abwechselndes Lernen wird nachweislich besser behalten (Cepeda u. a. 2006; Nakata & Suzuki 2019). Die Wiederholung in jeder Lektion mischt jetzt Wörter und Grammatik.
- **A1: Satzklammer vor Inversion:** *Fiil ikinci sırada* (*Heute arbeite ich.*) kommt jetzt nach den Modalverben (*Ich muss heute arbeiten.*), so wie Lernende die deutsche Wortstellung nachweislich erwerben (Clahsen, Meisel & Pienemann 1983; Pienemann 1998). Die Wörter *zuerst, dann, immer, oft, manchmal, nie* werden dafür schon im Kapitel *Zaman* eingeführt, verteilt auf drei Lektionen.
- **Leseregeln früher:** *Okuma kuralları (1)* (Vokallänge, Wortendungen, harte Endlaute) steht jetzt direkt nach den ersten Wörtern. *Okuma kuralları (2)* (Buchstabengruppen, Betonung, Fremdwörter) bleibt am Ende von Başlangıç. Grund: systematische Leseregeln wirken früh am besten.
- **Keine Gegensätze und Fast-Synonyme gleichzeitig neu:** 88 Wörter wurden in eine andere Lektion verschoben, damit z. B. *voll/leer*, *ziehen/drücken*, *Norden/Süden* oder *wütend/sauer/böse* nicht in derselben Lektion neu sind. Solche Paare werden sonst häufiger verwechselt (Tinkham 1993; Waring 1997; Nation 2000). Wortfamilien (*Lüge/lügen*), weibliche Formen und durchsichtige Bildungen (*treu/untreu*, *einsteigen/aussteigen*) bleiben bewusst zusammen. Zwei doppelt eingeführte Wörter entfallen (*Einnahme*, *Ausgabe* in B2).
- Vier neue automatische Prüfungen sichern diese Regeln ab.
- Gesamt: 446 Lektionen, 4 006 Wörter, rund 22 000 Übungen. Der Lernstand bleibt erhalten, alle IDs sind unverändert.

## 2.8.0 – 2026-11-30

**Wortschatz auf echtem Niveau und Leseregeln** (Wunsch: so viele Wörter, dass man wirklich A1, A2, B1 und B2 erreicht, und Lesen Schritt für Schritt lernen).

- **Lesen lernen:** neues Kapitel *Okuma kuralları* am Ende von Başlangıç (6 Lektionen): lange und kurze Vokale (*ie, ah, ee*, Doppelkonsonanten), Wortendungen (*-er, -e, -en, -el, -ig*), harte Endlaute (*Hund, Tag, Kind*), *ch* (*ich/ach*), *chs, ng, nk, sp, st, eu/äu*, Betonung, Fremdwörter (*-tion, -ieren, ph, th, v*). Jedes Beispiel hat einen Lautsprecher-Knopf.
- **Wortschatz von 1 335 auf 4 008 Wörter:** Jedes Kapitel endet jetzt mit dem Unterkapitel *Kelime hazinesi* – 242 thematische Wortschatzlektionen passend zum Kapitel (z. B. Körper und Gesundheit beim Arzt-Kapitel, Bank, Steuern und Wohnungsmarkt bei der Amtssprache).
- Wörter insgesamt: nach A1 **902**, nach A2 **1 637**, nach B1 **2 402**, nach B1+ **2 701**, nach B2 **4 008** – das entspricht dem üblichen Umfang der Stufen (B1 rund 2 400, B2 rund 4 000).
- Jede Wortschatzlektion hat türkische Erklärkarten mit Tabellen (Artikel und Mehrzahl; Verben mit *ich*- und *er/sie*-Form, ab A2 mit Perfekt), Lückensätze mit türkischer Bedeutung, Satzverständnis, Satzbau und die üblichen Wortübungen (Bedeutung, Bild, Zuordnen, Artikel, Schreiben). Wiederholungen und Tests nutzen die neuen Wörter automatisch.
- Aussprache: Lautsprecher-Knopf für jedes neue Wort und jeden Beispielsatz, *okunuş* für alle neuen Wörter.
- Grundwörter, die bisher erst spät vorkamen (z. B. *Wetter, Frühstück, kaputt, geben, Handy, arm, hungrig, halten, fallen*), werden jetzt auf der passenden Stufe eingeführt. Verschobene Wörter behalten ihre ID – der Lernstand bleibt erhalten.
- Neu u. a.: Bewegungsverben, Körperteile, Putzen und Werkzeug, Himmelsrichtungen, Fernsehen, Hobbys (A2) · Krankheitszeichen, Aussehen, Stoffe und Muster, Formen und Maße, Mülltrennung, Büro, Religion und Feste, Staat (B1) · Familie, Auto, Kochen und Geschmack (B1+) · Bank und Steuern, Wohnungsmarkt, Projektarbeit, Krankenhaus, Liebe und Ehe, Unwetter und Ökosysteme, Recht und Polizei, Diplomatie, Bevölkerung, Universität, Redewendungen (B2).
- Inhaltsprüfung erweitert: Kein Wort wird zweimal mit derselben Bedeutung eingeführt, und jedes Bild (Emoji) gehört zu genau einem Wort (sonst gäbe es zwei gleiche Bilder in einer Bild-Übung).
- Gesamt jetzt: 446 fertige Lektionen, 4 008 Wörter, rund 22 000 Übungen.
- Geprüft: 2 733 Unit-Tests, 13 Browser-Tests, 17 neue Lektionen aus allen Stufen bei sehr großer Schrift vollständig durchgespielt (siehe Testbericht).

## 2.7.1 – 2026-11-29

**Sprachausgabe robuster** (Rückmeldung: auf dem Handy kam kein Ton).

- iPhone: Beim Antippen wird die Audio-Sitzung der Seite auf „Wiedergabe“ gestellt und kurz Stille abgespielt – so ist die Sprachausgabe auch bei eingeschaltetem Stummschalter zu hören, soweit iOS das erlaubt
- Beginnt die Ausgabe nicht, folgt automatisch ein zweiter Versuch mit der Standardstimme des Geräts; danach ein türkischer Hinweis, was zu tun ist (Stummschalter, Lautstärke, Kopfhörer, deutsche Stimme laden)
- „Sesi dene“ zeigt die deutschen Stimmen des Geräts, ob die Ausgabe wirklich begonnen hat, und sonst eine Schritt-für-Schritt-Hilfe
- Hörbeispiele jetzt auch in den Erklärungen: Beispielsätze und Buchstabenkarten (z. B. w → *Wasser*) haben einen Lautsprecher-Knopf

## 2.7.0 – 2026-11-29

**Aussprache anhören:** Jedes neue Wort hat jetzt einen Lautsprecher-Knopf („Dinle“). Bewusst freiwillig: ohne Mikrofon, ohne Hör-Aufgaben, abschaltbar.

- Vorgelesen wird mit der eingebauten deutschen Stimme des Geräts (Web Speech API): kostenlos, ohne Konto, ohne Schlüssel; auf dem iPhone läuft die Stimme auf dem Gerät, also auch offline
- Knöpfe auf der Wortkarte (Wort mit Artikel und Beispielsatz), in der Wortübersicht, in der Zusammenfassung und in der Wortliste – nicht in Übungen
- Saubere Vorlesetexte für alle 1 335 Wörter (ohne „…“, Klammern, Schrägstriche), automatisch geprüft
- Es wird nur mit einer deutschen Stimme vorgelesen (beste verfügbare, z. B. „Anna“); fehlt sie, erscheint ein türkischer Hinweis statt einer falschen Aussprache
- Ayarlar: „Sesli okunuş“ an/aus, Tempo normal/langsam, „Sesi dene“ mit Anzeige der Stimme und Hilfe; Yardım erklärt die Funktion
- Wortübersicht und Zusammenfassung: Bedeutung und Status stehen jetzt unter dem deutschen Wort (mehr Platz für lange Wörter)

## 2.6.0 – 2026-11-29

**B2 ist vollständig – damit sind alle sechs Stufen fertig.** 27 neue Lektionen in 9 Kapiteln. Die Gliederung wurde an die ursprünglichen Vorgaben angepasst (vorher 13 Lektionen in 5 Kapiteln): Es fehlten u. a. Gesundheit, Beziehungen, komplexe Satzstrukturen und selbstständiges Textverständnis.

- Kapitel 1 *Karmaşık cümleler*: *falls, sofern, indem, auf diese Weise* · *sodass, so … dass, ohne … zu, statt … zu* (mit dem Rat, nie ungelesen zu unterschreiben) · *je … desto/umso, während, im Gegensatz zu*
- Kapitel 2 *Resmî dil*: Nominalstil (*nach Erhalt, bei Ankunft, fällig*) · Nomen-Verb-Verbindungen (*einen Antrag stellen, in Kraft treten*) · *aufgrund, außerhalb, bezüglich, mithilfe, gemäß* · *ist … zu, lässt sich, -bar*, Zustandspassiv · Partizipien als Adjektive (*die folgenden/beigefügten Unterlagen, der zu zahlende Betrag*)
- Kapitel 3 *Konjunktiv ve tahmin*: *hätte gemacht / wäre gekommen*, *Ich hätte … sollen* · Konjunktiv I in Nachrichten erkennen (*sei, habe, es gebe*) · Vermutungen nach Sicherheit geordnet (*muss – dürfte – wird wohl – kann*, *angeblich*)
- Kapitel 4 *Çalışma hayatı ve ekonomi*: Arbeitsbedingungen, Mindestlohn, Betriebsrat, Weiterbildung, Homeoffice · Bewerbungsschreiben in vier Teilen · Inflation, Unternehmen, Gewinn/Verlust, Kredit und Zinsen
- Kapitel 5 *İnsanlar ve toplum*: Beziehungen (*sich verlassen auf, sich versöhnen*) · gesunde Lebensweise, seelische Gesundheit, Vorsorgeuntersuchung · Vielfalt, Vorurteile, Diskriminierung (verboten; kostenlose Beratungsstellen), Gleichberechtigung
- Kapitel 6 *Teknoloji ve çevre*: Apps, Datenschutz, künstliche Intelligenz (Wichtiges mit einer zweiten Quelle prüfen) · Umwelt, Klimawandel, Mülltrennung (Gelbe/Blaue Tonne, Biotonne), Energie sparen
- Kapitel 7 *Medya ve siyaset dili*: Schlagzeilen, Quellen (*laut, nach Angaben von, zufolge*), Nachricht vs. Kommentar · Politik als Wortschatz, ausdrücklich ohne politische Wertung (Demokratie, Bundestag, Wahl, Gesetz, Grundgesetz)
- Kapitel 8 *Tartışma ve özet*: Argumentieren (Meinung – Begründung – Beispiel – Gegenargument – Schluss) · schriftlich diskutieren (zustimmen, widersprechen, ergänzen) · zusammenfassen
- Kapitel 9 *Dilin incelikleri ve bağımsız okuma*: Redewendungen (*Daumen drücken, nur Bahnhof verstehen*) · Modalpartikeln (*doch, mal, ja, eben, eigentlich, ruhig*) · Abschlusslektion „selbstständig lesen“ mit dem ehrlichen Hinweis, dass B2 ein langfristiges Ziel bleibt
- Nach der letzten Lektion zeigt die Zusammenfassung „Kursun son dersini bitirdin – tebrikler!“ (vorher „Yeni dersler hazırlanıyor“, solange es noch geplante Lektionen gab)
- B2 ist ein eigenes Paket (`levels/b2/`); `planned.ts` entfällt
- Gesamt jetzt: 198 fertige Lektionen, 1 335 Wörter, rund 10 000 Übungen
- Geprüft: alle 27 B2-Lektionen bei sehr großer Schrift vollständig durchgespielt, Unit- und Browser-Tests (siehe Testbericht)

## 2.5.0 – 2026-11-29

**B1+ ist vollständig.** 17 neue Lektionen in 6 Kapiteln. Die Gliederung wurde um ein Kapitel ergänzt, damit die B1-Grammatik vollständig ist.

- Kapitel 1 *B1 dilbilgisini tamamlamak*: Genitiv (*am Ende des Monats, wegen des Wetters, Ayşes Sohn*), *lassen* (*Ich lasse mein Auto reparieren.*, *Lass uns …!*), *entweder … oder, sowohl … als auch, weder … noch, nicht nur … sondern auch, zwar … aber*
- Kapitel 2 *Dilbilgisi tekrarı*: alle Fälle mit *Wer/Wen/Wem/Wessen*, Verben mit Dativ, alle Zeiten in einer Lebensgeschichte, lange Sätze in Teile zerlegen
- Kapitel 3 *Uzun metinler*: Lesestrategie, unbekannte Wörter aus Teilen erschließen, Hauptaussage (*Es geht um …*), Details finden (Aushang, Fahrplan, Öffnungszeiten)
- Kapitel 4 *Zor günlük durumlar*: Online-Kauf und Rückgabe (14 Tage Widerrufsrecht), Schule (Elternabend, Klassenfahrt, Entschuldigung), Konflikte mit Nachbarn und Kollegen ruhig lösen
- Kapitel 5 *Hata analizi*: typische Fehler türkischsprachiger Lernender – Artikel (mit Endungsregeln), Wortstellung, Präpositionen (*nach/zu/in, seit/vor, bei/mit*)
- Kapitel 6 *Çok parçalı görevler*: Mischaufgaben Umzug (Anzeige, Anfrage, Kaution, Ummeldung) und Arzt/Versicherung (Termin, Fragebogen, Facharzt, Zuzahlung, Notaufnahme)
- Gesamt jetzt: 171 fertige Lektionen, 1 171 Wörter, rund 8 600 Übungen; B2 (13 Lektionen) gegliedert
- Geprüft: alle 17 B1+-Lektionen bei sehr großer Schrift vollständig durchgespielt, 1 061 Unit-Tests, 12 Browser-Tests

## 2.4.0 – 2026-11-29

**B1 ist vollständig.** 40 neue Lektionen in 12 Kapiteln – wie bisher mit türkischen Erklärungen, Beispielen vor Regeln, Übungsblöcken, Wiederholung und Abschlusskontrolle. Die B1-Gliederung wurde dabei überarbeitet (mehr Alltagsnutzen, z. B. höfliche Bitten und Behördenbriefe).

- Kapitel 1 *Geçmiş ve gelecek*: Präteritum (regelmäßig und unregelmäßig), *konnte/musste/wollte* + *sollen*, wann Perfekt und wann Präteritum, Futur mit *werden*
- Kapitel 2 *Yan cümleler*: *da/deswegen/nämlich/wegen*, *obwohl/trotzdem/trotz*, *als* oder *wenn* (mit Lebenslauf), *bevor/nachdem* + Plusquamperfekt, *während/bis*, *um … zu* und *damit*, *zu* + Infinitiv, indirekte Fragen (*Wissen Sie, wo …?*, *ob*)
- Kapitel 3 *Kibar rica ve dilekler*: Konjunktiv II – *würde gern*, *hätte/wäre* (*Wenn ich Zeit hätte, …*, *Keşke*), *Könnten Sie …?*, *Du solltest …*, *An deiner Stelle …*
- Kapitel 4 *İlgi cümleleri*: Relativsätze mit *der/die/das/den*, Dativ, Präposition und *wo*
- Kapitel 5 *Sıfatlar ve karşılaştırma*: Adjektivendungen nach *der* und nach *ein* (mit „im Zweifel -en“), Komparativ/Superlativ, *als* und *so … wie*
- Kapitel 6 *Edilgen yapı*: Passiv Präsens, Präteritum und mit Modalverb (*muss … eingereicht werden*) – mit Blick auf Behördenbriefe und Nachrichten
- Kapitel 7 *Fiil ve edat*: *warten auf, denken an, sich freuen auf/über, sich kümmern um …*, *worauf?/darauf*
- Kapitel 8 *Görüş bildirmek*: Meinung äußern, zustimmen und höflich widersprechen, Vor- und Nachteile, Entscheidungen begründen
- Kapitel 9 *Yazılı iletişim*: formelle E-Mail, Beschwerde, Behördenbriefe verstehen (*Aktenzeichen, Bescheid, Widerspruch, Mahnung*), kurze Nachrichten
- Kapitel 10 *Sağlık ve sigorta*: Arztbriefe und Befunde (*ohne Befund* = gute Nachricht), Versicherungen, Schaden melden
- Kapitel 11 *İş ve resmî daireler*: Arbeitsvertrag, Lohnabrechnung (brutto/netto), Jobcenter und Ausländerbehörde
- Kapitel 12 *Toplum ve medya*: Medien und Betrug im Internet/am Telefon (Link nicht anklicken, PIN nie weitergeben), Gesellschaft und Zusammenleben
- Gesamt jetzt: 154 fertige Lektionen, 1 071 Wörter, rund 7 700 Übungen; B1+ und B2 (27 Lektionen) gegliedert
- GitHub-Prüflauf repariert: Der Test „15–60 Übungen“ läuft jetzt je Lektion (vorher ein einziger Test über alle Lektionen, der auf dem langsameren GitHub-Rechner das Zeitlimit von 5 s überschritt)
- Geprüft: alle 40 B1-Lektionen bei sehr großer Schrift vollständig durchgespielt, 959 Unit-Tests, 12 Browser-Tests

## 2.3.0 – 2026-11-29

**Schnellere Updates.** Jede Stufe (Başlangıç, A1, A2, B1 …) ist jetzt ein eigenes Paket.

- Bei einem Update lädt das Handy nur noch die Teile neu, die sich geändert haben – kommt z. B. ein neues B1-Kapitel dazu, bleiben Başlangıç, A1 und A2 unverändert im Speicher
- Die Startdatei ist dadurch deutlich kleiner (367 kB statt 920 kB, gepackt 109 kB statt 270 kB); alle Stufen werden beim Start gleichzeitig geladen, offline wie bisher aus dem Zwischenspeicher
- Falls die Inhalte beim allerersten Start nicht geladen werden können (kein Internet), erscheint eine ruhige Meldung „Dersler yüklenemedi.“ mit dem Knopf „Tekrar dene“
- Für Lernende ändert sich sonst nichts; der Lernstand bleibt erhalten
- Geprüft: 606 Unit-Tests, 12 Browser-Tests (neu: Ladefehler und „Tekrar dene“)

## 2.2.0 – 2026-11-29

**A2 ist vollständig.** 40 neue Lektionen in 11 Kapiteln – wie bisher mit türkischen Erklärungen, Beispielen vor Regeln, Übungsblöcken, Wiederholung und Abschlusskontrolle.

- Kapitel 1 *Geçmişi anlatmak*: Perfekt mit *haben* und *sein*, regelmäßige und unregelmäßige Partizipien, *war* und *hatte*
- Kapitel 2 *Ayrılabilen ve dönüşlü fiiller*: trennbare Verben (*aufstehen, einkaufen, anrufen …*), reflexive Verben (*sich waschen, sich freuen …*), Tagesablauf in Gegenwart und Vergangenheit
- Kapitel 3 *Akkusativ ve Dativ*: Fälle über die türkischen Kasus erklärt (*ev → evi → eve*), Pronomen *mich/mir, dich/dir …*, Possessivartikel
- Kapitel 4 *Edatlar*: Präpositionen mit Dativ und Akkusativ, *Wo? / Wohin?*, Zeitangaben (*seit, vor, ab, in*), Öffnungszeiten
- Kapitel 5 *Cümleleri bağlamak*: *und, aber, oder, denn, deshalb, sondern*, Nebensätze mit *weil, dass, wenn* (Verb am Ende, wie im Türkischen), Notrufnummern 110/112/116 117
- Kapitel 6 *Doktor ve sağlık*: Termine vereinbaren/verschieben/absagen, Hausarzt und Überweisung, Beschwerden, Beipackzettel, Krankmeldung beim Arbeitgeber
- Kapitel 7 *Resmî işler ve banka*: Anmeldung im Bürgeramt, Bank und Geldautomat (PIN nie weitergeben), Briefe vom Amt (Frist!), Verträge und Kündigung (Vorsicht an der Haustür)
- Kapitel 8 *İş hayatı*: Stellenanzeigen und Bewerbung, Kollegen (*du/Sie*), Schichten und Dienstplan
- Kapitel 9 *Ev ve kira*: Wohnungsanzeigen und Abkürzungen, Kalt-/Warmmiete, Nebenkosten, Kaution, Probleme in der Wohnung, Nachtruhe
- Kapitel 10 *İletişim*: Telefonate als geschriebene Beispiele (keine Sprachfunktion), Kurznachrichten, formelle und informelle E-Mails
- Kapitel 11 *Boş zaman ve duygular*: Hobbys (*gern – lieber – am liebsten*), Gefühle und Heimweh, Reisen, Reklamationen und Umtausch
- Gesamt jetzt: 114 fertige Lektionen, 807 Wörter, rund 5 700 Übungen; B1–B2 (58 Lektionen) gegliedert
- Darstellung: sehr lange Wörter werden überall notfalls umbrochen (auch mitten im türkischen Text); türkische Endungen hängen nicht mehr direkt an hervorgehobenen deutschen Wörtern
- Geprüft: alle 40 A2-Lektionen bei sehr großer Schrift vollständig durchgespielt, 606 Unit-Tests, 11 Browser-Tests

## 2.1.0 – 2026-11-29

**A1 ist vollständig.** 31 neue Lektionen (A1-Kapitel 5–12), alle mit Erklärungen auf Türkisch, Übungsblöcken, Wiederholung und Abschlusskontrolle.

- Kapitel 5 *Yemek ve alışveriş*: *möchte*, Akkusativ (*einen/den/keinen*), Preise, Mengen, Einkaufen im Supermarkt und in der Bäckerei
- Kapitel 6 *Zaman*: Uhrzeit (mit der Falle *halb neun* = 8:30), Wochentage, Monate und Jahreszeiten, Termine mit *um/am/im*
- Kapitel 7 *Günlük hayat*: Tagesablauf, *gern* und *mögen*, Freizeit, Verb an zweiter Stelle (*Heute arbeite ich.*)
- Kapitel 8 *Şehirde ve yolda*: Orte und *es gibt*, nach dem Weg fragen, Bus/Bahn mit *fahren*, *nehmen*, *mit dem …*, *in/auf/neben/unter/hinter/zwischen*
- Kapitel 9 *Vücut ve sağlık*: Körperteile, Schmerzen (*Ich habe Kopfschmerzen.*, *… tut weh*), beim Arzt, in der Apotheke (*dreimal am Tag*, *nach dem Essen*)
- Kapitel 10 *Giyim*: Kleidung, *tragen*, Größe und Farbe, *zu groß / zu klein*, *Das gefällt mir.*
- Kapitel 11 *Modal fiiller*: *können, müssen, wollen/möchten, dürfen*, *nicht müssen* ↔ *nicht dürfen*, Verb am Satzende
- Kapitel 12 *İş ve meslek*: Berufe (weibliche Form auf *-in*, kein Artikel), Arbeit, *Feierabend*, A1-Gesamtwiederholung
- Gesamt jetzt: 74 fertige Lektionen, 496 Wörter, rund 3 600 Übungen; 98 weitere Lektionen (A2–B2) gegliedert
- Alle neuen Inhalte automatisch geprüft (nur bereits eingeführte Wörter, gültige Aufgaben, 15–60 Übungen je Lektion)
- Darstellung: Erklärtabellen passen sich der Bildschirmbreite an (Karten statt abgeschnittener Spalten), Satzbau-Tabellen als Bausteine mit hervorgehobenem Verb; bei großer Schrift passt die untere Leiste jetzt immer auf den Bildschirm
- Lange Wörter (z. B. „Staatsangehörigkeit“) passen auf Wortkarten und in Aufgaben auch bei sehr großer Schrift
- Neuer Browser-Test: ganze Lektion bei sehr großer Schrift ohne Überbreite

## 2.0.0 – 2026-11-28

Kompletter Neuaufbau als **„Almanca Öğreniyorum“** – für eine Lernerin, die praktisch bei null beginnt.

- Neue Technik: React, TypeScript, Vite, Tailwind CSS, PWA (Manifest, Service Worker, offline nutzbar)
- Oberfläche vollständig auf Türkisch; große Schrift (3 Stufen), große Bedienelemente, iPhone-optimiert
- **Alle Sprachfunktionen entfernt** (kein Mikrofon, keine Audio-Aufgaben, keine Aussprachetests)
- Kursstruktur: Başlangıç (Vor-A1) → A1 → A2 → B1 → B1+ → B2, mit Kapiteln, Unterkapiteln und Lektionen
- Lektionen in 7 Abschnitten (Einführung, neue Wörter, Erklärung, Übungsblöcke, Wiederholung, Abschlusskontrolle, Lernstatus)
- 15+ Übungsformen, automatisch erzeugte Wortübungen mit Ablenkern nur aus bekannten Wörtern
- Wiederholungssystem mit zeitlich getrennter Bestätigung (Yeni, Öğreniliyor, Tekrar edilmeli, Öğrenildi, Pekiştirildi)
- Tekrar et (7 Modi), Test yap (8 Testarten, Auswertung, Vergleich), Öğrendiklerim, Wortliste
- Sicherung/Wiederherstellung als Datei oder Text, Zurücksetzen
- Inhalte: 25 Vor-A1-Lektionen, 18 A1-Lektionen (Kapitel 1–4), Gliederung aller weiteren Lektionen bis B2
- Qualitätssicherung: automatische Inhaltsprüfung (nur bekannte Wörter), Unit-Tests, Browser-Tests (iPhone-Viewport)
- Veröffentlichung über GitHub Actions → GitHub Pages

## 1.0.0 – 2026-11-27

Erste Version (Vanilla-JS, mit Sprachfunktionen) für ein anderes Lernprofil. Durch 2.0.0 ersetzt; der Code ist in der Git-Historie erhalten (Commit `230e35a`).
