---
title: Arbeitstage-Rechner – Werktage zwischen zwei Daten | CalcuDay
description: Arbeitstage zwischen zwei Daten zählen oder das Fristende nach N Arbeitstagen ermitteln, mit bundesweiten Feiertagen, Wochenende, Urlaubstagen und Arbeitsstunden.
h1: Arbeitstage zwischen zwei Daten berechnen
lead: Projektplanung, Kündigungsfrist oder Lieferzusage: Feiertage machen das Kopfrechnen unzuverlässig. Zwei Daten eingeben und die Arbeitstage samt Stunden ablesen.
---
## how | So funktioniert's
1. Wählen, ob Sie Arbeitstage zwischen zwei Daten zählen oder ein Fristende nach einer Zahl von Arbeitstagen suchen.
2. Daten eingeben, Feiertagskalender und Wochenende festlegen.
3. Unter Optionen bestimmen, ob der Endtag zählt, Urlaubstage abziehen und Stunden pro Tag eintragen.

## formula | Rechenweg
Der Rechner geht den Kalender Tag für Tag durch:

```
Kalendertage = Ende − Start + 1
Arbeitstage  = Kalendertage − Wochenendtage − Feiertage an Werktagen − Urlaub
Stunden      = Arbeitstage × Stunden pro Tag
Fristende    = N-ter Arbeitstag, Starttag = Tag 1
```

Ostern wird für jedes Jahr nach der Gaußschen Osterformel berechnet, daraus folgen Karfreitag, Ostermontag, Himmelfahrt und Pfingstmontag.

## example | Beispiel: erstes Quartal 2027
Ein Projekt startet am Montag, **4. Januar 2027**, und endet am Mittwoch, **31. März**. Das sind 87 Kalendertage, davon 24 am Wochenende.

Bundesweit fallen **Karfreitag (26. März)** und **Ostermontag (29. März)** in den Zeitraum. Es bleiben **61 Arbeitstage** oder **488 Stunden** bei acht Stunden täglich.

Im Modus Fristende ergeben **30 Arbeitstage** ab dem 4. Januar den **Freitag, 12. Februar**. Dazwischen liegt kein bundesweiter Feiertag.

## tips | Tipps
- Landesfeiertage wie Heilige Drei Könige, Fronleichnam oder Reformationstag sind nicht enthalten. Tragen Sie sie als freie Tage ein.
- Für Fristen nach BGB gilt: Fällt das Ende auf Samstag, Sonntag oder Feiertag, verschiebt es sich auf den nächsten Werktag.
- Bei Arbeit im Einzelhandel mit Samstag als Werktag stellen Sie das Wochenende auf „nur Sonntag“.

## faq | Häufige Fragen
### Welche Feiertage sind enthalten?
Die neun bundesweiten: Neujahr, Karfreitag, Ostermontag, 1. Mai, Christi Himmelfahrt, Pfingstmontag, 3. Oktober sowie beide Weihnachtstage.

### Sind Werktage und Arbeitstage dasselbe?
Nein. Werktage sind rechtlich Montag bis Samstag, Arbeitstage meist Montag bis Freitag.

### Zählt Heiligabend als Feiertag?
Nein, der 24. Dezember ist kein gesetzlicher Feiertag. Viele Betriebe geben ihn frei; ziehen Sie ihn als freien Tag ab.

### Wie rechne ich Urlaubstage für ein Projekt ein?
Tragen Sie die geplanten Urlaubstage aller Beteiligten als freie Tage ein. Im Modus Fristende verschiebt sich das Datum dann automatisch um genau diese Zahl von Arbeitstagen nach hinten.
