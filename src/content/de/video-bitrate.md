---
title: Videospeicher & Bitrate Rechner online | CalcuDay
description: Videospeicher berechnen: Ermitteln Sie Dateigröße, Upload-Dauer und Speicherbedarf für Video- und Podcast-Formate wie YouTube, ProRes oder MP3.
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

In 4K mit 45 Mbit/s wird jede Datei 6,88 GB groß, das Jahresarchiv 660 GB. Eine Stunde Sprach-Podcast mit 128 kbit/s braucht dagegen nur 58 MB.

| Format (Video + Audio) | 20 Min. | 1 Std. | 8 × 20 Min./Monat | Archiv (12 Mon.) | Upload bei 20 Mbit/s (20 Min.) |
|---|---:|---:|---:|---:|---:|
| Sprach-Podcast (MP3, 128 kbit/s) | 19,4 MB | 58 MB | 0,16 GB | 1,9 GB | 0,1 Min. |
| Musik-Podcast (MP3, 192 kbit/s) | 29,1 MB | 87 MB | 0,23 GB | 2,8 GB | 0,2 Min. |
| Full-HD-Livestream (6 Mbit/s + 160 kbit/s) | 933,2 MB | 2,80 GB | 7,47 GB | 89,6 GB | 6,2 Min. |
| YouTube 1080p (12 Mbit/s + 384 kbit/s) | 1,88 GB | 5,63 GB | 15,01 GB | 180,1 GB | 12,5 Min. |
| YouTube 4K (45 Mbit/s + 384 kbit/s) | 6,88 GB | 20,63 GB | 55,01 GB | 660,1 GB | 45,8 Min. |

*Alle Werte enthalten 1 % Container-Overhead (MP4, MOV bzw. MP3) in dezimaler Rechnung (1 GB = 1.000 MB).*

## tips | Tipps zu Bitrate und Speicher
- Laden Sie mit der empfohlenen Bitrate der Plattform hoch oder knapp darüber. Sie kodiert ohnehin neu, ein riesiges Master verlängert nur den Upload.
- Archivieren Sie in H.265 oder AV1: Bei gleicher Qualität reichen rund 30–50 % weniger Bitrate als bei H.264.
- Für Sprach-Podcasts genügen 96–128 kbit/s MP3 oder 64 kbit/s AAC mono; Musik braucht mehr.
- Weitere Technik- und Projektkosten planen Sie mit dem [LLM-Token- & API-Kostenrechner](/de/llm-token-api-kostenrechner/), dem [GPU-VRAM-Rechner für LLMs](/de/gpu-vram-rechner-llm/) sowie für wiederkehrende Einnahmen aus Abo-Kanälen mit dem [SaaS-Churn-, LTV- & Bewertungsrechner](/de/saas-churn-ltv-bewertung-rechner/).

## faq | Häufige Fragen
### Warum weicht meine Datei von der Rechnung ab?
Die meisten Encoder arbeiten mit variabler Bitrate: Unruhige Szenen bekommen mehr Daten, ruhige weniger. Der Rechner nutzt den eingetragenen Durchschnitt.

### Was ist der Unterschied zwischen Mbit/s und MB/s?
Mbit/s sind Megabit, MB/s Megabyte pro Sekunde. Teilen Sie durch acht: Eine 100-Mbit/s-Leitung schafft etwa 12,5 MB pro Sekunde.

### Wie finde ich die Bitrate eines Videos?
Dateigröße durch Laufzeit teilen oder in den Encoder-Einstellungen nachsehen. Player wie VLC zeigen sie unter den Medieninformationen.

### Sind Schwankungen der Leitung berücksichtigt?
Nein. Der Rechner geht von voller Leitungsgeschwindigkeit aus. WLAN, andere Geräte und Serverlimits kosten oft 10–30 %.

### Welche Bitrate eignet sich für einen Podcast?
Für reine Sprach-Podcasts reichen 64 bis 96 kbit/s bei Mono-Spuren oder 128 kbit/s in Stereo als MP3; so bleibt eine Stunde bei unter 60 MB. Enthält die Folge viel Musik, Hintergrundatmo oder aufwendiges Sounddesign, sorgen 160 bis 192 kbit/s für hörbar mehr Klarheit.

### Rechnet man Videospeicher dezimal oder binär ab?
Festplattenhersteller, Cloud-Speicher und Hosting-Anbieter rechnen dezimal mit 1.000 MB pro GB. Betriebssysteme wie Windows zeigen Dateigrößen dagegen oft binär in GiB an (1.024 MiB pro GiB), wodurch ein und dieselbe Datei im Explorer rund sieben Prozent kleiner wirkt.
