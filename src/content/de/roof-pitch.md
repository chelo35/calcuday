---
title: Dachneigung & Dachfläche berechnen – Dachziegel-Rechner | CalcuDay
description: Dachneigung zwischen Grad und Prozent umrechnen, echte Dachfläche aus der Grundfläche ermitteln, Firsthöhe und Sparrenlänge berechnen und Dachziegel, Unterspannbahn und Firstziegel schätzen.
h1: Dachneigung, Dachfläche & Materialbedarf
lead: Ein geneigtes Dach ist immer größer als die Fläche darunter. Geben Sie Grundriss und Neigung ein und erhalten Sie die echte Dachfläche und eine Materialliste für Sattel-, Walm- oder Pultdach.
---
## how | So funktioniert’s
1. Wählen Sie die Dachform und geben Sie Länge, Breite und Dachüberstand ein.
2. Tragen Sie die Neigung in Grad oder Prozent ein. Die erste Karte rechnet sie in die jeweils andere Angabe um.
3. Unter „Material & Preise“ legen Sie Ziegel pro m², Rollengröße der Unterspannbahn, Firstziegel und Preise fest.

## formula | Berechnung
Bei einer einheitlichen Neigung hängt die Dachfläche nur von der Grundfläche und dem Winkel ab:

```
Winkel α        = Grad oder arctan(Prozent ÷ 100)
Grundfläche     = (Länge + 2 × Überstand) × (Breite + 2 × Überstand)
Dachfläche      = Grundfläche ÷ cos α
Firsthöhe       = halbe Breite × tan α        (Pultdach: ganze Breite)
Sparren         = halbe Breite ÷ cos α
Gratlänge       = √(2 × Lauf² + Firsthöhe²)
Ziegel          = Dachfläche × (1 + Verschnitt) × Ziegel pro m²
```

Das gilt auch beim Walmdach: Die Walmflächen haben dieselbe Neigung und vergrößern die Fläche um denselben Faktor.

## example | Beispiel: Einfamilienhaus mit Satteldach
Ein Haus mit **10 × 8 m** Grundriss und **50 cm** Überstand deckt 11 × 9 m = 99 m² ab. Bei **35°** Dachneigung ergibt das **120,9 m²** Dachfläche.

Mit 12 Ziegeln pro m² und 10 % Verschnitt braucht man **1.596 Dachziegel** und **zwei Rollen** Unterspannbahn à 75 m². Zum Preis von 1,60 € je Ziegel sind das rund **2.734 €** Material.

Der First liegt **3,15 m** über der Traufe, jeder Sparren misst **5,49 m**. Für 11 m First kommen 33 Firstziegel hinzu.

## tips | Tipps
- Die Mindestdachneigung der Ziegel steht im Datenblatt, oft 22° bis 30°. Darunter braucht es ein Zusatzdach.
- Gauben, Kehlen und Kamine erhöhen den Verschnitt. Rechnen Sie bei verwinkelten Dächern mit 15 %.
- Prüfen Sie die Ziegelzahl pro m² beim Hersteller, sie reicht je nach Modell von etwa 10 bis 15.

## faq | Häufige Fragen
### Wie rechne ich Grad in Prozent um?
Prozent = tan(Grad) × 100. 30° sind 57,7 %, 35° sind 70 % und 45° sind 100 %.

### Ist der Dachüberstand enthalten?
Ja. Der Überstand wird mit eingedeckt und gehört deshalb in die Materialmenge.

### Warum ist das Walmdach nicht größer als das Satteldach?
Bei gleicher Neigung und gleichem Überstand decken beide dieselbe Grundfläche mit derselben Schräge ab. Unterschiedlich sind Grate, First und Zuschnitt.
