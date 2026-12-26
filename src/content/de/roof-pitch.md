---
title: Dachneigung & Dachfläche berechnen | CalcuDay
description: Dachschräge und Quadratmeter berechnen: Ermitteln Sie die Dachfläche, Sparrenlänge und den Ziegelbedarf für Sattel-, Walm- oder Pultdächer inklusive Preise.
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

### Vergleich nach Dachneigung (Grundfläche 99 m², 11 × 9 m inkl. Überstand)
| Neigung (Grad) | Neigung (%) | Dachfläche | Firsthöhe | Sparrenlänge | Ziegel (12/m², +10 %) |
| --- | --- | --- | --- | --- | --- |
| 20° | 36,4 % | 105,4 m² | 1,64 m | 4,79 m | 1.391 Stück |
| 25° | 46,6 % | 109,2 m² | 2,10 m | 4,97 m | 1.442 Stück |
| 30° | 57,7 % | 114,3 m² | 2,60 m | 5,20 m | 1.509 Stück |
| 35° | 70,0 % | 120,9 m² | 3,15 m | 5,49 m | 1.596 Stück |
| 40° | 83,9 % | 129,2 m² | 3,78 m | 5,87 m | 1.706 Stück |
| 45° | 100,0 % | 140,0 m² | 4,50 m | 6,36 m | 1.849 Stück |

## tips | Tipps
- Die Mindestdachneigung der Ziegel steht im Datenblatt, oft 22° bis 30°. Darunter braucht es ein Zusatzdach.
- Gauben, Kehlen und Kamine erhöhen den Verschnitt. Rechnen Sie bei verwinkelten Dächern mit 15 %.
- Prüfen Sie die Ziegelzahl pro m² beim Hersteller, sie reicht je nach Modell von etwa 10 bis 15.
- Zum Umrechnen von Winkeln und Verhältnissen nutzen Sie den [Gefällerechner für Grad und Prozent](/de/gefaelle-rechner-grad-prozent/). Für eine Solaranlage auf dem Dach oder das Fundament hilft der [Photovoltaik-Amortisationsrechner](/de/photovoltaik-rechner-amortisation/) bzw. der [Betonrechner für m³ und Säcke](/de/beton-rechner-saecke/).

## faq | Häufige Fragen
### Wie rechne ich Grad in Prozent um?
Prozent = tan(Grad) × 100. 30° sind 57,7 %, 35° sind 70 % und 45° sind 100 %.

### Ist der Dachüberstand enthalten?
Ja. Der Überstand wird mit eingedeckt und gehört deshalb in die Materialmenge.

### Warum ist das Walmdach nicht größer als das Satteldach?
Bei gleicher Neigung und gleichem Überstand decken beide dieselbe Grundfläche mit derselben Schräge ab. Unterschiedlich sind Grate, First und Zuschnitt.

### Wie berechne ich die Quadratmeter einer Dachschräge?
Teilen Sie die überdachte Grundfläche (inklusive Dachüberstand) durch den Kosinus des Neigungswinkels. Bei 99 m² Grundfläche und 35° Dachneigung ergibt 99 ÷ cos(35°) rund 120,9 m² echte Dachfläche für Ziegel, Lattung und Unterspannbahn.

### Wie ermittelt man die Sparrenlänge und die Firsthöhe?
Bei einem symmetrischen Satteldach bildet die halbe Hausbreite inklusive Überstand (der sogenannte Lauf) die Kathete des rechtwinkligen Dreiecks: Die Firsthöhe ist Lauf × tan(α), die Sparrenlänge ist Lauf ÷ cos(α). Beim Pultdach wird die gesamte Breite statt der halben eingesetzt.
