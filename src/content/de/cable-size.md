---
title: Kabelquerschnitt berechnen – Spannungsfall | CalcuDay
description: Leitungsquerschnitt in mm² aus Strom, Länge und Spannungsfall berechnen. Für Kupfer und Aluminium, Wechsel-, Dreh- und Gleichstrom, mit AWG-Vergleich.
h1: Kabelquerschnitt & Spannungsabfall berechnen
lead: Eine Leitung muss zwei Bedingungen erfüllen: Sie darf nicht zu warm werden, und am Ende muss genug Spannung ankommen. Bei langen Leitungen entscheidet fast immer der Spannungsfall.
---
## how | So geht’s
1. Wählen Sie den Stromkreis: Wechselstrom, Drehstrom oder Gleichstrom, etwa für Batterie oder Photovoltaik.
2. Geben Sie Spannung, Last in Ampere oder Watt und die einfache Leitungslänge ein. Wählen Sie Kupfer oder Aluminium.
3. Legen Sie den zulässigen Spannungsfall fest, häufig 3 %. Der Rechner zeigt den kleinsten Normquerschnitt, der beide Prüfungen besteht.

## formula | Formeln
Der Spannungsfall ergibt sich aus dem Leiterwiderstand bei Betriebstemperatur:

```
Strom           I = P ÷ (U × cos φ)          (Drehstrom: × √3)
Spannungsfall  ΔU = k × L × I × ρ × cos φ ÷ A
                k = 2 bei Wechsel-/Gleichstrom, √3 bei Drehstrom
                ρ = 0,0209 Ω·mm²/m Kupfer, 0,0339 Aluminium
Verlust         = I² × Widerstand aller Leiter
Auswahl         = kleinster Querschnitt mit Iz ≥ I und ΔU ≤ Grenze
```

Die Belastbarkeit Iz folgt DIN VDE 0298-4 bzw. IEC 60364-5-52, Verlegeart C, für zwei oder drei belastete Adern.

## example | Beispiel: Steckdosenkreis in der Garage
Eine Werkstattsteckdose liegt **30 m** vom Verteiler entfernt und wird mit **16 A** bei **230 V** belastet. Thermisch würden 2,5 mm² reichen, doch der Spannungsfall läge bei 3,49 %.

Mit **4 mm²** sinkt er auf **2,18 %**, also 5,0 V. In der Leitung gehen dabei etwa 80 W in Wärme verloren. Das entspricht ungefähr AWG 12.

Für eine **11-kW-Wallbox** an 400 V Drehstrom mit 40 m Zuleitung genügen dagegen 2,5 mm² mit 2,3 % Spannungsfall; die Sicherung verlangt aber meist 4 mm² oder mehr.

### Schnellvergleich: Wechsel-, Dreh- und Gleichstrom (cos φ = 1)
Berechnet mit ρ Kupfer = 0,0209 Ω·mm²/m und ρ Aluminium = 0,0339 Ω·mm²/m bei Betriebstemperatur:

| Stromkreis | Strom | Einfache Länge | Leiter / Querschnitt | Spannungsfall (V) | Anteil (%) |
| --- | --- | --- | --- | --- | --- |
| 230 V Wechselstrom | 16 A | 30 m | Kupfer 2,5 mm² | 8,03 V | 3,49 % |
| 230 V Wechselstrom | 16 A | 30 m | Kupfer 4 mm² | 5,02 V | 2,18 % |
| 230 V Wechselstrom | 20 A | 25 m | Kupfer 4 mm² | 5,22 V | 2,27 % |
| 230 V Wechselstrom | 20 A | 25 m | Aluminium 6 mm² | 5,65 V | 2,46 % |
| 400 V Drehstrom | 16 A | 40 m | Kupfer 2,5 mm² | 9,27 V | 2,32 % |
| 12 V Gleichstrom | 20 A | 5 m | Kupfer 16 mm² | 0,26 V | 2,18 % |

## tips | Hinweise
- Messen Sie die tatsächliche Kabelführung, nicht die Luftlinie. Steigleitungen und Umwege summieren sich.
- Häufung mehrerer Leitungen und hohe Umgebungstemperatur senken die Belastbarkeit deutlich.
- Der Querschnitt muss immer zur Sicherung passen. Im Zweifel entscheidet die Elektrofachkraft.
- Zur schnellen Bestimmung von Strom, Leistung und Widerstand nutzen Sie den [Rechner für das Ohmsche Gesetz](/de/ohmsches-gesetz-rechner/). Ergänzend helfen der [Stromverbrauchsrechner für Haushaltsgeräte](/de/stromverbrauch-rechner-geraete/) und der [Photovoltaik-Amortisationsrechner](/de/photovoltaik-rechner-amortisation/).

## faq | Häufige Fragen
### Wie viel Spannungsfall ist erlaubt?
DIN 18015-1 empfiehlt höchstens 3 % zwischen Zähler und Verbraucher. Für Endstromkreise wird oft mit 3 % gerechnet.

### Warum nur die einfache Länge?
Der Faktor k berücksichtigt Hin- und Rückleiter bereits.

### Gilt der Rechner für Photovoltaik?
Ja. Wählen Sie Gleichstrom und tragen Sie Modulspannung und Strom ein. Für DC-Strings sind 1 % Verlust ein gutes Ziel.

### Was ist der Unterschied zwischen Spannungsfall und Spannungsabfall?
Fachlich bezeichnet die Norm DIN VDE den Spannungsverlust entlang einer Leitung als Spannungsfall. Im Alltag und in Suchanfragen wird fast genauso häufig von Spannungsabfall gesprochen — gemeint ist derselbe Wert in Volt oder Prozent.

### Wie stark unterscheiden sich Kupfer und Aluminium beim Leitungsquerschnitt?
Aluminium besitzt bei Betriebstemperatur einen rund 62 % höheren spezifischen Widerstand als Kupfer (0,0339 statt 0,0209 Ω·mm²/m). Um denselben Spannungsfall zu erreichen, muss eine Aluminiumleitung deshalb meist ein bis zwei Normstufen stärker gewählt werden.
