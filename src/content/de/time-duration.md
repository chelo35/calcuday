---
title: Stundenrechner – Arbeitszeit berechnen mit Pausen | CalcuDay
description: Stunden und Minuten zwischen zwei Uhrzeiten berechnen, Arbeitszeit einer Woche mit Pausen und Nachtschichten addieren, in Industriestunden umrechnen und Überstunden sowie Lohn ermitteln.
h1: Stundenrechner & Arbeitszeit
lead: Wie lange ist es von 7:30 bis 16:00, abzüglich Pause? Eine Schicht pro Zeile eintippen und Summe in Stunden und Minuten, Industriestunden, Überstunden und Lohn ablesen.
---
## how | So nutzen Sie den Rechner
1. Schreiben Sie jede Schicht in eine eigene Zeile, auf Wunsch mit Tag davor: „Mo 08:00 - 16:45“. Auch 8.00 16.45 oder 0800 1645 werden erkannt. Für eine einzelne Zeitdifferenz genügt eine Zeile.
2. Legen Sie die unbezahlte Pause und ab welcher Schichtlänge sie gilt fest. Runden auf 5, 6, 10 oder 15 Minuten entspricht gängigen Zeiterfassungsregeln.
3. Unter „Überstunden und Lohn“ geben Sie Wochenarbeitszeit, Stundenlohn und Zuschlagsfaktor ein.

## formula | So wird gerechnet
```
Schicht      = Ende − Beginn          (+24 Std., wenn Ende vor Beginn)
Arbeitszeit  = Schicht − Pause         (nur ab der eingestellten Schichtlänge)
Industriezeit = Minuten ÷ 60           7:45 Std. = 7,75 Std.
Überstunden  = Summe − Wochenstunden
Lohn         = reguläre Std. × Lohn + Überstunden × Lohn × Faktor
```
Liegt das Ende vor dem Beginn, ging die Schicht über Mitternacht: 22:00 bis 06:00 sind acht Stunden.

## example | Rechenbeispiel: eine Arbeitswoche
Montag 8:00 bis 16:45, Dienstag bis 17:30, Mittwoch 7:30 bis 16:00, Donnerstag 8:00 bis 18:15 und Freitag 8:00 bis 14:00, jeweils mit 45 Minuten Pause ab sechs Stunden.

Das ergibt **39 Std. 15 Min.** oder **39,25 Industriestunden**, im Schnitt 7,85 pro Tag. Bei 40 Wochenstunden fallen keine Überstunden an, bei **18 € pro Stunde** sind das **706,50 €**.

## tips | Hinweise
- Laut Arbeitszeitgesetz sind ab sechs Stunden 30 Minuten Pause Pflicht, ab neun Stunden 45 Minuten.
- Die tägliche Höchstarbeitszeit liegt bei acht, ausnahmsweise zehn Stunden. Der Donnerstag im Beispiel liegt mit 9,5 Stunden knapp darunter.
- Seit dem Urteil des Bundesarbeitsgerichts von 2022 muss die Arbeitszeit erfasst werden. Eine eigene Aufstellung hilft bei Unstimmigkeiten.

## faq | Häufige Fragen
### Was sind Industrieminuten?
Die Stunde wird in 100 statt 60 Teile geteilt. 45 Minuten sind 0,75 Stunden, 6 Minuten genau 0,1.

### Kann ich Nachtschichten berechnen?
Ja. Ist das Ende früher als der Beginn, geht der Rechner von einer Schicht über Mitternacht aus.

### Werden Feiertage berücksichtigt?
Nein, nur die eingegebenen Schichten. Arbeitstage zwischen zwei Daten zählt der Arbeitstage-Rechner.

### Wie gehe ich mit Gleitzeit um?
Tragen Sie die tatsächlichen Kommen- und Gehen-Zeiten ein und setzen Sie die Wochenarbeitszeit laut Vertrag. Die Überstunden zeigen dann den Saldo der Woche.
