# Datenschutz · Gizlilik

## Kurz gesagt

- **Kein Konto, keine Anmeldung, keine Werbung, kein Tracking, keine Analyse-Dienste.**
- Der Lernstand wird **nur auf dem Gerät** gespeichert (Browser-Speicher: IndexedDB, Kopie in localStorage).
- Die App schickt **keine** Antworten, Texte oder Lerndaten an einen Server. Sie lädt nur ihre eigenen Dateien von GitHub Pages.
- **Ausnahme Mikrofon:** Die Spracherkennung macht der **Browser**, nicht die App. Dabei wird die Aufnahme oft an den Anbieter des Browsers geschickt:
  - Android / Chrome: in der Regel Google
  - iPhone / Safari: Apple
  Die App erklärt das vor der ersten Nutzung und fragt nach Zustimmung. Ohne Zustimmung funktioniert alles per Tastatur.
- Die App **speichert keine Sprachaufnahmen**.
- **Vorlesen** nutzt die Stimmen des Geräts; manche Stimmen arbeiten online beim Anbieter des Betriebssystems.

## Was wird gespeichert?

| Daten | Zweck | Wo |
|---|---|---|
| Einstellungen (Tempo, Schriftgröße, Mikrofon-Zustimmung) | Bedienung | Gerät |
| Einstufungsergebnis | Lehrplan | Gerät |
| Status der Lerneinheiten | Fortschritt | Gerät |
| Wiederholungsplan (Wörter, Muster, Termine) | Wiederholen | Gerät |
| **Fehlerbeispiele** (eigene Sätze mit erkannten Fehlern, max. 5 pro Fehlerart) | gezieltes Üben | Gerät |
| Antwort-Statistik (richtig/Hilfe-Stufe, **ohne** Antworttext) | Fortschrittsmessung | Gerät |
| Nachgeschlagene Wörter (Anzahl) | Hinweise | Gerät |

**Nicht gespeichert:** Sprachaufnahmen, Formular-Übungen (Name, Adresse, Geburtsdatum), freie Antworttexte ohne erkannten Fehler.

## Kontrolle

- **Sichern:** Einstellungen → „Sicherung speichern“ (JSON-Datei).
- **Wiederherstellen:** Einstellungen → „Sicherung laden“.
- **Löschen:** Einstellungen → „Alles löschen“. Alternativ die Website-Daten im Browser löschen.

## Hinweis zum Repository

Das GitHub-Repository ist öffentlich (Voraussetzung für kostenloses GitHub Pages). Öffentlich ist **nur der Programmcode und die Lerninhalte** – keine persönlichen Daten der Lernerin. Personen, Firmen und Kontonummern in den Übungstexten sind erfunden.

---

## Türkçe özet

- Hesap yok, reklam yok, takip yok.
- Öğrenme durumu **sadece telefonda** kayıtlı.
- Uygulama cevaplarını hiçbir sunucuya göndermez.
- **İstisna mikrofon:** Ses tanımayı tarayıcı yapar; kaydı genellikle Google'a (Android) veya Apple'a (iPhone) gönderir. Uygulama ses kaydı saklamaz. Her zaman klavyeyle de cevap verebilirsin.
- Ayarlardan yedek alabilir, yedeği yükleyebilir ve her şeyi silebilirsin.
