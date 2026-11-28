# Datenschutz · Gizlilik

## Kurz gesagt

- **Kein Konto, keine Anmeldung, keine Werbung, kein Tracking, keine Analyse-Dienste.**
- **Kein Mikrofon, keine Kamera, keine Sprachfunktionen.** Die App fragt keine Geräteberechtigungen an.
- Der Lernstand wird **nur auf dem Gerät** gespeichert (Browser-Speicher `localStorage`).
- Die App schickt **keine** Antworten oder Lerndaten an einen Server. Sie lädt nur ihre eigenen Dateien von GitHub Pages und speichert sie für die Offline-Nutzung (Service Worker).
- Es werden **keine externen Dienste** eingebunden (keine Schriftarten, keine Skripte, keine KI-Schnittstellen von Dritten).

## Was wird gespeichert?

| Daten | Zweck | Wo |
|---|---|---|
| Einstellungen (Schriftgröße, Okunuş an/aus) | Bedienung | Gerät |
| Letzte Position und Stand jeder Lektion | „Dersime devam et“ | Gerät |
| Status je Wort und Thema (richtig/falsch, Fälligkeit) | Wiederholungssystem | Gerät |
| Fehlerliste (welche Aufgabe falsch war) | „Hatalarım“ | Gerät |
| Testergebnisse (Punkte je Thema) | Fortschritt, Vergleich | Gerät |
| Anzahl Antworten pro Tag | Aktivitätsanzeige | Gerät |

**Nicht gespeichert:** Namen, Adressen oder andere persönliche Angaben. Die Formular-Übungen verwenden nur erfundene Beispieldaten.

## Kontrolle

- **Sichern:** Ayarlar → „Yedek al“ (Datei) oder „Yedeği metin olarak göster“.
- **Wiederherstellen:** Ayarlar → „Yedeği geri yükle“ oder „Metinden geri yükle“.
- **Löschen:** Ayarlar → „Tüm ilerlemeyi sil“. Alternativ die Website-Daten im Browser löschen.

Die Sicherungsdatei enthält nur den Lernstand (siehe Tabelle) und bleibt dort, wo du sie speicherst.

## Hinweis zum Repository

Das GitHub-Repository ist öffentlich (Voraussetzung für kostenloses GitHub Pages). Öffentlich sind **nur der Programmcode und die Lerninhalte**, keine persönlichen Daten. Personen und Adressen in den Übungstexten sind erfunden.

---

## Türkçe özet

- Hesap yok, reklam yok, takip yok, mikrofon yok.
- Öğrenme durumu **sadece telefonda** kayıtlı.
- Uygulama cevaplarını hiçbir sunucuya göndermez.
- Ayarlar’dan yedek alabilir, yedeği geri yükleyebilir ve her şeyi silebilirsin.
