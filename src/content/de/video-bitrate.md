---
title: Video-Bitrate- & Speicherrechner – Dateigröße und Upload-Dauer | CalcuDay
description: Rechnen Sie Video- oder Podcast-Bitrate in Dateigröße pro Minute und Stunde, Upload-Dauer, Speicherbedarf über Monate und monatlichen Traffic um. Vorlagen für YouTube, Streams, ProRes und MP3.
h1: Video- & Podcast-Bitrate-Speicherrechner
lead: Die Bitrate bestimmt alles Weitere: wie groß jede Datei wird, wie lange der Upload dauert, wie schnell Festplatte oder Cloud-Speicher volllaufen und wie viel Traffic Ihr Publikum erzeugt.
---
## how | So funktioniert es
1. Wählen Sie eine Vorlage – etwa YouTube-Upload in 1080p oder Audio-Podcast als MP3 – oder übernehmen Sie Video- und Audio-Bitrate aus Encoder oder Kamera.
2. Geben Sie die Länge einer Datei, die Zahl der Veröffentlichungen im Monat und die Abrufe pro Datei ein.
3. Ergänzen Sie Upload-Geschwindigkeit und Aufbewahrungsdauer. Die Karten zeigen Dateigröße, Upload-Zeit, Archivgröße und Auslieferungs-Traffic.

## formula | Die Bitrate-Formel
Bitrate ist Datenmenge pro Sekunde. Leitungen werden in Bit gemessen, Speicher in Byte – ein Byte hat acht Bit:

```
Gesamt-Bitrate (Mbit/s) = Video-Mbit/s + Audio-kbit/s ÷ 1000
Dateigröße (GB)         = Gesamt-Bitrate × Sekunden ÷ 8 ÷ 1000 × 1,01
Upload-Dauer (s)        = Dateigröße (GB) × 8000 ÷ Upload-Mbit/s
Archiv (GB)             = Dateigröße × Dateien pro Monat × Monate
Traffic (GB/Monat)      = Dateigröße × Dateien × Abrufe je Datei
```

Das eine Prozent deckt den Container-Overhead von MP4, MOV oder MP3 ab. Gerechnet wird dezimal wie bei Festplattenherstellern und Cloud-Anbietern: 1 GB = 1.000 MB.

## example | Beispiel: YouTube-Kanal mit acht Videos im Monat
Eine Creatorin lädt **8 Videos à 20 Minuten** hoch, in 1080p mit **12 Mbit/s Video und 384 kbit/s Ton**. Jede Datei wiegt **1,88 GB**, eine Stunde Material 5,63 GB.

Über eine **20-Mbit/s-Upload-Leitung** dauert jeder Upload rund **13 Minuten**. Bleiben die Originale ein Jahr gespeichert, wächst das Archiv um 15 GB monatlich auf **180 GB**. Würde sie jedes Video mit 2.000 Abrufen selbst ausliefern, wären das **30 TB Traffic im Monat** – deshalb rechnen Plattformen für Zuschauer auf niedrigere Bitraten herunter.

In 4K mit 45 Mbit/s wird jede Datei 6,9 GB groß, das Jahresarchiv 660 GB. Eine Stunde Sprach-Podcast mit 128 kbit/s braucht dagegen nur 58 MB.

## tips | Tipps zu Bitrate und Speicher
- Laden Sie mit der empfohlenen Bitrate der Plattform hoch oder knapp darüber. Sie kodiert ohnehin neu, ein riesiges Master verlängert nur den Upload.
- Archivieren Sie in H.265 oder AV1: Bei gleicher Qualität reichen rund 30–50 % weniger Bitrate als bei H.264.
- Für Sprach-Podcasts genügen 96–128 kbit/s MP3 oder 64 kbit/s AAC mono; Musik braucht mehr.

## faq | Häufige Fragen
### Warum weicht meine Datei von der Rechnung ab?
Die meisten Encoder arbeiten mit variabler Bitrate: Unruhige Szenen bekommen mehr Daten, ruhige weniger. Der Rechner nutzt den eingetragenen Durchschnitt.

### Was ist der Unterschied zwischen Mbit/s und MB/s?
Mbit/s sind Megabit, MB/s Megabyte pro Sekunde. Teilen Sie durch acht: Eine 100-Mbit/s-Leitung schafft etwa 12,5 MB pro Sekunde.

### Wie finde ich die Bitrate eines Videos?
Dateigröße durch Laufzeit teilen oder in den Encoder-Einstellungen nachsehen. Player wie VLC zeigen sie unter den Medieninformationen.

### Sind Schwankungen der Leitung berücksichtigt?
Nein. Der Rechner geht von voller Leitungsgeschwindigkeit aus. WLAN, andere Geräte und Serverlimits kosten oft 10–30 %.
