---
title: Farbe, Laminat & Fliesen berechnen | CalcuDay
description: Materialrechner für Farbe, Tapete und Fliesen: Ermitteln Sie Mengen für Wände und Boden unter Berücksichtigung von Verschnitt, Abzügen und Musterrapport.
h1: Farbe, Tapete, Parkett & Fliesen: Bedarfsrechner
lead: Raummaße einmal eingeben und alles sehen, was für Wände und Boden in den Einkaufswagen muss – inklusive Verschnitt und Materialkosten.
---
## how | Anleitung
1. Geben Sie Länge, Breite und Wandhöhe des Raumes sowie die Zahl der Türen und Fenster ein. Standardöffnungen werden automatisch abgezogen.
2. Wählen Sie für die Wände Farbe oder Tapete. Bei Farbe zählen Anstriche, Ergiebigkeit laut Eimer und ob die Decke mitgestrichen wird; bei Tapete Rollenmaß und Musterrapport.
3. Tragen Sie Fliesen- oder Dielenmaß, den Paketinhalt und den Verschnitt ein. Die Einkaufsliste zeigt alle Mengen mit Preis.

## formula | Rechenweg
Wände, Boden und Öffnungen werden getrennt ermittelt:

```
Wandfläche = 2 × (Länge + Breite) × Höhe − Türen × 1,8 m² − Fenster × 1,44 m²
Farbe      = (Wände + Decke) × Anstriche ÷ Ergiebigkeit
Bahnen     = (Umfang − Türbreiten) ÷ Rollenbreite
Rollen     = Bahnen ÷ ⌊Rollenlänge ÷ (Höhe + Rapport + 10 cm)⌋
Boden      = Länge × Breite × (1 + Verschnitt)
Pakete     = Boden ÷ Paketinhalt
```

Eimer, Rollen und Pakete werden aufgerundet, denn halbe Gebinde gibt es im Baumarkt nicht.

## example | Beispiel: Schlafzimmer mit 14 m²
Ein Raum von **4 × 3,5 m** mit **2,60 m** Höhe, einer Tür und einem Fenster hat **35,76 m²** Wandfläche und **14 m²** Decke.

Zwei Anstriche bei **10 m² pro Liter** ergeben 9,95 Liter, also genau **einen 10-Liter-Eimer** für rund 70 €. Mit Tapete statt Farbe braucht der Raum 27 Bahnen; aus einer Rolle von 10,05 m schneiden Sie drei, macht **9 Rollen**.

Für den Boden kommen mit 10 % Verschnitt 15,4 m² zusammen: **8 Pakete** Laminat à 2 m² oder **43 Fliesen** im Format 60 × 60 cm. Mit 15,5 m Sockelleiste kostet das Material bei gestrichenen Wänden rund **548 €**.

### Richtwerte nach Raumgröße (Deckenhöhe 2,60 m)
Angenommen werden 2 Anstriche à 10 m²/L (inkl. Decke), Standardtapete (0,53 × 10,05 m ohne Rapport, 10 cm Verschnitt) sowie 10 % Bodenverschnitt:

| Raum | Öffnungen | Netto-Wand | Farbe (2×) | Tapete | Boden (+10 %) | Fliesen 60×60 | Laminat (2 m²) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 × 3 m | 1 Tür, 1 Fenster | 27,96 m² | 7,4 L (10 L) | 7 Rollen (21 B.) | 9,9 m² | 28 | 5 Pakete |
| 4 × 3,5 m | 1 Tür, 1 Fenster | 35,76 m² | 9,95 L (10 L) | 9 Rollen (27 B.) | 15,4 m² | 43 | 8 Pakete |
| 5 × 4 m | 1 Tür, 2 Fenster | 42,12 m² | 12,4 L (15 L) | 11 Rollen (33 B.) | 22,0 m² | 62 | 11 Pakete |
| 6 × 4 m | 2 Türen, 2 Fenster | 45,52 m² | 13,9 L (15 L) | 12 Rollen (35 B.) | 26,4 m² | 74 | 14 Pakete |

## tips | Tipps
- Kaufen Sie Tapete und Fliesen aus derselben Charge. Farbtöne schwanken zwischen Produktionsläufen.
- Bei diagonaler Verlegung oder Fischgrätmuster rechnen Sie 15 % Verschnitt statt 10 %.
- Ein Paket Bodenbelag zur Reserve erspart später die Suche nach einem passenden Ersatz.
- Für die Untergrundvorbereitung oder größere Umbauten nutzen Sie den [Putz- und Estrichrechner](/de/putz-estrich-rechner/), den [Mauerstein- und Ziegelrechner](/de/mauerstein-ziegel-rechner/) sowie den [Betonrechner für m³ und Säcke](/de/beton-rechner-saecke/).

## faq | Häufige Fragen
### Wie viel Wandfarbe pro Quadratmeter?
Gute Dispersionsfarbe reicht für 7–10 m² pro Liter und Anstrich. Raufaser oder saugende Putze verbrauchen mehr.

### Warum werden Türbreiten bei der Tapete abgezogen?
Über Türen braucht es keine ganze Bahn. Die kurzen Stücke stammen meist aus Resten.

### Muss ich Einbauschränke abziehen?
Ja, wenn darunter kein Bodenbelag liegt. Verkürzen Sie dazu Länge oder Breite.

### Wie viel Verschnitt sollte ich bei Fliesen oder Laminat einplanen?
Für eine gerade Verlegung in rechteckigen Räumen reichen meist 10 % Verschnitt. Bei diagonaler Verlegung, Fischgrätmuster oder vielen Ecken und Aussparungen sollten Sie mindestens 15 % einplanen, damit am Ende keine einzelnen Stücke fehlen.

### Wie viele Bahnen bekomme ich aus einer Rolle Tapete mit 10,05 m?
Bei einer üblichen Raumhöhe von 2,50 m bis 2,60 m ohne Musterrapport und mit 10 cm Zugabe für den Schnitt liefert eine 10,05-m-Rolle genau drei volle Bahnen. Sobald ein großer Rapport hinzukommt, sinkt die Ausbeute schnell auf zwei Bahnen pro Rolle.
