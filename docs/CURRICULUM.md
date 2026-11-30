# Lehrplan · Müfredat

Dieser Lehrplan führt eine türkischsprachige Erwachsene ohne systematische Schulbildung **von unter A1 bis zur B2-Orientierung**.
Die Übersicht unten wird aus den Inhaltsdaten erzeugt (✅ = fertige Lektion). Alle sechs Stufen sind fertig.

**Stand:** 446 fertige Lektionen (alle Stufen von Başlangıç bis B2 komplett), 4 006 eingeführte Wörter, rund 22 000 Übungen (je Durchgang neu zusammengestellt) und 60 Themenseiten zum Nachlesen (*Konu anlatımı*). B2 bleibt ein langfristiges Ziel: Die Lektionen führen in Richtung B2, sie ersetzen keine B2-Prüfung.

## Wortschatz je Stufe

Der Wortschatz entspricht dem Umfang, den die Stufen üblicherweise verlangen (A1 rund 650–900 Wörter, A2 rund 1 300–1 600, B1 rund 2 400, B2 rund 4 000 – jeweils insgesamt). In jedem Kapitel wechseln sich Grammatik- und Wortschatzlektionen ab (siehe Forschungsgrundlage): thematische Wortschatzlektionen („Kelimeler: …“) mit bis zu 12 Wörtern, Tabellen (Artikel und Mehrzahl, Verbformen), Lückensätzen, Satzbau, Satzverständnis und Lautsprecher-Knopf für jedes Wort und jeden Beispielsatz.

| Stufe | Lektionen | neue Wörter | Wörter insgesamt |
|---|---|---|---|
| Başlangıç | 31 | 166 | 166 |
| A1 | 85 | 735 | 901 |
| A2 | 80 | 736 | 1 637 |
| B1 | 86 | 765 | 2 402 |
| B1+ | 36 | 299 | 2 701 |
| B2 | 128 | 1 305 | 4 006 |

## Didaktische Grundsätze

1. **Unterhalb von A1 beginnen.** Erst Wörter, Bedeutungen, Buchstaben und Laute, dann Wortarten, dann erste Sätze. Keine Vorkenntnisse werden vorausgesetzt.
2. **Kein Fachbegriff ohne türkisches Beispiel.** Begriffe wie *isim*, *fiil*, *sıfat*, *artikel*, *kişi zamiri* werden erst an Beispielen erklärt („Bir kişinin ne yaptığını anlatan kelimeye fiil denir.“), dann benutzt.
3. **Beispiel vor Regel.** Jede Grammatik folgt dem Muster: Was bedeutet das? → Wozu brauchen wir es? → Beispiele (Ich arbeite / Du arbeitest) → Beobachtung („ben → arbeite, sen → arbeitest“) → Regel → weitere Person → typischer Fehler → erst dann Übungen.
4. **Türkisch als Brücke.** Parallelen werden genutzt (Fiil-Endungen wie im Türkischen, *sen/siz* = *du/Sie*, ö/ü wie im Türkischen), Unterschiede werden benannt (er/sie statt „o“, Artikel, Verbposition, Zahlen „bir ve yirmi“).
5. **Kleine Portionen.** 4–8 neue Wörter pro Grammatiklektion, höchstens 12 in den Wortschatzlektionen (*Kelime hazinesi*) und bei geschlossenen Wortfeldern wie Zahlen oder Wochentagen; Übungsblöcke à 5 Aufgaben, kurze Erklärkarten.
6. **Lesen statt Hören.** Keine Hör- oder Sprechaufgaben. Lesehilfe *okunuş* in türkischen Buchstaben (abschaltbar), dazu freiwillig die Aussprache jedes neuen Wortes per Lautsprecher-Knopf (Stimme des Geräts), Buchstaben-Lektionen für das Entziffern deutscher Schreibung.
7. **Nur Bekanntes verwenden.** Jede Aufgabe enthält nur deutsche Wörter, die bis dahin eingeführt wurden. Das wird automatisch geprüft (`tests/content.test.ts`).
8. **Alltagsnah.** Begrüßung beim Arzt, Anrede mit *Frau/Herr*, Formulare (Vorname, Nachname, Geburtsdatum, Unterschrift), „Ich verstehe nicht“, „Bitte langsam!“.
9. **Ehrliche Fortschrittsanzeige.** „Öğrenildi“ erst nach richtigen Antworten an mindestens drei verschiedenen Tagen; Tests nur aus bearbeiteten Inhalten.
10. **Schreiben schrittweise.** Erst Wörter aus Buchstaben legen, dann einzelne Wörter tippen (mit ä/ö/ü/ß-Tasten), später Sätze.

## Forschungsgrundlage von Reihenfolge und Aufbau

Seit 2.9.0 folgen Reihenfolge und Aufbau belegten Ergebnissen der Zweitspracherwerbs-, Lese- und Gedächtnisforschung. Dafür wurden keine Inhalte neu geschrieben, sondern vorhandene umgeordnet. Vier automatische Tests (`tests/content.test.ts`, „Aufbau“) sichern die Regeln ab.

| Prinzip | Befund | Umsetzung |
|---|---|---|
| **Verteilt und abwechselnd lernen** (Spacing, Interleaving) | Verteiltes Üben führt zu deutlich besserem Behalten als geblocktes Üben; das zeigt eine Metaanalyse über mehrere hundert Experimente (Cepeda u. a. 2006). Auch im Fremdsprachenunterricht werden abwechselnd geübte Grammatikstrukturen langfristig besser behalten (Nakata & Suzuki 2019; für Verbformen Pan u. a. 2019). | Die Wortschatzlektionen stehen nicht mehr als Block am Kapitelende, sondern sind gleichmäßig zwischen die Grammatiklektionen verteilt. Jede Lektion wiederholt Aufgaben aus den vier vorherigen Lektionen, deshalb mischen sich Wörter und Grammatik jetzt auch in der Wiederholung. Höchstens 4 Wortlektionen am Stück (B2: höchstens 7, dort kommen auf 2–3 Grammatiklektionen bis zu 14 Wortlektionen). Braucht eine Wortlektion Wörter aus einer bestimmten Grammatiklektion, kommt sie frühestens danach. |
| **Erwerbsreihenfolge der Wortstellung** | Lernende des Deutschen erwerben die Wortstellung in fester Reihenfolge: Subjekt–Verb–Objekt → Adverb vorne → Satzklammer (*Ich muss heute arbeiten.*) → Inversion (*Heute arbeite ich.*) → Verb am Ende im Nebensatz (Clahsen, Meisel & Pienemann 1983; Pienemann 1998). Unterricht zu einer Stufe wirkt erst, wenn die Stufe davor erreicht ist (Pienemann 1984). | Die Lektion *Fiil ikinci sırada* (Inversion) kommt in A1 jetzt nach den Modalverben und *İkinci fiil sonda* (Satzklammer), vorher stand sie davor. Nebensätze mit Verb am Ende (*weil, dass*) bleiben in A2. Fragen wie *Wo wohnst du?* bleiben früh: Sie werden als feste Wendungen gelernt und erst später zerlegt, das ist gut belegt (Myles, Hooper & Mitchell 1998). |
| **Lesen: Laut-Buchstaben-Regeln früh und systematisch** | Systematischer Unterricht der Laut-Buchstaben-Beziehungen wirkt am besten früh (National Reading Panel 2000; Ehri u. a. 2001). Deutsch und Türkisch werden sehr regelmäßig geschrieben, die Regeln führen deshalb schnell zum Ziel (Seymour, Aro & Erskine 2003). Für Erwachsene mit wenig Leseerfahrung wird empfohlen, die Regeln an vertrauten Wörtern zu üben (z. B. Young-Scholten & Strom 2006). | *Okuma kuralları (1)* (Vokallänge, Wortendungen, harte Endlaute) steht jetzt direkt nach *İlk kelimeler*. Dann kennt die Lernende genug Wörter zum Üben. *Okuma kuralları (2)* (weitere Buchstabengruppen, Betonung, Fremdwörter) bleibt am Ende von Başlangıç. |
| **Keine Gegensätze und Fast-Synonyme in derselben Wortlektion** | Werden Wörter aus einem engen Bedeutungsfeld gleichzeitig neu gelernt, besonders Gegensätze und Fast-Synonyme, verwechseln Lernende sie häufiger und lernen langsamer (Tinkham 1993; Waring 1997; Nation 2000; Erten & Tekin 2008 mit türkischen Lernenden des Englischen). Thematisch zusammengehörige Wörter (*Arzt, Termin, Rezept*) lernt man dagegen gut zusammen (Tinkham 1997). | Dafür wurden 88 Wörter in eine andere Lektion verschoben, einige im Tausch. Betroffen waren z. B. *voll* und *leer*, *ziehen* und *drücken*, *wütend*, *sauer* und *böse*, *Norden* und *Süden*, *öffnen* und *aufmachen*. Zwei doppelt eingeführte Wörter fielen weg (*Einnahme*, *Ausgabe* in B2, schon in B1 als *Einnahmen*/*Ausgaben*). |
| **Wortfamilien bleiben zusammen** | Wörter einer Wortfamilie und durchsichtige Wortbildungen erleichtern sich gegenseitig das Lernen (Bauer & Nation 1993; Nation 2013). | Bewusst zusammen bleiben: *Lüge/lügen*, *Lehrer/Lehrerin*, *treu/untreu*, *einsteigen/aussteigen*, *Einwanderung/Auswanderung*. |

**Bewusst unverändert:**
- Geordnete Reihen wie Zahlen, Wochentage, Monate, Jahreszeiten und Farben bleiben zusammen. Sie werden als Reihe gebraucht, etwa beim Datum, beim Preis oder bei der Uhrzeit.
- Grammatiklektionen, deren Thema der Gegensatz selbst ist (z. B. *Vor- und Nachteile*, *links/rechts* beim Wegbeschreiben), bleiben unverändert.
- Abrufübungen bleiben wie bisher. Abschlusskontrolle, Wiederholungssystem und Tests nutzen den Testeffekt: Wer Gelerntes aktiv abruft, behält es länger (Roediger & Karpicke 2006).

**Quellen**
- Bauer, L. & Nation, P. (1993). Word families. *International Journal of Lexicography*, 6(4), 253–279.
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354–380.
- Clahsen, H., Meisel, J. M. & Pienemann, M. (1983). *Deutsch als Zweitsprache: Der Spracherwerb ausländischer Arbeiter*. Tübingen: Narr.
- Ehri, L. C., Nunes, S. R., Stahl, S. A. & Willows, D. M. (2001). Systematic phonics instruction helps students learn to read. *Review of Educational Research*, 71(3), 393–447.
- Erten, İ. H. & Tekin, M. (2008). Effects on vocabulary acquisition of presenting new words in semantic sets versus semantically unrelated sets. *System*, 36(3), 407–422.
- Myles, F., Hooper, J. & Mitchell, R. (1998). Rote or rule? Exploring the role of formulaic language in classroom foreign language learning. *Language Learning*, 48(3), 323–363.
- Nakata, T. & Suzuki, Y. (2019). Mixed grammar exercises facilitate long-term retention: Effects of blocking, interleaving, and increasing practice. *The Modern Language Journal*, 103(3), 629–647.
- Nation, P. (2000). Learning vocabulary in lexical sets: Dangers and guidelines. *TESOL Journal*, 9(2), 6–10.
- Nation, I. S. P. (2013). *Learning Vocabulary in Another Language* (2. Aufl.). Cambridge University Press.
- National Reading Panel (2000). *Teaching Children to Read*. Washington, DC: National Institute of Child Health and Human Development.
- Pan, S. C., Tajran, J., Lovelett, J., Osuna, J. & Rickard, T. C. (2019). Does interleaved practice enhance foreign language learning? *Journal of Educational Psychology*, 111(7), 1172–1188.
- Pienemann, M. (1984). Psychological constraints on the teachability of languages. *Studies in Second Language Acquisition*, 6(2), 186–214.
- Pienemann, M. (1998). *Language Processing and Second Language Development: Processability Theory*. Amsterdam: Benjamins.
- Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science*, 17(3), 249–255.
- Seymour, P. H. K., Aro, M. & Erskine, J. M. (2003). Foundation literacy acquisition in European orthographies. *British Journal of Psychology*, 94(2), 143–174.
- Tinkham, T. (1993). The effect of semantic clustering on the learning of second language vocabulary. *System*, 21(3), 371–380.
- Tinkham, T. (1997). The effects of semantic and thematic clustering on the learning of second language vocabulary. *Second Language Research*, 13(2), 138–163.
- Waring, R. (1997). The negative effects of learning words in semantic sets: A replication. *System*, 25(2), 261–274.
- Young-Scholten, M. & Strom, N. (2006). First-time L2 readers: Is there a critical period? In I. van de Craats, J. Kurvers & M. Young-Scholten (Hg.), *Low-Educated Second Language and Literacy Acquisition*. Utrecht: LOT.

## Theorie zum Nachlesen: Konu anlatımı

Seit 2.10.0 hat jedes Grammatikthema eine eigene, ausführliche Seite. Die Lektionen bleiben der Lernweg (erklären, üben, wiederholen); die Themenseiten sind das **Nachschlagewerk**: Man kann ein Thema jederzeit gezielt nachlesen, ohne eine Lektion zu öffnen. Jede Seite folgt demselben Aufbau:

1. **Kısaca** – die wichtigsten 3–5 Regeln in einem Satz.
2. **Wozu?** – Bedeutung und Gebrauch, mit Beispielen.
3. **Wie wird es gebildet?** – Schritt für Schritt, Satzbau-Bausteine und Tabellen.
4. **Türkisch und Deutsch** – was gleich ist, was anders ist (z. B. kein Unterschied *-di / -miş*, *-mıştı* ≈ Plusquamperfekt, Zahlen „bir ve yirmi“).
5. **Abgrenzung** – Gegenüberstellung leicht verwechselbarer Formen (*als / wenn / wann*, *nicht müssen / nicht dürfen*, *seit / vor* …) und Verweise auf die verwandten Themen.
6. **Sık yapılan hatalar** – typische Fehler türkischsprachiger Lernender mit Korrektur und Begründung.
7. **Bu konuyu şu derslerde çalışırsın** – die Lektionen zum Thema; die Lektionen verweisen zurück.

Alle deutschen Beispiele sind nach Satzgliedern eingefärbt und benutzen nur Wörter, die bis zur Stufe der Seite eingeführt sind (automatisch geprüft).

Die Themenliste lässt sich auf drei Arten ordnen: **Önerilen** (empfohlene Reihenfolge, nummeriert), **Zorluk** (nach Stufe) und **Gruplar** (nach Gruppe). Die empfohlene Reihenfolge folgt dem Kurs Stufe für Stufe und stellt Grundlagen vor das, was auf ihnen aufbaut – z. B. Leseregeln und Zahlen zuerst, Artikel vor Akkusativ, Satzklammer vor Inversion (Erwerbsreihenfolge, siehe oben), Perfekt vor dem Überblick über die Zeiten, Nebensatz-Wortstellung vor *weil* und *dass*, *zu* + Infinitiv vor *damit / um … zu*, Konjunktiv II vor den höflichen Bitten. Ein Test sichert, dass jedes Thema genau einmal vorkommt und die Stufen auf dem Weg nie wieder leichter werden.

**Cümle yapısı** (7): Almanca cümlenin temeli: fiil 2. yerde *(A1)* · Zaman başta: Heute arbeite ich *(A1)* · İki parçalı fiil: cümle köprüsü *(A1)* · Yan cümle: fiil en sonda *(A2)* · Ortadaki öğelerin sırası *(B1)* · Olumsuzluk: nicht ve kein *(A1)* · Bağlaçlar fiilin yerini nasıl değiştirir? *(A2)*

**Zamanlar** (7): Almancada zamanlar: genel bakış *(A2)* · Şimdiki ve geniş zaman: Präsens *(A1)* · Konuşmada geçmiş zaman: Perfekt *(A2)* · Partizip II nasıl yapılır? *(A2)* · Yazıda geçmiş zaman: Präteritum *(B1)* · Geçmişten önceki geçmiş: Plusquamperfekt *(B1)* · Gelecek zaman: Futur I *(B1)*

**Soru sormak** (4): Soru kelimeleriyle sorular *(A1)* · Evet / hayır soruları: fiil başta *(A1)* · Dolaylı sorular: Wissen Sie, wo …? *(B1)* · Kibar rica ve sorular: Könnten Sie …? *(B1)*

**Fiiller** (8): olmak ve sahip olmak: sein, haben, es gibt *(A1)* · Modal fiiller: können, müssen, dürfen … *(A1)* · Ayrılabilen fiiller: anrufen, aufstehen … *(A2)* · Dönüşlü fiiller: sich waschen, sich freuen *(A2)* · Emir ve rica: Komm! Kommen Sie! *(A1)* · Edatlı fiiller: warten auf, denken an *(B1)* · zu + mastar: Deutsch zu lernen, um … zu *(B1)* · lassen: bırakmak ve yaptırmak *(B1+)*

**İsimler ve zamirler** (4): Artikel: der, die, das *(A1)* · Çoğul: bir kitap, iki kitap *(A1)* · Şahıs zamirleri: ich, mich, mir *(A2)* · İyelik: mein, dein, sein, ihr *(A2)*

**Hâller (Kasus)** (4): Hâller: genel bakış *(A2)* · Akkusativ: kimi? neyi? *(A1)* · Dativ: kime? *(A2)* · Genitiv: kimin? *(B1+)*

**Edatlar** (3): Edatlar ve hâller *(A2)* · Yer ve yön edatları: in, nach, zu, bei, aus *(A2)* · Zaman edatları: um, am, im, seit, vor *(A2)*

**Sıfatlar** (2): Sıfat ekleri: der neue Tisch, ein neuer Tisch *(B1)* · Karşılaştırma: größer, am größten, so … wie *(B1)*

**Bağlaçlar ve yan cümleler** (9): Sebep ve sonuç: weil, denn, deshalb *(A2)* · dass ve ob: -dığını, -ip -mediğini *(A2)* · wenn, als, wann: üç farklı "-dığında" *(B1)* · Zaman bildiren yan cümleler: bevor, nachdem, während … *(B1)* · -e rağmen: obwohl, trotzdem, trotz *(B1)* · Amaç: damit ve um … zu *(B1)* · İlgi cümleleri: der Mann, der … *(B1)* · İki parçalı bağlaçlar: entweder … oder, weder … noch *(B1+)* · İleri bağlaçlar: falls, indem, sodass, ohne dass *(B2)*

**Kipler ve resmî dil** (7): Dilek, rica ve hayal: Konjunktiv II *(B1)* · Keşke yapsaydım: Konjunktiv II geçmiş *(B2)* · Aktarılan söz: Konjunktiv I *(B2)* · Edilgen çatı: Das Auto wird repariert *(B1)* · Tahmin: muss, dürfte, wird wohl, könnte *(B2)* · Resmî dil: isimler ve kalıplar *(B2)* · Küçük kelimeler: doch, mal, ja, denn *(B2)*

**Günlük hayat** (5): Okuma kuralları: Almanca nasıl okunur? *(Başlangıç)* · Sayılar: einundzwanzig, hundert, tausend *(Başlangıç)* · du mu, Sie mi? Hitap *(A1)* · Saat, gün ve tarih *(A1)* · Resmî e-posta ve mektup *(B1)*

| Prinzip | Befund | Umsetzung |
|---|---|---|
| **Explizite Erklärung** | Ausdrückliche Erklärung von Regeln wirkt im Fremdsprachenunterricht im Durchschnitt stärker als reines Beispiellernen, bei einfachen wie bei schwierigen Strukturen (Metaanalysen: Norris & Ortega 2000; Spada & Tomita 2010). | Jede Seite erklärt die Regel ausdrücklich, auf Türkisch, mit Fachbegriff und Beispielen. |
| **Muttersprache als Bezugspunkt** | Die Erstsprache beeinflusst das Lernen der Zweitsprache, im Guten wie im Schlechten (Odlin 1989; Jarvis & Pavlenko 2008). | Jede Seite vergleicht mit dem Türkischen und nennt die typischen Fehler, die aus dem Türkischen kommen (Verb am Ende, „var“ = *haben* oder *es gibt*, *-den korkmak* ≠ *von*). |
| **Vergleichen statt einzeln lernen** | Wer zwei ähnliche Fälle direkt vergleicht, erkennt die entscheidenden Unterschiede besser (Metaanalyse: Alfieri, Nokes-Malach & Schunn 2013). | Gegenüberstellungen (*cmp*) und „Karıştırılan konular“ auf jeder Seite. |
| **Hervorhebung** | Farbliche oder typografische Hervorhebung lenkt die Aufmerksamkeit auf eine Form; der Effekt allein ist klein, als Ergänzung zur Erklärung sinnvoll (Sharwood Smith 1993; Lee & Huang 2008; Signal-Prinzip bei Mayer 2009). | Gleiche Farbe = gleiche Aufgabe im Satz, auf allen Seiten gleich, mit Legende. Hervorgehobene Endungen (`arbeit{est}`). |
| **Bekannter Wortschatz** | Ein Text wird gut verstanden, wenn fast alle Wörter bekannt sind (Hu & Nation 2000). | Die Beispiele benutzen nur Wörter bis zur Stufe der Seite; jedes Beispiel hat die türkische Übersetzung. |

**Quellen (Theoriebereich)**
- Alfieri, L., Nokes-Malach, T. J. & Schunn, C. D. (2013). Learning through case comparisons: A meta-analytic review. *Educational Psychologist*, 48(2), 87–113.
- Hu, M. & Nation, I. S. P. (2000). Unknown vocabulary density and reading comprehension. *Reading in a Foreign Language*, 13(1), 403–430.
- Jarvis, S. & Pavlenko, A. (2008). *Crosslinguistic Influence in Language and Cognition*. New York: Routledge.
- Lee, S.-K. & Huang, H.-T. (2008). Visual input enhancement and grammar learning: A meta-analytic review. *Studies in Second Language Acquisition*, 30(3), 307–331.
- Mayer, R. E. (2009). *Multimedia Learning* (2. Aufl.). Cambridge University Press.
- Norris, J. M. & Ortega, L. (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. *Language Learning*, 50(3), 417–528.
- Odlin, T. (1989). *Language Transfer: Cross-Linguistic Influence in Language Learning*. Cambridge University Press.
- Sharwood Smith, M. (1993). Input enhancement in instructed SLA: Theoretical bases. *Studies in Second Language Acquisition*, 15(2), 165–179.
- Spada, N. & Tomita, Y. (2010). Interactions between type of instruction and type of language feature: A meta-analysis. *Language Learning*, 60(2), 263–308.

## Aufbau jeder Lektion

| Abschnitt | Inhalt |
|---|---|
| 1. Giriş | Lernziel und kurze Einführung auf Türkisch |
| 2. Yeni kelimeler | Wortkarten: Deutsch mit farbigem Artikel, Okunuş, Türkisch, Bild/Farbe, Beispiel, Hinweis; danach Übersicht |
| (kurze Wortübung) | Bei ≥ 3 neuen Wörtern direkt ein kleiner Block zum Wiedererkennen |
| 3. Açıklama | Erklärkarten mit Beispielen, Gegenüberstellung TR↔DE, Tabellen, Tipp und typischem Fehler |
| 4. Alıştırmalar | 15–60 Aufgaben in Blöcken à 5, vom Erkennen zum Bilden; falsche Antworten werden einmal wiederholt |
| 5. Tekrar | Neue Beispiele, früher gelernte Wörter, Aufgaben aus den vorherigen Lektionen |
| 6. Son kontrol | 8 Aufgaben, ab 75 % gilt die Lektion als abgeschlossen; sonst neuer Versuch mit anderen Fragen |
| 7. Özet | Was gelernt wurde, schwierige Wörter/Themen, Status jedes Wortes, nächste Lektion |

## Übersicht

### Seviye 0 · Başlangıç – Almancaya Başlangıç

Sıfırdan başlıyoruz: harfler, ilk kelimeler, okuma kuralları, kelime türleri ve ilk cümleler. Hiçbir ön bilgi gerekmez.

Stand: 31 von 31 Lektionen fertig.

**Bölüm 1: Almancayla tanışma** – Kelime nedir, Almanca harfler nasıl okunur? İlk adımlar.

- Konu 1.1 Kelimeler ve anlamları: Kelime nedir? ✅ (6 kelime, ~45 alıştırma) · Tanıdık kelimeler ✅ (8 kelime, ~51 alıştırma)
- Konu 1.2 Almanca harfler: Alfabe ve tanıdık harfler ✅ (6 kelime, ~44 alıştırma) · Farklı okunan harfler ✅ (6 kelime, ~46 alıştırma) · Ä, Ö, Ü ve ß ✅ (7 kelime, ~49 alıştırma) · Harf grupları ✅ (8 kelime, ~52 alıştırma)

**Bölüm 2: İlk kelimeler** – Selamlaşma, kişiler, aile, evdeki eşyalar, yiyecekler, renkler ve sayılar.

- Konu 2.1 Selamlaşma ve nezaket: Günaydın, iyi akşamlar ✅ (5 kelime, ~47 alıştırma) · Nasılsın? ✅ (7 kelime, ~49 alıştırma) · Özür dilerim, anlamadım ✅ (7 kelime, ~46 alıştırma)
- Konu 2.2 Kişiler ve aile: İnsanlar ✅ (7 kelime, ~49 alıştırma) · Aile ✅ (7 kelime, ~44 alıştırma)
- Konu 2.3 Evde ve mutfakta: Evdeki eşyalar ✅ (8 kelime, ~50 alıştırma) · Yiyecek ve içecek ✅ (7 kelime, ~50 alıştırma)
- Konu 2.4 Renkler: Renkler ✅ (8 kelime, ~54 alıştırma)
- Konu 2.5 Sayılar: Sayılar: 0’dan 5’e ✅ (6 kelime, ~44 alıştırma) · Sayılar: 6’dan 10’a ✅ (5 kelime, ~46 alıştırma) · Sayılar: 11’den 20’ye ✅ (10 kelime, ~51 alıştırma) · Sayılar: 20’den 100’e ✅ (8 kelime, ~48 alıştırma)

**Bölüm 3: Okuma kuralları (1)** – Uzun ve kısa sesliler, kelime sonları ve sonda sertleşen harfler – her örnek 🔊 ile dinlenebilir.

- Konu 3.1 Doğru okumak: Uzun ve kısa sesliler ✅ (0 kelime, ~25 alıştırma) · Kelime sonları: -er, -e, -en, -el, -ig ✅ (0 kelime, ~24 alıştırma) · Sonda sertleşen harfler: b, d, g ✅ (0 kelime, ~25 alıştırma)

**Bölüm 4: Kelime türleri** – Dilin yapı taşları: isimler, fiiller ve sıfatlar. Türkçe örneklerle, kolayca.

- Konu 4.1 İsimler ve artikeller: İsim nedir? – der, die, das ✅ (6 kelime, ~50 alıştırma)
- Konu 4.2 Fiiller: Fiil nedir? ✅ (7 kelime, ~48 alıştırma)
- Konu 4.3 Sıfatlar: Nasıl? – Sıfatlar ✅ (7 kelime, ~49 alıştırma)

**Bölüm 5: İlk cümleler** – İlk Almanca cümlelerini kuruyor ve anlıyorsun: Bu ne? Ben kimim? O nasıl?

- Konu 5.1 Bu ne?: Bu ne? – Das ist … ✅ (6 kelime, ~45 alıştırma)
- Konu 5.2 Ben, sen, o: Ben … – Ich bin … ✅ (5 kelime, ~45 alıştırma) · Sen ve o – du bist, er ist, sie ist ✅ (5 kelime, ~43 alıştırma)
- Konu 5.3 Kısa metinleri anlamak: Kısa metinleri anlamak ✅ (4 kelime, ~39 alıştırma)

**Bölüm 6: Okuma kuralları (2)** – Yeni harf grupları, vurgu ve yabancı kelimeler – her örnek 🔊 ile dinlenebilir.

- Konu 6.1 Daha fazla kural: Yeni harf grupları: ch, chs, ng, nk, sp, eu, äu ✅ (0 kelime, ~25 alıştırma) · Vurgu ve uzun kelimeler ✅ (0 kelime, ~25 alıştırma) · Yabancı kelimeler: x, qu, ph, th, c, y, v, -tion ✅ (0 kelime, ~25 alıştırma)


### Seviye 1 · A1 – A1 Temelleri

Günlük hayatın temel cümleleri: tanışma, aile, ev, alışveriş, saat, günlük işler. Dilbilgisi adım adım.

Stand: 85 von 85 Lektionen fertig.

**Bölüm 1: Tanışma** – Adını, nereli olduğunu, hangi dilleri konuştuğunu ve kişisel bilgilerini söylemek. Basit formları anlamak.

- Konu 1.1 Kendini tanıtmak: Benim adım … – Ich heiße … ✅ (5 kelime, ~43 alıştırma) · Nerelisin? Nerede oturuyorsun? ✅ (7 kelime, ~50 alıştırma) · Hangi dilleri konuşuyorsun? ✅ (7 kelime, ~46 alıştırma)
- Konu 1.2 Kişisel bilgiler: Yaş, telefon ve adres ✅ (8 kelime, ~51 alıştırma) · Kelimeler: Kişisel bilgiler ✅ (8 kelime, ~43 alıştırma) · Kelimeler: Tanışırken ✅ (11 kelime, ~51 alıştırma) · Form doldurmak ✅ (9 kelime, ~52 alıştırma)

**Bölüm 2: Kişiler ve fiiller** – Bütün kişi zamirleri, sein ve haben, fiillerin kişiye göre değişmesi (şimdiki zaman).

- Konu 2.1 Kişi zamirleri ve sein: Bütün kişiler ve “sein” (olmak) ✅ (6 kelime, ~46 alıştırma)
- Konu 2.2 Fiiller kişiye göre değişir: Ich arbeite – du arbeitest ✅ (5 kelime, ~50 alıştırma) · er, sie, es: Er arbeitet. ✅ (5 kelime, ~47 alıştırma) · wir, ihr, sie: Wir arbeiten. ✅ (4 kelime, ~43 alıştırma) · haben – “benim … var” ✅ (5 kelime, ~46 alıştırma)

**Bölüm 3: Sorular ve olumsuzluk** – Soru sormak ve “hayır / değil / yok” demek.

- Konu 3.1 Sorular: Soru kelimeleri: wer, was, wo, wann … ✅ (4 kelime, ~43 alıştırma) · Evet / hayır soruları ✅ (4 kelime, ~41 alıştırma)
- Konu 3.2 Olumsuzluk: nicht ve kein: “değil” ve “yok” ✅ (4 kelime, ~45 alıştırma) · Kelimeler: Soru kelimeleri ve küçük kelimeler ✅ (11 kelime, ~46 alıştırma) · Kelimeler: Küçük ama önemli kelimeler ✅ (11 kelime, ~47 alıştırma)

**Bölüm 4: Aile ve ev** – Ailemi ve evimi anlatıyorum: benim/senin/onun, medeni hal, odalar, çoğul, yer bildirmek.

- Konu 4.1 Ailem: benim, senin, onun: mein, dein, sein, ihr ✅ (6 kelime, ~47 alıştırma) · Kelimeler: Aile ve akrabalar ✅ (12 kelime, ~53 alıştırma) · Ailemi anlatıyorum ✅ (7 kelime, ~49 alıştırma)
- Konu 4.2 Evim: Evimdeki odalar ✅ (8 kelime, ~59 alıştırma) · Tekil ve çoğul ✅ (0 kelime, ~32 alıştırma) · Kelimeler: Evdeki eşyalar ✅ (11 kelime, ~51 alıştırma) · Nerede? – hier, da, links, rechts ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Evin bölümleri ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Evim nasıl? ✅ (8 kelime, ~39 alıştırma)

**Bölüm 5: Yemek ve alışveriş** – Kibarca istemek, “einen/den”, fiyat sormak, miktarlar, markette ve fırında alışveriş.

- Konu 5.1 İstemek: Ich möchte … – kibarca istemek ✅ (8 kelime, ~55 alıştırma) · einen, den – istediğimiz şey ✅ (8 kelime, ~59 alıştırma) · Kelimeler: Kahvaltı ✅ (12 kelime, ~54 alıştırma)
- Konu 5.2 Alışveriş: Was kostet …? – Fiyatlar ✅ (9 kelime, ~55 alıştırma) · Kilo, Liter, Packung – miktarlar ✅ (7 kelime, ~51 alıştırma) · Kelimeler: Meyve ve sebze ✅ (12 kelime, ~58 alıştırma) · Kelimeler: Yemekler ✅ (12 kelime, ~55 alıştırma) · Kelimeler: İçecekler ve tatlar ✅ (12 kelime, ~54 alıştırma) · Kelimeler: Restoranda ve mutfakta ✅ (12 kelime, ~53 alıştırma) · Markette ve fırında ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Dükkânlar ✅ (11 kelime, ~51 alıştırma)

**Bölüm 6: Zaman** – Saat, haftanın günleri, aylar ve mevsimler, randevular (um, am, im).

- Konu 6.1 Saat ve tarih: Saat kaç? ✅ (7 kelime, ~49 alıştırma) · Haftanın günleri ✅ (10 kelime, ~54 alıştırma) · Aylar ve mevsimler ✅ (12 kelime, ~59 alıştırma) · Kelimeler: Hava durumu ✅ (12 kelime, ~55 alıştırma) · Kelimeler: Mevsimler ve takvim ✅ (12 kelime, ~53 alıştırma) · Randevu: um, am, im ✅ (8 kelime, ~52 alıştırma) · Kelimeler: Ne zaman? Ne sıklıkla? ✅ (12 kelime, ~49 alıştırma)

**Bölüm 7: Günlük hayat** – Günüm, sevdiğim şeyler, boş zaman.

- Konu 7.1 Günüm: Bir günüm ✅ (11 kelime, ~64 alıştırma) · Kelimeler: Boş zaman ✅ (12 kelime, ~57 alıştırma) · gern: sevdiğim şeyler ✅ (8 kelime, ~61 alıştırma) · Kelimeler: İnsanlarla birlikte ✅ (12 kelime, ~49 alıştırma) · Boş zaman ✅ (11 kelime, ~62 alıştırma) · Kelimeler: Günlük işler ve hobiler ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Doğa ve hayvanlar ✅ (12 kelime, ~56 alıştırma)

**Bölüm 8: Şehirde ve yolda** – Şehirdeki yerler, yol sormak, ulaşım ve yer bildiren kelimeler.

- Konu 8.1 Şehirde: Şehirdeki yerler ✅ (10 kelime, ~59 alıştırma) · Yol sormak ✅ (8 kelime, ~50 alıştırma)
- Konu 8.2 Yolda ve evde: Otobüs, tren, bilet ✅ (8 kelime, ~54 alıştırma) · Kelimeler: Yolda ✅ (11 kelime, ~53 alıştırma) · Kelimeler: Binmek, inmek, aktarma yapmak ✅ (9 kelime, ~42 alıştırma) · in, auf, neben, unter ✅ (7 kelime, ~48 alıştırma) · Kelimeler: Şehirde ✅ (12 kelime, ~55 alıştırma) · Kelimeler: Koymak, vermek, açmak ✅ (9 kelime, ~42 alıştırma) · Kelimeler: Telefon ve posta ✅ (11 kelime, ~52 alıştırma) · Kelimeler: Nerede? ✅ (12 kelime, ~49 alıştırma)

**Bölüm 9: Vücut ve sağlık** – Vücudumuz, ağrı ve hastalıklar, doktorda, eczanede.

- Konu 9.1 Vücut ve ağrı: Vücudumuz ✅ (10 kelime, ~56 alıştırma) · Ağrı ve hastalık ✅ (8 kelime, ~50 alıştırma)
- Konu 9.2 Doktorda ve eczanede: Doktorda ✅ (8 kelime, ~50 alıştırma) · Eczanede ✅ (7 kelime, ~49 alıştırma) · Kelimeler: Vücut ve sağlık ✅ (12 kelime, ~53 alıştırma)

**Bölüm 10: Giyim** – Kıyafetler, renkler, beden ve kıyafet almak.

- Konu 10.1 Kıyafetler: Kıyafetler ✅ (10 kelime, ~57 alıştırma) · Kıyafet almak ✅ (7 kelime, ~51 alıştırma) · Kelimeler: Kıyafetler ✅ (12 kelime, ~55 alıştırma) · Kelimeler: Renkler ve deneme kabini ✅ (10 kelime, ~50 alıştırma)

**Bölüm 11: Modal fiiller ve fiilin yeri** – yapabilmek, zorunda olmak, istemek, izinli olmak – ikinci fiil sonda ve fiil hep ikinci sırada.

- Konu 11.1 Modal fiiller ve fiilin yeri: können – yapabilmek ✅ (6 kelime, ~48 alıştırma) · Kelimeler: Kursta ✅ (12 kelime, ~55 alıştırma) · müssen – zorunda olmak ✅ (5 kelime, ~45 alıştırma) · wollen ve möchten ✅ (5 kelime, ~47 alıştırma) · Kelimeler: Nasıl? (1) ✅ (9 kelime, ~42 alıştırma) · dürfen – izinli olmak ✅ (6 kelime, ~48 alıştırma) · Kelimeler: Nasıl? (2) ✅ (12 kelime, ~49 alıştırma) · İkinci fiil sonda ✅ (3 kelime, ~40 alıştırma) · Fiil ikinci sırada ✅ (0 kelime, ~33 alıştırma) · Kelimeler: Nasıl? (3) ✅ (12 kelime, ~49 alıştırma)

**Bölüm 12: İş ve meslek** – Meslekler, işim ve A1 genel tekrar.

- Konu 12.1 İş: Meslekler ✅ (10 kelime, ~56 alıştırma) · Kelimeler: Meslekler ve iş yerleri ✅ (12 kelime, ~53 alıştırma) · İşim ✅ (7 kelime, ~49 alıştırma) · Kelimeler: Kadınlar için meslek adları ✅ (11 kelime, ~51 alıştırma)
- Konu 12.2 A1 genel tekrar: A1 genel tekrar ✅ (0 kelime, ~39 alıştırma)


### Seviye 2 · A2 – A2 – Günlük hayatta rahatlamak

Geçmişi anlatmak, doktor, resmî daireler, banka, iş ve ev. Akkusativ, Dativ, edatlar ve yan cümleler.

Stand: 80 von 80 Lektionen fertig.

**Bölüm 1: Geçmişi anlatmak** – Dün ne yaptın? Perfekt ile geçmişi anlatmak, war ve hatte.

- Konu 1.1 Perfekt: Perfekt: haben + fiil ✅ (7 kelime, ~50 alıştırma) · Partizip: gemacht, gegessen ✅ (10 kelime, ~55 alıştırma) · Perfekt: sein + fiil ✅ (8 kelime, ~52 alıştırma) · Kelimeler: Akrabalar ve evlilik ✅ (12 kelime, ~53 alıştırma) · war ve hatte ✅ (5 kelime, ~45 alıştırma) · Kelimeler: Geçmişte olanlar ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Hayatın evreleri ✅ (9 kelime, ~46 alıştırma)

**Bölüm 2: Ayrılabilen ve dönüşlü fiiller** – aufstehen, einkaufen, sich waschen, sich freuen – ve bir günü anlatmak.

- Konu 2.1 Fiil türleri: Ayrılabilen fiiller ✅ (8 kelime, ~55 alıştırma) · Kelimeler: Dönüşlü fiiller ✅ (11 kelime, ~47 alıştırma) · Kelimeler: Ayrılabilen fiiller (1) ✅ (8 kelime, ~39 alıştırma) · Dönüşlü fiiller ✅ (8 kelime, ~51 alıştırma) · Kelimeler: Ayrılabilen fiiller (2) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Kişisel eşyalar ✅ (11 kelime, ~51 alıştırma) · Günümü anlatıyorum ✅ (4 kelime, ~46 alıştırma) · Kelimeler: Hareket fiilleri ✅ (11 kelime, ~47 alıştırma) · Kelimeler: Ses ve uyku ✅ (12 kelime, ~49 alıştırma)

**Bölüm 3: Akkusativ ve Dativ** – Almancanın hâlleri: neyi? kime? – zamirler ve iyelik kelimeleri.

- Konu 3.1 Hâller: Akkusativ: den, einen ✅ (7 kelime, ~54 alıştırma) · Dativ: dem, der, einem ✅ (6 kelime, ~48 alıştırma) · Kelimeler: Kime? Fiiller ✅ (8 kelime, ~39 alıştırma) · Kelimeler: Yiyecekler (2) ✅ (12 kelime, ~55 alıştırma) · mich, mir, dich, dir ✅ (7 kelime, ~50 alıştırma) · Kelimeler: Yemek yapmak ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Alışveriş (2) ✅ (12 kelime, ~53 alıştırma) · meinen, meinem … ✅ (7 kelime, ~55 alıştırma) · Kelimeler: Yiyecekler (3) ✅ (12 kelime, ~54 alıştırma)

**Bölüm 4: Edatlar** – mit, bei, für, in, auf … Nerede? Nereye? Ne zaman?

- Konu 4.1 Edatlar: mit, bei, nach, von, zu ✅ (5 kelime, ~45 alıştırma) · für, ohne, durch, gegen ✅ (3 kelime, ~41 alıştırma) · Kelimeler: Tren ve uçak ✅ (10 kelime, ~48 alıştırma) · in, an, auf: Wo? Wohin? ✅ (4 kelime, ~47 alıştırma) · am, um, im, seit, vor ✅ (6 kelime, ~47 alıştırma) · Kelimeler: Trafikte ✅ (12 kelime, ~53 alıştırma)

**Bölüm 5: Cümleleri bağlamak** – ve, ama, çünkü, -dığını, eğer … Daha uzun cümleler.

- Konu 5.1 Bağlaçlar: und, aber, oder, denn ✅ (3 kelime, ~41 alıştırma) · weil: çünkü ✅ (6 kelime, ~45 alıştırma) · Kelimeler: Cümleyi zenginleştiren kelimeler ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Hava durumu (2) ✅ (11 kelime, ~52 alıştırma) · dass: -dığını ✅ (7 kelime, ~50 alıştırma) · Kelimeler: Toprak ve gökyüzü ✅ (12 kelime, ~55 alıştırma) · wenn: -ırsa / -dığında ✅ (5 kelime, ~46 alıştırma) · Kelimeler: Yönler ve şehirler ✅ (12 kelime, ~53 alıştırma)

**Bölüm 6: Doktor ve sağlık** – Randevu, şikâyetler, ilaç bilgileri, işe hastalık bildirmek.

- Konu 6.1 Sağlık: Doktordan randevu almak ✅ (8 kelime, ~50 alıştırma) · Kelimeler: Doktorda (2) ✅ (12 kelime, ~53 alıştırma) · Şikâyetlerini anlatmak ✅ (9 kelime, ~53 alıştırma) · İlaç ve prospektüs ✅ (8 kelime, ~51 alıştırma) · Kelimeler: Sağlıklı yaşam ✅ (11 kelime, ~51 alıştırma) · İşe hastalık bildirmek ✅ (7 kelime, ~48 alıştırma) · Kelimeler: Vücudumuz (2) ✅ (12 kelime, ~53 alıştırma)

**Bölüm 7: Resmî işler ve banka** – Bürgeramt, banka, resmî mektuplar ve sözleşmeler.

- Konu 7.1 Resmî işler: Belediyede (Anmeldung) ✅ (8 kelime, ~50 alıştırma) · Bankada ✅ (8 kelime, ~50 alıştırma) · Kelimeler: Resmî dairede ✅ (12 kelime, ~52 alıştırma) · Resmî mektubu anlamak ✅ (7 kelime, ~46 alıştırma) · Basit sözleşmeler ✅ (8 kelime, ~50 alıştırma) · Kelimeler: Bankada ✅ (9 kelime, ~46 alıştırma)

**Bölüm 8: İş hayatı** – İş aramak, iş arkadaşları, vardiya ve çalışma planı.

- Konu 8.1 İş: İş aramak ✅ (9 kelime, ~53 alıştırma) · Kelimeler: İş yerinde ✅ (12 kelime, ~53 alıştırma) · İş arkadaşlarıyla ✅ (7 kelime, ~48 alıştırma) · Vardiya ve çalışma saatleri ✅ (8 kelime, ~50 alıştırma) · Kelimeler: Okul ve eğitim ✅ (11 kelime, ~51 alıştırma)

**Bölüm 9: Ev ve kira** – Ev ilanları, kira ve yan giderler, evdeki sorunlar.

- Konu 9.1 Ev: Ev ilanlarını anlamak ✅ (10 kelime, ~55 alıştırma) · Kelimeler: Apartmanda ✅ (12 kelime, ~53 alıştırma) · Kira ve aidat ✅ (9 kelime, ~53 alıştırma) · Kelimeler: Ev işleri ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Temizlik ve çamaşır ✅ (11 kelime, ~52 alıştırma) · Evde sorun var ✅ (7 kelime, ~49 alıştırma) · Kelimeler: Küçük eşyalar ve aletler ✅ (12 kelime, ~56 alıştırma)

**Bölüm 10: İletişim** – Telefon konuşmalarını anlamak (yazılı), kısa mesajlar ve e-posta.

- Konu 10.1 İletişim: Telefonda ✅ (8 kelime, ~50 alıştırma) · Mesajlar ve WhatsApp ✅ (8 kelime, ~49 alıştırma) · Kelimeler: Haberleşmek ✅ (12 kelime, ~53 alıştırma) · Kısa e-posta ✅ (8 kelime, ~52 alıştırma) · Kelimeler: Bilgisayar ve internet ✅ (11 kelime, ~52 alıştırma) · Kelimeler: Televizyon ✅ (12 kelime, ~54 alıştırma)

**Bölüm 11: Boş zaman ve duygular** – Hobiler, duygular, seyahat ve sorunları anlatmak.

- Konu 11.1 Hayat: Hobiler ✅ (7 kelime, ~49 alıştırma) · Kelimeler: Spor ve şenlik ✅ (12 kelime, ~53 alıştırma) · Duygular ✅ (9 kelime, ~53 alıştırma) · Kelimeler: Hobiler (2) ✅ (12 kelime, ~54 alıştırma) · Kelimeler: Tatil ve kültür ✅ (12 kelime, ~56 alıştırma) · Seyahat ✅ (9 kelime, ~52 alıştırma) · Kelimeler: Çiftlik ve doğa ✅ (12 kelime, ~55 alıştırma) · Sorunları anlatmak ✅ (8 kelime, ~51 alıştırma) · Kelimeler: Duygular (1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Duygular (2) ✅ (6 kelime, ~33 alıştırma)


### Seviye 3 · B1 – B1 – Bağımsız iletişim

Deneyimleri anlatmak, kibar rica etmek, fikir söylemek, resmî yazıları ve haberleri anlamak. Yan cümleler, ilgi cümleleri, edilgen yapı.

Stand: 86 von 86 Lektionen fertig.

**Bölüm 1: Geçmiş ve gelecek** – Yazı dilindeki geçmiş zaman (Präteritum), konnte / musste ve gelecek zaman (werden).

- Konu 1.1 Präteritum: Präteritum: machte, wohnte ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Zaman ve değişim ✅ (12 kelime, ~53 alıştırma) · Düzensiz fiiller: ging, kam, gab ✅ (8 kelime, ~53 alıştırma) · konnte, musste, wollte ✅ (7 kelime, ~52 alıştırma) · Kelimeler: Planlar ve hayaller ✅ (12 kelime, ~53 alıştırma) · Perfekt mi, Präteritum mu? ✅ (4 kelime, ~44 alıştırma)
- Konu 1.2 Gelecek: Gelecek zaman: werden ✅ (7 kelime, ~52 alıştırma) · Kelimeler: Evcil ve vahşi hayvanlar ✅ (12 kelime, ~54 alıştırma)

**Bölüm 2: Yan cümleler** – weil, da, obwohl, als, wenn, nachdem, damit, ob … – cümleleri bağlamak.

- Konu 2.1 Sebep, zıtlık ve zaman: weil, da, deswegen: sebep ve sonuç ✅ (6 kelime, ~48 alıştırma) · obwohl ve trotzdem: -e rağmen ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Sebep, sonuç, amaç ✅ (12 kelime, ~53 alıştırma) · als ve wenn: -dığında ✅ (6 kelime, ~48 alıştırma) · bevor, nachdem, während, bis ✅ (6 kelime, ~49 alıştırma)
- Konu 2.2 Amaç ve dolaylı sorular: um … zu ve damit: … için ✅ (6 kelime, ~49 alıştırma) · zu + fiil: -meyi, -mek ✅ (3 kelime, ~43 alıştırma) · Kelimeler: Vurgu kelimeleri ✅ (8 kelime, ~39 alıştırma) · Dolaylı sorular: Wissen Sie, …? ✅ (6 kelime, ~47 alıştırma)

**Bölüm 3: Kibar rica ve dilekler** – würde, hätte, wäre, könnte, sollte: kibar konuşmak, dilek ve tavsiye.

- Konu 3.1 Konjunktiv II: würde gern: dilekler ✅ (6 kelime, ~50 alıştırma) · Kelimeler: Rica, öneri ve izin ✅ (12 kelime, ~53 alıştırma) · hätte, wäre: … olsa ✅ (6 kelime, ~49 alıştırma) · Könnten Sie …? Du solltest … ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Duygular (B1) ✅ (12 kelime, ~53 alıştırma)

**Bölüm 4: İlgi cümleleri** – der Mann, der … – kişileri ve şeyleri açıklayan cümleler.

- Konu 4.1 Relativsätze: İlgi cümleleri: der, die, das ✅ (4 kelime, ~44 alıştırma) · Kelimeler: Karakter (1) ✅ (12 kelime, ~52 alıştırma) · Kelimeler: Karakter (2) ✅ (12 kelime, ~49 alıştırma) · mit dem, in der: edatlı ilgi cümleleri ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Dış görünüş ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Dış görünüş (2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Ev ve konut ✅ (12 kelime, ~53 alıştırma)

**Bölüm 5: Sıfatlar ve karşılaştırma** – der neue Tisch, ein neuer Tisch, größer, am größten, als ve so … wie.

- Konu 5.1 Sıfat çekimi: Sıfat çekimi: der neue Tisch ✅ (2 kelime, ~40 alıştırma) · Kelimeler: Malzemeler ✅ (11 kelime, ~52 alıştırma) · Sıfat çekimi: ein neuer Tisch ✅ (3 kelime, ~43 alıştırma) · Kelimeler: Şekil ve ölçü ✅ (12 kelime, ~53 alıştırma)
- Konu 5.2 Karşılaştırma: größer, am größten ✅ (5 kelime, ~48 alıştırma) · Kelimeler: Şekiller ve ölçüler ✅ (12 kelime, ~56 alıştırma) · so … wie, … als ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Kumaş ve desen ✅ (12 kelime, ~53 alıştırma)

**Bölüm 6: Edilgen yapı (Passiv)** – wird gemacht, wurde gemacht, muss gemacht werden – resmî yazılarda çok kullanılan yapı.

- Konu 6.1 Passiv: Passiv: wird gemacht ✅ (6 kelime, ~50 alıştırma) · Kelimeler: Üretim ve teknik ✅ (10 kelime, ~48 alıştırma) · Kelimeler: Çevre ve geri dönüşüm ✅ (12 kelime, ~53 alıştırma) · Passiv: wurde gemacht ✅ (6 kelime, ~48 alıştırma) · Kelimeler: Çöp ve geri dönüşüm ✅ (12 kelime, ~53 alıştırma) · muss gemacht werden ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Cihazlar ve internet ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Coğrafya ✅ (10 kelime, ~49 alıştırma)

**Bölüm 7: Fiil ve edat** – warten auf, denken an, sich freuen über … – edatla kullanılan fiiller ve worauf? / darauf.

- Konu 7.1 Edatlı fiiller: Edatlı fiiller ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Edatlı fiiller ✅ (12 kelime, ~49 alıştırma) · worauf? – darauf ✅ (7 kelime, ~53 alıştırma) · Kelimeler: Önemli fiiller (B1) ✅ (11 kelime, ~47 alıştırma) · Kelimeler: Önemli fiiller (B1-2) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Gönüllülük ve dernekler ✅ (10 kelime, ~48 alıştırma) · Kelimeler: Spor müsabakaları ✅ (10 kelime, ~49 alıştırma)

**Bölüm 8: Görüş bildirmek** – Fikir söylemek, avantaj ve dezavantaj, karar ve sebepler.

- Konu 8.1 Görüş: Fikrini söylemek ✅ (7 kelime, ~53 alıştırma) · Kelimeler: Tartışmak ✅ (12 kelime, ~53 alıştırma) · Avantaj ve dezavantaj ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Değerlendirmek ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Durum ve sonuç ✅ (8 kelime, ~43 alıştırma) · Karar ve sebep ✅ (6 kelime, ~49 alıştırma) · Kelimeler: Kalıp ifadeler ✅ (10 kelime, ~44 alıştırma)

**Bölüm 9: Yazılı iletişim** – Resmî e-posta, şikâyet, resmî yazıları anlamak ve haberler.

- Konu 9.1 Yazmak: Resmî e-posta yazmak ✅ (7 kelime, ~53 alıştırma) · Şikâyet yazmak ✅ (7 kelime, ~53 alıştırma) · Kelimeler: Mektup ve e-posta ✅ (12 kelime, ~53 alıştırma)
- Konu 9.2 Okumak: Resmî yazıları anlamak ✅ (7 kelime, ~54 alıştırma) · Haberleri okumak ✅ (7 kelime, ~52 alıştırma) · Kelimeler: Form doldurmak ✅ (10 kelime, ~44 alıştırma)

**Bölüm 10: Sağlık ve sigorta** – Doktor yazıları, tahlil sonuçları ve sigortalar.

- Konu 10.1 Sağlık ve sigorta: Doktor yazılarını anlamak ✅ (7 kelime, ~54 alıştırma) · Kelimeler: Hastanede ✅ (12 kelime, ~53 alıştırma) · Sigorta ✅ (7 kelime, ~52 alıştırma) · Kelimeler: Sağlık ve sigorta ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Vücudun içi ✅ (12 kelime, ~55 alıştırma) · Kelimeler: Hastalık belirtileri ✅ (12 kelime, ~53 alıştırma)

**Bölüm 11: İş ve resmî daireler** – İş sözleşmesi, maaş bordrosu, Jobcenter ve yabancılar dairesi.

- Konu 11.1 İş: İş sözleşmesi ✅ (7 kelime, ~54 alıştırma) · Kelimeler: İş hayatı (B1) ✅ (11 kelime, ~50 alıştırma) · Maaş bordrosu ✅ (7 kelime, ~52 alıştırma) · Kelimeler: Para ve harcamalar ✅ (11 kelime, ~51 alıştırma)
- Konu 11.2 Resmî daireler: Jobcenter ve yabancılar dairesi ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Resmî işler (B1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Büro malzemeleri ✅ (12 kelime, ~55 alıştırma)

**Bölüm 12: Toplum ve medya** – Gazete ve internet, dolandırıcılığa dikkat, toplumsal konular.

- Konu 12.1 Toplum ve medya: Gazete ve internet ✅ (7 kelime, ~53 alıştırma) · Kelimeler: Toplum ve devlet ✅ (10 kelime, ~48 alıştırma) · Kelimeler: Devlet ve siyaset ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Medya ✅ (12 kelime, ~53 alıştırma) · Toplumsal konular ✅ (7 kelime, ~53 alıştırma) · Kelimeler: Bayramlar ve inanç ✅ (12 kelime, ~54 alıştırma) · Kelimeler: Din ve ibadet ✅ (12 kelime, ~54 alıştırma) · Kelimeler: Göç ve sınır ✅ (11 kelime, ~51 alıştırma)


### Seviye 4 · B1+ – B1’i pekiştirmek

Eksik dilbilgisi parçaları, tekrar, uzun metinler, zor günlük durumlar, hata analizi ve karma görevler.

Stand: 36 von 36 Lektionen fertig.

**Bölüm 1: B1 dilbilgisini tamamlamak** – Genitiv (des / der), lassen (yaptırmak) ve iki parçalı bağlaçlar.

- Konu 1.1 Eksik parçalar: Genitiv: des Mannes, der Frau ✅ (5 kelime, ~49 alıştırma) · Kelimeler: Önemli fiiller (2) ✅ (12 kelime, ~49 alıştırma) · lassen: yaptırmak ✅ (7 kelime, ~53 alıştırma) · entweder … oder, weder … noch ✅ (5 kelime, ~46 alıştırma) · Kelimeler: Önemli fiiller (3) ✅ (11 kelime, ~47 alıştırma)

**Bölüm 2: Dilbilgisi tekrarı** – Hâller, zamanlar ve uzun cümleler bir arada.

- Konu 2.1 Tekrar: Hâller bir arada ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Önemli sıfatlar (1) ✅ (12 kelime, ~49 alıştırma) · Zamanlar bir arada ✅ (4 kelime, ~46 alıştırma) · Kelimeler: Önemli sıfatlar (2) ✅ (12 kelime, ~49 alıştırma) · Karmaşık cümleler ✅ (5 kelime, ~46 alıştırma) · Kelimeler: Önemli sıfatlar (3) ✅ (8 kelime, ~39 alıştırma)

**Bölüm 3: Uzun metinler** – Uzun metinleri adım adım okumak, ana fikri ve detayları bulmak.

- Konu 3.1 Okuma: Okuma stratejisi ✅ (7 kelime, ~51 alıştırma) · Kelimeler: Miktar ve oran ✅ (11 kelime, ~51 alıştırma) · Ana fikri bulmak ✅ (4 kelime, ~43 alıştırma) · Detayları bulmak ✅ (5 kelime, ~45 alıştırma) · Kelimeler: Etki ve sorumluluk ✅ (7 kelime, ~41 alıştırma)

**Bölüm 4: Zor günlük durumlar** – İnternetten alışveriş ve iade, okul yazıları, anlaşmazlıkları çözmek.

- Konu 4.1 Durumlar: Online alışveriş ve iade ✅ (6 kelime, ~50 alıştırma) · Okul ve veli toplantısı ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Okulda veli olarak ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Şikâyet ve iade ✅ (9 kelime, ~46 alıştırma) · Anlaşmazlıkları çözmek ✅ (7 kelime, ~53 alıştırma) · Kelimeler: Anlaşmazlık ve barışmak ✅ (10 kelime, ~48 alıştırma)

**Bölüm 5: Hata analizi** – Türkçe konuşanların sık yaptığı hatalar: artikel, kelime sırası, edatlar.

- Konu 5.1 Hatalar: Sık hatalar: artikel ✅ (4 kelime, ~45 alıştırma) · Kelimeler: Seyahat ve konaklama ✅ (11 kelime, ~51 alıştırma) · Sık hatalar: kelime sırası ✅ (6 kelime, ~48 alıştırma) · Kelimeler: İlişkiler ✅ (12 kelime, ~53 alıştırma) · Sık hatalar: edatlar ✅ (4 kelime, ~46 alıştırma) · Kelimeler: Aile (B1+) ✅ (12 kelime, ~53 alıştırma)

**Bölüm 6: Çok parçalı görevler** – Taşınma ve doktor–sigorta senaryoları: birçok beceriyi aynı anda kullanmak.

- Konu 6.1 Karma görevler: Karma görev: taşınma ✅ (3 kelime, ~44 alıştırma) · Kelimeler: Trafik kuralları ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Araba (B1+) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Mutfakta (B1) ✅ (12 kelime, ~53 alıştırma) · Karma görev: doktor ve sigorta ✅ (5 kelime, ~49 alıştırma) · Kelimeler: Yemek yapmak (B1+) ✅ (12 kelime, ~52 alıştırma) · Kelimeler: Tatlar ✅ (11 kelime, ~47 alıştırma) · Kelimeler: Duygular (B1+) ✅ (12 kelime, ~53 alıştırma)


### Seviye 5 · B2 – B2’ye doğru

Uzun vadeli hedef: karmaşık cümleler, resmî dil, toplumsal konular, haberler, argümanlar, özetler ve dilin incelikleri.

Stand: 128 von 128 Lektionen fertig.

**Bölüm 1: Karmaşık cümleler** – Şart, yol, sonuç, karşılaştırma ve karşıtlık bildiren bağlaçlar.

- Konu 1.1 Bağlaçlar: falls, sofern, indem ✅ (6 kelime, ~53 alıştırma) · Kelimeler: Bağlayıcı kelimeler (1) ✅ (12 kelime, ~47 alıştırma) · Kelimeler: Bağlayıcı kelimeler (2) ✅ (9 kelime, ~41 alıştırma) · sodass, ohne … zu, statt … zu ✅ (6 kelime, ~50 alıştırma) · Kelimeler: Zaman zarfları (B2-1) ✅ (11 kelime, ~47 alıştırma) · je … desto, während ✅ (6 kelime, ~50 alıştırma) · Kelimeler: Zaman zarfları (B2-2) ✅ (10 kelime, ~44 alıştırma) · Kelimeler: B2 fiilleri (4) ✅ (12 kelime, ~49 alıştırma)

**Bölüm 2: Resmî dil** – Resmî yazılardaki isim ağırlıklı üslup, kalıp ifadeler ve tipik yapılar.

- Konu 2.1 İsimlerle anlatım: İsim ağırlıklı üslup ✅ (5 kelime, ~50 alıştırma) · Kelimeler: Resmî dil (1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Resmî dil (2) ✅ (10 kelime, ~48 alıştırma) · Kalıp ifadeler: einen Antrag stellen ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Resmî işlemler (B2-3) ✅ (12 kelime, ~53 alıştırma) · aufgrund, außerhalb, statt ✅ (5 kelime, ~50 alıştırma) · Kelimeler: Resmî edatlar ✅ (12 kelime, ~49 alıştırma) · Kelimeler: İsim-fiil kalıpları (1) ✅ (11 kelime, ~47 alıştırma) · Kelimeler: İsim-fiil kalıpları (2) ✅ (9 kelime, ~42 alıştırma)
- Konu 2.2 Resmî yazılarda fiiller: ist zu tun, lässt sich, -bar ✅ (5 kelime, ~50 alıştırma) · Kelimeler: B2 fiilleri (5) ✅ (11 kelime, ~47 alıştırma) · Kelimeler: Banka ve birikim ✅ (12 kelime, ~53 alıştırma) · Sıfat gibi fiiller: die geschlossene Tür ✅ (5 kelime, ~49 alıştırma) · Kelimeler: Maaş, vergi ve borç ✅ (9 kelime, ~46 alıştırma) · Kelimeler: Konut piyasası ✅ (12 kelime, ~53 alıştırma)

**Bölüm 3: Konjunktiv ve tahmin** – Geçmişe dair pişmanlık, haberlerde aktarılan sözler ve tahminler.

- Konu 3.1 Konjunktiv: Keşke yapsaydım: hätte gemacht ✅ (5 kelime, ~50 alıştırma) · Kelimeler: Olasılık ve risk ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Tahmin ve şüphe ✅ (11 kelime, ~47 alıştırma) · Aktarılan söz: Konjunktiv I ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Soyut kavramlar (2) ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Soyut kavramlar (3) ✅ (11 kelime, ~51 alıştırma) · Kelimeler: B2 fiilleri (6) ✅ (12 kelime, ~49 alıştırma) · Tahmin etmek: wird wohl, dürfte ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Duygular (B2-1) ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Duygular (B2-2) ✅ (10 kelime, ~48 alıştırma)

**Bölüm 4: Çalışma hayatı ve ekonomi** – Çalışma koşulları, iş başvurusu ve ekonomi haberleri.

- Konu 4.1 İş ve ekonomi: Çalışma dünyası ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Çalışma hayatı (B2-1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Çalışma hayatı (B2-2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Çalışma hayatı (B2-3) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: İş başvurusu (B2-1) ✅ (12 kelime, ~53 alıştırma) · İş başvurusu yazmak ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Eğitim ve meslek (B2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Güçlü ve zayıf yönler ✅ (7 kelime, ~40 alıştırma) · Kelimeler: Artış ve azalış ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Proje çalışması (1) ✅ (12 kelime, ~53 alıştırma) · Ekonomi dili ✅ (7 kelime, ~55 alıştırma) · Kelimeler: Proje çalışması (2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Ekonomi (1) ✅ (11 kelime, ~50 alıştırma) · Kelimeler: Ekonomi (2) ✅ (10 kelime, ~48 alıştırma) · Kelimeler: Ekonomi (B2-3) ✅ (12 kelime, ~53 alıştırma)

**Bölüm 5: İnsanlar ve toplum** – İlişkiler, sağlıklı yaşam, çeşitlilik ve eşitlik.

- Konu 5.1 İnsanlar: İlişkiler ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Sağlık sistemi ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Hastalıklar ve bakım ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Hastanede ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Ruh sağlığı ✅ (10 kelime, ~48 alıştırma) · Sağlıklı yaşam ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Birlikte yaşamak (B2-1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Birlikte yaşamak (B2-2) ✅ (9 kelime, ~46 alıştırma) · Kelimeler: Aşk ve evlilik ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Konuşurken (B2) ✅ (12 kelime, ~53 alıştırma) · Çeşitlilik ve eşitlik ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Kişilik (B2-1) ✅ (11 kelime, ~46 alıştırma) · Kelimeler: Kişilik (B2-2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Çocuk bakımı ve okul ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Okul hayatı (B2) ✅ (9 kelime, ~46 alıştırma)

**Bölüm 6: Teknoloji ve çevre** – Dijital hayat, verilerin korunması, çevre ve enerji tasarrufu.

- Konu 6.1 Teknoloji ve çevre: Dijital hayat ve veri koruma ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Bilim ve ilerleme ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Araştırma ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Dijital dünya (1) ✅ (12 kelime, ~54 alıştırma) · Kelimeler: Dijital dünya (2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Telefon ve uygulama ayarları ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Kirlilik ve enerji ✅ (12 kelime, ~53 alıştırma) · Çevre ve iklim ✅ (5 kelime, ~50 alıştırma) · Kelimeler: Kaynaklar ve doğa koruma ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Afetler ve tüketim ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Hava durumu (B2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Doğa ve ekosistem ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Evde arıza ve enerji ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Tamir ve tadilat ✅ (12 kelime, ~56 alıştırma) · Kelimeler: Ulaşım (B2) ✅ (12 kelime, ~53 alıştırma)

**Bölüm 7: Medya ve siyaset dili** – Haber dilini ve siyasi kelimeleri tarafsız olarak anlamak.

- Konu 7.1 Medya ve siyaset: Haber dili ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Diplomasi ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Hukuk ve suç ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Hukuk (B2-2) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Suç ve polis ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Olaylar ve protesto ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Söyleneni aktarmak ✅ (12 kelime, ~52 alıştırma) · Kelimeler: Basın ve yayın (1) ✅ (12 kelime, ~53 alıştırma) · Siyasetin dili ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Siyaset (B2-1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Siyaset (B2-2) ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Basın ve yayın (2) ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Televizyon ve yayın ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Toplumsal değişim ✅ (12 kelime, ~48 alıştırma) · Kelimeler: Yoksulluk ve eşitlik ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Nüfus ve göç ✅ (12 kelime, ~53 alıştırma)

**Bölüm 8: Tartışma ve özet** – Yazılı olarak görüş savunmak, tartışmak ve özetlemek.

- Konu 8.1 Yazılı tartışma: Argüman kurmak ✅ (6 kelime, ~52 alıştırma) · Kelimeler: Argüman ve kanıt ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Sonuç ve etkiler ✅ (10 kelime, ~48 alıştırma) · Kelimeler: Değerlendirme (B2) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Özetlemek ✅ (9 kelime, ~46 alıştırma) · Kelimeler: Önemli fiiller (B2-1) ✅ (12 kelime, ~49 alıştırma) · Yazılı tartışma ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Önemli fiiller (B2-2) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Önemli fiiller (B2-3) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: B2 fiilleri (7) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Soyut kavramlar (1) ✅ (12 kelime, ~53 alıştırma) · Özet yazmak ✅ (6 kelime, ~51 alıştırma) · Kelimeler: Kavramlar ve fiiller ✅ (12 kelime, ~52 alıştırma) · Kelimeler: Sıfatlar (B2-1) ✅ (11 kelime, ~47 alıştırma) · Kelimeler: Sıfatlar (B2-2) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Sıfatlar (B2-3) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Önemli kelimeler (B2) ✅ (12 kelime, ~49 alıştırma)

**Bölüm 9: Dilin incelikleri ve bağımsız okuma** – Deyimler, cümleye duygu katan küçük kelimeler ve uzun metinleri kendi başına okumak.

- Konu 9.1 İncelikler: Deyimler ✅ (7 kelime, ~55 alıştırma) · Kelimeler: Edebiyat ve sanat ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Sahne ve müzik ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Eğitim ve üniversite ✅ (10 kelime, ~48 alıştırma) · Kelimeler: Üniversite (1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Üniversite (2) ✅ (10 kelime, ~48 alıştırma) · Küçük kelimeler: doch, mal, ja ✅ (6 kelime, ~50 alıştırma) · Kelimeler: Tüketici hakları (1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: Tüketici hakları (2) ✅ (10 kelime, ~48 alıştırma) · Kelimeler: Sıfatlar (B2-4) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Sıfatlar (B2-5) ✅ (10 kelime, ~44 alıştırma) · Kendi başına okumak ✅ (6 kelime, ~53 alıştırma) · Kelimeler: İnternetten alışveriş (1) ✅ (12 kelime, ~53 alıştırma) · Kelimeler: İnternetten alışveriş (2) ✅ (9 kelime, ~46 alıştırma) · Kelimeler: Seyahat (B2) ✅ (11 kelime, ~51 alıştırma) · Kelimeler: Deyimler (2) ✅ (12 kelime, ~49 alıştırma) · Kelimeler: Deyimler (3) ✅ (12 kelime, ~49 alıştırma)
