---
title: Klimaanlage berechnen – BTU & kW | CalcuDay
description: Wie viel Kühlleistung braucht ein Raum? Der Rechner ermittelt BTU/h und kW aus Fläche, Raumhöhe, Sonne, Dämmung und Personen und zeigt die Heizlast in Watt.
h1: Klimaanlage BTU & Heizlast berechnen
lead: Ein zu kleines Split-Gerät läuft im Juli ununterbrochen, ein zu großes taktet ständig und entfeuchtet schlecht. Ermitteln Sie die passende Größe aus den Eigenschaften Ihres Raumes.
---
## how | So gehen Sie vor
1. Wählen Sie metrische Einheiten und tragen Sie Grundfläche und Raumhöhe ein. Dachgeschosse mit hoher Decke haben mehr Luftvolumen.
2. Beschreiben Sie den Raum: Sonneneinstrahlung, Dämmstandard, Sommerklima, Zahl der Personen und ob eine Küche dazugehört. Für die Heizlast geben Sie die Normaußentemperatur Ihres Ortes ein.
3. Lesen Sie Kühllast und empfohlene Gerätegröße ab. Im Bereich „Betriebskosten“ sehen Sie, was die Kühlung pro Saison an Strom kostet.

## formula | Berechnungsgrundlage
Ausgangswert ist die Faustregel von 20 BTU/h je Quadratfuß bei 2,4 m Raumhöhe, das sind etwa 215 BTU/h oder 63 W je m²:

```
Raumlast   = m² × 215 × (Höhe ÷ 2,44) × (1 + Sonne + Dämmung + Klima)
Personen   = + 600 BTU/h ab der dritten Person
Küche      = + 4.000 BTU/h
Heizlast W = Raumvolumen m³ × Verlustfaktor × (20 °C − Außentemperatur)
```

Ein schattiger Raum erhält −10 %, ein Südzimmer +10 %. 1 kW entspricht 3.412 BTU/h. Split-Geräte werden meist als 7.000, 9.000 oder 12.000 BTU/h verkauft, also rund 2, 2,6 oder 3,5 kW.

## example | Beispiel: 20 m² Schlafzimmer
Ein Schlafzimmer mit **20 m²** und **2,6 m** Deckenhöhe, normaler Sonne, mittlerer Dämmung und mildem Sommer braucht etwa **4.132 BTU/h** (1,2 kW). Das kleinste gängige Split-Gerät mit **7.000 BTU/h** reicht also gut aus.

Bei der Normaußentemperatur von **−12 °C** beträgt die Heizlast rund **1.498 W**. Eine Klimaanlage mit Wärmepumpe kann den Raum in der Übergangszeit also vollständig beheizen.

Läuft das Gerät **4 Stunden an 45 Tagen** mit einem COP von 4, verbraucht es etwa **38 kWh** und kostet bei 0,36 € je kWh rund **13,73 €** pro Sommer.

### Richtwerte: Raumgröße → BTU/h, kW & Split-Gerät (Deckenhöhe 2,60 m, Normalbedingungen)
| Raumfläche | Kühlbedarf (Basis) | Leistung in kW | Empfohlenes Split-Gerät |
| --- | --- | --- | --- |
| 15 m² | ca. 3.436 BTU/h | 1,0 kW | 7.000 BTU/h (2,0 kW) |
| 20 m² | ca. 4.582 BTU/h | 1,3 kW | 7.000 BTU/h (2,0 kW) |
| 30 m² | ca. 6.873 BTU/h | 2,0 kW | 7.000–9.000 BTU/h (2,0–2,6 kW) |
| 40 m² | ca. 9.164 BTU/h | 2,7 kW | 12.000 BTU/h (3,5 kW) |
| 55 m² | ca. 12.600 BTU/h | 3,7 kW | 18.000 BTU/h (5,3 kW) |

## tips | Praxistipps
- Außenliegender Sonnenschutz senkt die Kühllast stärker als jede Innenjalousie.
- Wählen Sie bei Zwischengrößen das kleinere Inverter-Gerät. Es moduliert und arbeitet effizienter.
- Mobile Monoblock-Geräte verlieren durch den Abluftschlauch viel Leistung. Planen Sie dort 30 % mehr ein.
- Für die genaue Stromrechnung aller Haushaltsgeräte nutzen Sie den [Stromverbrauchsrechner](/de/stromverbrauch-rechner-geraete/). Wenn Sie die Kühlung mit eigenem Solarstrom decken oder den Raum renovieren, helfen der [Photovoltaik-Amortisationsrechner](/de/photovoltaik-rechner-amortisation/) und der [Rechner für Farbe, Tapete und Fliesen](/de/farbe-tapete-fliesen-rechner/).

## faq | Häufige Fragen
### Wie viel Watt Kühlleistung pro m² brauche ich?
Für Wohnräume rechnet man 60–80 W je m², unter dem Dach oder bei großen Glasflächen bis 100 W.

### Was bedeutet SEER oder COP?
Der COP gibt an, wie viel Kälte pro Kilowattstunde Strom erzeugt wird. Moderne Split-Geräte erreichen saisonal 5 bis 7.

### Brauche ich eine Genehmigung?
Für das Außengerät können Mietvertrag, Eigentümergemeinschaft oder Bebauungsplan eine Zustimmung verlangen. Klären Sie das vor dem Kauf.

### Für wie viele Quadratmeter reicht eine Klimaanlage mit 12.000 BTU?
12.000 BTU/h entsprechen rund 3,5 kW Kühlleistung. Bei normaler Dämmung und 2,60 m Deckenhöhe deckt ein solches Split-Gerät meist etwa 40 bis 50 m² ab; unter einem schlecht gedämmten Dach oder bei starker Südlage sinkt die Reichweite auf rund 30 bis 40 m².

### Wie kann ich mit einer Klimaanlage die Heizleistung berechnen?
Moderne Split-Klimaanlagen arbeiten als Luft-Luft-Wärmepumpe. Die Heizlast eines Raumes hängt vom Luftvolumen, dem Dämmstandard und der Differenz zwischen 20 °C Innentemperatur und der Normaußentemperatur ab — in der Übergangszeit reicht die Heizleistung eines Geräts meist vollständig aus.
