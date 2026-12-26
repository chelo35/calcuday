---
title: Notendurchschnitt & Klausurnote Rechner | CalcuDay
description: Berechnen Sie Ihren Notendurchschnitt nach ECTS und finden Sie heraus, welche Note Sie in der Klausur für Ihre Zielnote oder zum Bestehen benötigen.
h1: Notendurchschnitt und benötigte Klausurnote
lead: Wo steht mein Schnitt, und was muss in der Klausur herauskommen? Tragen Sie Ihre Module und die bisherige Teilnote ein und erhalten Sie beide Antworten auf einen Blick.
---
## how | So funktioniert's
1. Notensystem wählen und bis zu sechs Module mit Note und ECTS-Punkten eintragen. Leere Zeilen werden ignoriert.
2. Im Klausurteil die bisherige Note (etwa aus Hausarbeit oder Referat), das Gewicht der Klausur und die gewünschte Endnote eingeben.
3. Die Karten zeigen die nötige Klausurnote, das Diagramm die Endnote für jede mögliche Klausurnote.

## formula | Berechnung
Beides sind gewichtete Mittelwerte:

```
Durchschnitt    = Σ(Note × ECTS) ÷ Σ ECTS
Endnote         = bisher × (1 − g) + Klausur × g
nötige Klausur  = (Ziel − bisher × (1 − g)) ÷ g
```

g ist das Klausurgewicht als Dezimalzahl. Im deutschen System gilt: kleiner ist besser. Liegt das Ergebnis unter 1,0, ist das Ziel nicht mehr erreichbar.

## example | Beispiel: drittes Semester BWL
Fünf Module: 1,3 (5 ECTS), 2,0 (10 ECTS), 2,7 (5 ECTS), 1,7 (6 ECTS) und 3,0 (4 ECTS). Das sind 62,2 gewichtete Punkte auf 30 ECTS, ein **Schnitt von 2,07**.

Im Fach Statistik steht die Hausarbeit bei **2,7**, die Klausur zählt **60 %**, gewünscht ist eine **2,0**. Nötig ist (2,0 − 2,7 × 0,4) ÷ 0,6 ≈ **1,5**.

Zum Bestehen mit 4,0 reicht rechnerisch eine 4,9. Prüfen Sie aber die Prüfungsordnung, denn meist muss jede Teilleistung für sich mit mindestens 4,0 bestanden sein. Mit einer 1,0 in der Klausur wäre eine 1,7 als Endnote möglich.

### Übersicht: Nötige Klausurnote je nach Zielnote (Vornote 2,7, Gewicht 60 %)
| Gewünschte Endnote | Rechnerisch nötig | Einordnung |
| --- | --- | --- |
| 1,3 | 0,37 | Nicht erreichbar (< 1,0) |
| 1,7 | 1,03 | Praktisch 1,0 nötig |
| 2,0 | 1,53 | Praktisch 1,3 nötig |
| 2,3 | 2,03 | Praktisch 2,0 nötig |
| 2,7 | 2,70 | Gleichstand |
| 3,0 | 3,20 | Praktisch 3,0 nötig |
| 4,0 | 4,87 | Teilleistung meist ≥ 4,0 nötig |

## tips | Tipps
- Die Durchschnittsnote wird in vielen Prüfungsordnungen nach der ersten Nachkommastelle abgeschnitten, nicht gerundet: 2,07 wird zu 2,0.
- Unbenotete Module (bestanden/nicht bestanden) zählen nicht. Lassen Sie ihre ECTS leer.
- Notenstufen gibt es nur als 1,0, 1,3, 1,7 und so weiter. Eine nötige 1,5 heißt in der Praxis: mindestens 1,3.
- Für statistische Auswertungen von Prüfungsergebnissen oder Messwerten nutzen Sie zusätzlich den [Rechner für Standardabweichung und Konfidenzintervall](/de/standardabweichung-konfidenzintervall-rechner/).

## faq | Häufige Fragen
### Gilt das auch für die Schule?
Ja, mit dem Schema 1 bis 5. Für die Oberstufe mit Punkten wählen Sie 0 bis 100 oder rechnen die 15 Punkte vorher um.

### Was ist mit einer 5,0 im Modul?
Sie geht mit ihrem Gewicht in den Schnitt ein, solange sie nicht durch eine Wiederholung ersetzt wurde.

### Wie rechne ich US-GPA in deutsche Noten um?
Meist mit der modifizierten bayerischen Formel. Dieses Tool rechnet nur innerhalb einer Skala.

### Wie wird der gewichtete Notendurchschnitt nach ECTS berechnet?
Multiplizieren Sie jede Modulnote mit den zugehörigen ECTS-Punkten, addieren Sie alle Produkte und teilen Sie die Summe durch die Gesamtzahl der ECTS. Module mit 10 ECTS wirken deshalb doppelt so stark auf Ihren Schnitt wie Module mit 5 ECTS.

### Kann ich auch die Note einer Nachklausur oder eines Drittversuchs berechnen?
Ja. Tragen Sie die Gewichtung der neuen Prüfungsleistung und gegebenenfalls bereits feststehende Teilnoten ein. Denken Sie daran, dass in vielen Studiengängen erst nach dem letzten bestandenen Versuch die ursprüngliche 5,0 im Durchschnitt ersetzt wird.
