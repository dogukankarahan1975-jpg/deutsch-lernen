# Lernmethodik

Dieses Dokument erklärt für jede zentrale Lernmethode der App:
**was sie bedeutet**, **warum sie eingesetzt wird**, **welche Forschung sie stützt**, **wie sie in der App umgesetzt ist** und **wo die Grenzen der Evidenz liegen**.

Grundsatz: Keine Methode ist eingebaut, nur weil sie modern oder spielerisch wirkt. Es gibt deshalb bewusst **keine** Punkte-Ranglisten, Streaks mit Druck, Lootboxen oder Zeitlimits.

---

## 0. Ausgangslage der Lernerin – was daraus folgt

| Merkmal | Folge für die App |
|---|---|
| Türkisch als Erstsprache, ca. 4 Jahre Grundschule | Keine Grammatik-Fachwörter voraussetzen (weder deutsch noch türkisch). Türkisch nur als Hilfe, nie als Pflicht. Große Schrift, wenig Text pro Bildschirm, Vorlesefunktion überall. |
| Seit 2000 in Deutschland, ungesteuerter Erwerb im Beruf | Sie ist **keine Anfängerin**. Deshalb zuerst Einstufung, dann gezieltes Schließen von Lücken. |
| Mündlich stärker als schriftlich | Sprechen, Hören, Lesen und Schreiben werden **getrennt** eingestuft und gemessen. |
| „Eigene Art zu sprechen“ | Erwartbar sind verfestigte Muster (Fossilisierung), z. B. Verb am Satzende oder fehlende Inversion („Morgen ich gehe“). Die Fehlererkennung ist genau auf diese Muster ausgerichtet. |

**Forschung dazu:**
- *Interlanguage und Fossilisierung:* Lernende bilden ein eigenes, stabiles Zwischensystem; manche Strukturen verfestigen sich ohne gezieltes Feedback (Selinker 1972; Han 2004).
- *Ungesteuerter Erwerb des Deutschen durch Arbeitsmigranten:* Die ZISA-Studien (italienische und spanische Arbeiter) zeigten eine feste Erwerbsreihenfolge der deutschen Wortstellung; die Inversion nach einem vorangestellten Satzglied („Morgen **gehe ich**“) und die Verbklammer werden spät erworben und bleiben oft aus (Meisel, Clahsen & Pienemann 1981; Clahsen, Meisel & Pienemann 1983). Speziell zum Deutsch türkischer Arbeitnehmer: Keim (1978). Die Verarbeitbarkeitstheorie erklärt diese Reihenfolge (Pienemann 1998).
- *Literalität:* Erwachsene mit wenig Schulbildung verarbeiten Sprache anders, besonders bei Aufgaben, die Schriftbewusstsein voraussetzen (Tarone, Bigelow & Hansen 2009).

**Grenzen:** Die ZISA-Daten stammen von Romanischsprechenden; für Türkischsprechende ist die Übertragung plausibel (Türkisch ist ebenfalls nicht V2, sondern verbfinal), aber nicht 1:1 belegt. Die App behandelt die Reihenfolge daher als Orientierung, nicht als Gesetz – die Einstufung entscheidet.

---

## 1. Verständlicher Input (Comprehensible Input)

**Bedeutung:** Man lernt eine Sprache vor allem durch Sprache, die man *fast* versteht – etwas über dem eigenen Niveau.

**Warum:** Neue Wörter und Strukturen sollen in verständlichem Zusammenhang erscheinen, nicht in isolierten Listen.

**Forschung:** Krashen (1982) formulierte die Input-Hypothese. Breit akzeptiert ist, dass Input notwendig ist; umstritten ist, ob er allein ausreicht (vgl. die Übersicht in R. Ellis 2008).

**Umsetzung in der App:**
- Jede Einheit zeigt neue Strukturen in **echten Alltagssätzen** (Arzt, Bank, Kasse), mit Vorlesefunktion.
- **Jedes Wort ist antippbar** (Türkisch, einfache Erklärung, Beispiel, Begleiter, Mehrzahl, Verbformen) – so wird schwieriger Input verständlich.
- **Türkische Übersetzung** jedes Satzes ist versteckt und nur auf Wunsch sichtbar.
- Lesetexte sind in 5 Stufen eingeteilt; Texte passend zum eingestuften Leseniveau werden markiert.

**Grenzen:** „Verständlich“ wird hier über Stufen und Hilfen angenähert, nicht individuell gemessen. Die Wirksamkeit von Input *allein* ist nicht belegt – deshalb kommen Produktion und Feedback dazu (Abschnitte 7–8).

## 2. Verteilte Wiederholung (Spaced Repetition)

**Bedeutung:** Gelerntes wird in wachsenden Abständen wiederholt, kurz bevor es vergessen wird.

**Warum:** Verteiltes Üben führt zu deutlich besserem Langzeitbehalten als massiertes Üben – bei gleicher Lernzeit.

**Forschung:** Metaanalyse über 254 Studien: Cepeda et al. (2006). Übersicht über Lerntechniken mit hohem Nutzen: Dunlosky et al. (2013). Praxisbezug: Kang (2016). Algorithmus-Grundlage: Woźniak & Gorzelańczyk (1994) (SuperMemo/SM-2). Für Wortschatz: Nation (2013).

**Umsetzung in der App** (`js/srs.js`, transparent und nachvollziehbar):
- Jedes Wort, jedes Satzmuster und jeder **wiederkehrende** Fehler bekommt einen Eintrag.
- Bewertung: selbstständig richtig = 5, nach Tipp = 3, nur mit Lösung = 2, falsch = 1.
- Abstände: 1 Tag → 3 Tage → Abstand × Leichtigkeitsfaktor (1,3–2,8; max. 180 Tage). Falsch → heute noch einmal, Abstand beginnt neu.
- Status in Worten: **Neu, Gelernt, Unsicher, Wiederholen, Gefestigt**.
- Bei jeder Wiederholung steht der **Grund**: z. B. „Wir wiederholen das, weil du es am 24.11. nur mit Hilfe konntest.“ Danach: „Nächstes Mal: in 3 Tagen.“
- „Trotzdem üben“ verändert den Plan nicht (sonst würde frühes Üben die Abstände verfälschen).

**Grenzen:** SM-2 ist ein bewährter, aber einfacher Algorithmus; neuere Modelle (z. B. lernende Gedächtnismodelle) können genauer planen. Die konkreten Startabstände (1 und 3 Tage) sind eine begründete Wahl für eine ältere Lernerin, nicht empirisch für diese Person optimiert. Der Effekt ist für Faktenwissen/Wortschatz am besten belegt, für Grammatik und freies Sprechen schwächer.

## 3. Abrufübung (Retrieval Practice) und 4. Aktives Erinnern (Active Recall)

**Bedeutung:** Etwas aus dem Gedächtnis *abrufen* stärkt es mehr als erneutes Lesen. Aktives Erinnern heißt: die Antwort selbst hervorbringen, bevor man sie sieht.

**Warum:** Testen ist selbst ein Lernereignis („Testing Effect“).

**Forschung:** Roediger & Karpicke (2006); Karpicke & Roediger (2008); Dunlosky et al. (2013).

**Umsetzung:**
- Jede Einheit beginnt mit **„Vorwissen“**: ein kurzer Abruf aus der vorherigen Einheit.
- Übungen verlangen zuerst eine eigene Antwort; der **Tipp** kommt erst danach oder auf Wunsch.
- Wiederholungen wechseln von **Erkennen** (Bedeutung wählen) zu **Produzieren** (deutsches Wort tippen), sobald ein Wort zweimal gekonnt wurde.
- **Abschlusskontrolle** und **Wissenstest** ohne Hilfen.

**Grenzen:** Der Effekt ist am stärksten, wenn der Abruf gelingt oder Feedback folgt – darum gibt die App immer Rückmeldung. Zu schwere Abrufaufgaben können entmutigen; deshalb Tipps und Hilfe-Stufen.

## 5. Aufgabenorientiertes Lernen (Task-Based Language Teaching)

**Bedeutung:** Gelernt wird anhand echter Aufgaben mit einem Ziel außerhalb der Sprache (einen Termin bekommen, eine Karte sperren lassen, einen Kunden bedienen).

**Warum:** Die Lernziele der Mutter sind Handlungsziele (allein zum Arzt, zur Bank, an der Kasse arbeiten).

**Forschung:** R. Ellis (2003); Long (2015). Interaktion und Bedeutungsaushandlung fördern Erwerb (Long 1996, Interaktionshypothese).

**Umsetzung:**
- **„Mein Alltag“**: 11 Rollenspiele (Arzt am Telefon, Sprechzimmer, Bäckerei, Bank – Karte verloren, Nachbarin, Kasse als Kassiererin, Kassenprobleme, Krankmeldung beim Chef).
- Jede Lerneinheit endet mit **„Selbst anwenden“** – einer echten Mini-Aufgabe.
- Missverständnisse werden wie im echten Gespräch geklärt (Nachfrage, einfachere Formulierung) – Bedeutungsaushandlung.

**Grenzen:** Die Gespräche sind vorbereitet (siehe TECHNICAL_ARCHITECTURE.md: keine KI-Sprachmodelle). Sie bilden echte Interaktion nur begrenzt ab. Echte Gespräche mit Menschen bleiben unersetzlich.

## 6. Explizite Grammatik in Alltagssprache

**Bedeutung:** Regeln werden ausdrücklich erklärt – aber über Beispiele und Situationen, ohne Fachwörter.

**Warum:** Bei Erwachsenen und bei verfestigten Fehlern hilft explizite Aufmerksamkeit auf die Form.

**Forschung:** Metaanalysen zeigen, dass explizite Instruktion im Mittel wirksamer ist als rein implizite (Norris & Ortega 2000; Spada & Tomita 2010). Fertigkeitserwerb durch Übung bis zur Automatisierung: DeKeyser (2007).

**Umsetzung:**
- Erst die Situation, dann die Regel: „Das Buch **liegt** auf **dem** Tisch.“ / „Ich **lege** das Buch auf **den** Tisch.“ → Wo? / Wohin?
- **Vergleich Deutsch–Türkisch** dort, wo er wirklich hilft: *-a/-e* ↔ *wohin* (zum Arzt), *-da/-de* ↔ *wo* (beim Arzt); türkisches Verb am Ende ↔ deutsches Verb an Platz 2; aber: *weil … bin* ist wie im Türkischen verbfinal.
- **Satzanalyse** (🧩): Jeder Satz zeigt seine Teile mit Fragen („Wer? Wann? Wohin?“) statt Fachwörtern.
- Das **Fachwort** steht nur optional hinter einem Knopf („musst du nicht lernen“).
- **Zweite Erklärung**: Jede Einheit hat eine andere Erklärung, die beim Wiederholen automatisch zuerst kommt.

**Grenzen:** Die Metaanalysen messen oft kurzfristige und kontrollierte Leistungen; der Transfer in spontanes Sprechen ist schwächer belegt.

## 7. Aktive Produktion (Output)

**Bedeutung:** Selbst sprechen und schreiben – nicht nur verstehen.

**Warum:** Beim Produzieren bemerkt man Lücken und testet Hypothesen.

**Forschung:** Output-Hypothese (Swain 1985).

**Umsetzung:** Nachsprechen, freie Antworten (Stimme oder Tastatur), Rollenspiele, Schreibaufgaben vom Wort bis zur E-Mail.

**Grenzen:** Ob Output Erwerb *verursacht* oder vor allem Flüssigkeit trainiert, ist in der Forschung nicht abschließend geklärt.

## 8. Rückmeldung und Fehlerkorrektur

**Bedeutung:** Fehler werden erkannt, erklärt und gezielt geübt – aber nicht jeder Fehler sofort.

**Forschung:** Korrektives Feedback ist im Mittel wirksam (Lyster & Ranta 1997; Li 2010; Lyster & Saito 2010). Zu viel Korrektur kann jedoch überfordern und die Kommunikation stören.

**Umsetzung (drei Klassen, wie gefordert):**
- 🟢 **GRÜN** – kleine Fehler ohne Verständnisproblem: werden gesammelt und am Ende gezeigt.
- 🟠 **ORANGE** – Fehler des aktuellen Lernziels oder wiederkehrende Fehler: kurze Erklärung, im Gespräch höchstens jede zweite Antwort, beim Schreiben höchstens zwei auf einmal.
- 🔴 **ROT** – Missverständnis: sofortige Klärung („Entschuldigung, das habe ich nicht verstanden …“), **ohne** Grammatikbewertung.
- Die **Fehlerdatenbank** unterscheidet: zum ersten Mal · schon erklärt · kommt öfter vor · wieder passiert · machst du jetzt richtig. Ein Fehler gilt erst als „kommt öfter vor“, wenn er **an mindestens zwei Tagen** auftritt – ein einzelner Ausrutscher ist kein Defizit.
- Wird ein Fehler wiederholt richtig vermieden (z. B. 3× korrekte Inversion), wechselt er auf „machst du jetzt richtig“.
- **Spracherkennung:** Bewertet wird nur, was die Lernerin als „Ja, das habe ich gesagt“ bestätigt. Unsichere Erkennung wird angezeigt. Hinweis: Spracherkennung „verbessert“ manchmal selbst Fehler.

**Grenzen:** Die Fehlererkennung ist **regelbasiert** und erkennt nur die beschriebenen Muster (siehe TECHNICAL_ARCHITECTURE.md). Sie ist geprüft auf 0 Fehlalarme in 751 korrekten Sätzen der Inhalte – findet aber nicht alle Fehler. „Keine Fehler gefunden“ heißt nicht „fehlerfrei“; die App sagt das auch so.

## 9. Steigende Schwierigkeit (Progressive Difficulty)

**Bedeutung:** Vom Leichten zum Schweren, in kleinen Schritten.

**Forschung:** Kognitive Belastung muss zum Vorwissen passen (Sweller 1988; Mayer 2009). Erwerbsreihenfolgen der Wortstellung (Pienemann 1998).

**Umsetzung:**
- Reihenfolge der Einheiten entlang der Erwerbsreihenfolge (Verbformen → Verb an Platz 2 → Fragen/Verneinung → Perfekt/Modalverben (Verbklammer) → Präpositionen → trennbare Verben → Nebensätze mit Verb am Ende).
- Hilfe-Stufen in jeder Übung: allein → Tipp → Lösung.
- Wenig Text pro Bildschirm, ein Erklärschritt nach dem anderen, Bilder/Symbole, Vorlesen.

**Grenzen:** Die Stufung der Inhalte ist eine fachliche Einschätzung, nicht empirisch kalibriert.

## 10. Transfer auf neue Situationen

**Bedeutung:** Gelerntes in einer **neuen** Situation ohne Muster anwenden (Arzttermin → Zahnarzttermin).

**Forschung:** Transfer ist schwer und hängt von Ähnlichkeit und Kontext ab (Barnett & Ceci 2002).

**Umsetzung:**
- Jede Einheit hat in der Abschlusskontrolle eine **Transferaufgabe** (🔁 „neue Situation“).
- Einige Tage nach dem Beherrschen schlägt die App einen **Transfertest** vor (z. B. Gespräch „Zahnarzt“ ohne Hilfesätze am Anfang).
- Der Fortschritt zählt getrennt: **mit Hilfe · nach Tipp · selbstständig · später wieder selbstständig** (an einem späteren Tag erneut ohne Hilfe richtig). Eine Einheit gilt nicht als beherrscht, nur weil die Lösung nach einer Erklärung nachgesprochen wurde.

**Grenzen:** Ob die Lernerin im echten Leben erfolgreich ist, kann die App nicht messen. Die Transferaufgaben sind eine Annäherung.

---

## Zusätzliche Grundsätze

- **Literalität:** Vorlesen überall, Wörter antippbar, Diktat vom Einzelwort an, Laut-Buchstaben-Vergleich mit Türkisch (sch = ş, z = ts, ei = ay) – Tarone, Bigelow & Hansen (2009).
- **Kognitive Belastung:** große Knöpfe, ruhiges Design, keine Animationen, ein Schritt pro Bildschirm – Sweller (1988), Mayer (2009).
- **Türkisch als Brücke, nicht als Ersatz:** Türkische Hilfe ist jederzeit da, aber Antworten werden immer auf Deutsch verlangt; nach jeder türkischen Erklärung folgt „Jetzt antworte bitte auf Deutsch“.

## GER-Bezug

Die Inhalte orientieren sich an den Kann-Beschreibungen des GER, Niveaus A1–B1 (Council of Europe 2020), z. B. „kann einfache Routinegespräche führen“ (Arzttermin, Einkauf), „kann kurze, einfache persönliche Mitteilungen schreiben“ (Krankmeldung). Die Einstufung nennt ein GER-Niveau **nur als Orientierung**, nur bei genügend Aufgaben und nie für vorläufige Bereiche – sie ist keine zertifizierte Prüfung.

---

## Literatur

- Barnett, S. M., & Ceci, S. J. (2002). When and where do we apply what we learn? A taxonomy for far transfer. *Psychological Bulletin, 128*(4), 612–637.
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380.
- Clahsen, H., Meisel, J. M., & Pienemann, M. (1983). *Deutsch als Zweitsprache. Der Spracherwerb ausländischer Arbeiter.* Tübingen: Narr.
- Council of Europe (2020). *Common European Framework of Reference for Languages: Learning, teaching, assessment – Companion volume.* Strasbourg: Council of Europe Publishing.
- DeKeyser, R. (2007). Skill acquisition theory. In B. VanPatten & J. Williams (Eds.), *Theories in Second Language Acquisition* (pp. 97–113). Mahwah, NJ: Erlbaum.
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students’ learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1), 4–58.
- Ellis, N. C. (2002). Frequency effects in language processing. *Studies in Second Language Acquisition, 24*(2), 143–188. *(Begründung für die Auswahl häufiger Wörter und fester Wendungen.)*
- Ellis, R. (2003). *Task-based Language Learning and Teaching.* Oxford: Oxford University Press.
- Ellis, R. (2008). *The Study of Second Language Acquisition* (2nd ed.). Oxford: Oxford University Press.
- Han, Z. (2004). *Fossilization in Adult Second Language Acquisition.* Clevedon: Multilingual Matters.
- Kang, S. H. K. (2016). Spaced repetition promotes efficient and effective learning. *Policy Insights from the Behavioral and Brain Sciences, 3*(1), 12–19.
- Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval for learning. *Science, 319*(5865), 966–968.
- Keim, I. (1978). *Gastarbeiterdeutsch: Untersuchungen zum sprachlichen Verhalten türkischer Gastarbeiter.* Tübingen: Narr.
- Krashen, S. (1982). *Principles and Practice in Second Language Acquisition.* Oxford: Pergamon.
- Li, S. (2010). The effectiveness of corrective feedback in SLA: A meta-analysis. *Language Learning, 60*(2), 309–365.
- Long, M. H. (1996). The role of the linguistic environment in second language acquisition. In W. C. Ritchie & T. K. Bhatia (Eds.), *Handbook of Second Language Acquisition* (pp. 413–468). San Diego: Academic Press.
- Long, M. H. (2015). *Second Language Acquisition and Task-Based Language Teaching.* Malden, MA: Wiley-Blackwell.
- Lyster, R., & Ranta, L. (1997). Corrective feedback and learner uptake. *Studies in Second Language Acquisition, 19*(1), 37–66.
- Lyster, R., & Saito, K. (2010). Oral feedback in classroom SLA: A meta-analysis. *Studies in Second Language Acquisition, 32*(2), 265–302.
- Mayer, R. E. (2009). *Multimedia Learning* (2nd ed.). Cambridge: Cambridge University Press.
- Meisel, J. M., Clahsen, H., & Pienemann, M. (1981). On determining developmental stages in natural second language acquisition. *Studies in Second Language Acquisition, 3*(2), 109–135.
- Nation, I. S. P. (2013). *Learning Vocabulary in Another Language* (2nd ed.). Cambridge: Cambridge University Press.
- Norris, J. M., & Ortega, L. (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. *Language Learning, 50*(3), 417–528.
- Pienemann, M. (1998). *Language Processing and Second Language Development: Processability Theory.* Amsterdam: John Benjamins.
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255.
- Selinker, L. (1972). Interlanguage. *International Review of Applied Linguistics, 10*(1–4), 209–231.
- Spada, N., & Tomita, Y. (2010). Interactions between type of instruction and type of language feature: A meta-analysis. *Language Learning, 60*(2), 263–308.
- Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development. In S. Gass & C. Madden (Eds.), *Input in Second Language Acquisition* (pp. 235–253). Rowley, MA: Newbury House.
- Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science, 12*(2), 257–285.
- Tarone, E., Bigelow, M., & Hansen, K. (2009). *Literacy and Second Language Oracy.* Oxford: Oxford University Press.
- Woźniak, P. A., & Gorzelańczyk, E. J. (1994). Optimization of repetition spacing in the practice of learning. *Acta Neurobiologiae Experimentalis, 54*, 59–62.

*Hinweis zur Quellenprüfung:* Die Angaben wurden nach bestem Wissen geprüft (Clahsen et al. 1983, Keim 1978 und Woźniak & Gorzelańczyk 1994 zusätzlich per Recherche bestätigt). Seitenzahlen bitte vor einer wissenschaftlichen Weiterverwendung im Original kontrollieren.
