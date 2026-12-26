---
title: Stromverbrauch-Rechner – kWh & Kosten | CalcuDay
description: Watt und Nutzungsdauer Ihrer Geräte eingeben. Erhalten Sie sofort den Verbrauch in kWh sowie die monatlichen und jährlichen Stromkosten im Überblick.
h1: Stromverbrauch & Stromkosten Ihrer Geräte berechnen
lead: Die Jahresabrechnung nennt nur eine Summe. Hier sehen Sie, welches Gerät wie viel davon verursacht, und wo sich Sparen wirklich lohnt.
---
## how | Anleitung
1. Jede Karte steht für ein Gerät. Tragen Sie Bezeichnung, Leistung in Watt laut Typenschild, tägliche Betriebsstunden und Anzahl ein.
2. Geben Sie Ihren Arbeitspreis je kWh aus dem Stromvertrag an und wie viele Tage gerechnet werden sollen, in der Regel 30.
3. Oben stehen Monatskosten, Verbrauch und der größte Verbraucher mit seinem Anteil. Die Tabelle listet jedes Gerät mit kWh sowie Kosten pro Monat und Jahr. Leere Karten werden ignoriert.

## formula | Formel
Abgerechnet wird in Kilowattstunden. Jedes Gerät wird nach derselben Formel umgerechnet:

```
kWh/Monat = Watt × Stunden/Tag × Anzahl × Tage ÷ 1.000
Kosten    = kWh/Monat × Arbeitspreis
Anteil    = kWh des Geräts ÷ kWh gesamt
Spitzenlast = Σ Watt × Anzahl
```

Ein Fernseher mit 100 W, der täglich 4 Stunden läuft, braucht 0,4 kWh am Tag und 12 kWh im Monat. Die Spitzenlast hilft bei der Auslegung eines Notstromaggregats oder Balkonkraftwerks.

## example | Beispiel: ein typischer Haushalt
Voreingestellt sind Kühlschrank (45 W im Mittel, 24 h), Fernseher (100 W, 4 h), Waschmaschine (500 W, 1 h), Klimagerät (1.000 W, 4 h), Laptop (60 W, 6 h) und acht LED-Lampen à 9 W für 5 Stunden.

Zusammen ergibt das **201 kWh im Monat** oder 6,7 kWh am Tag. Bei **0,36 €** je kWh sind das **72,36 € monatlich** und 868 € im Jahr.

Größter Verbraucher ist das Klimagerät mit **120 kWh**, also **59,7 %** des Gesamtverbrauchs und rund 43 € im Monat. Die acht LED-Lampen kosten zusammen keine 4 €. Laufen alle Geräte gleichzeitig, zieht der Haushalt **1.777 W**.

### Beispieltabelle: Stromkosten pro Gerät (30 Tage, 0,36 €/kWh)
| Gerät | Leistung | Nutzung / Tag | kWh / Monat | Kosten / Monat | Kosten / Jahr |
| --- | --- | --- | --- | --- | --- |
| Klimagerät | 1.000 W | 4 h | 120,0 kWh | 43,20 € | 518,40 € |
| Kühlschrank (Mittel) | 45 W | 24 h | 32,4 kWh | 11,66 € | 139,97 € |
| Waschmaschine | 500 W | 1 h | 15,0 kWh | 5,40 € | 64,80 € |
| Fernseher | 100 W | 4 h | 12,0 kWh | 4,32 € | 51,84 € |
| Laptop | 60 W | 6 h | 10,8 kWh | 3,89 € | 46,66 € |
| 8 LED-Lampen (9 W) | 72 W | 5 h | 10,8 kWh | 3,89 € | 46,66 € |
| **Gesamt** | **1.777 W** | — | **201,0 kWh** | **72,36 €** | **868,32 €** |

## tips | Spartipps
- Fangen Sie beim größten Posten an. Ein Grad weniger Kühlung spart mehr als alle Lampen zusammen.
- Messen Sie Standby-Verbräuche mit einem Zwischenstecker. Router, Receiver und Konsolen summieren sich schnell auf 100 kWh im Jahr.
- Ein Kühlschrank, der älter als 15 Jahre ist, lohnt sich oft schon nach wenigen Jahren zu ersetzen.
- Für die passende Dimensionierung einer Klimaanlage nutzen Sie den [Klimaanlagen-BTU- und Heizlast-Rechner](/de/klimaanlage-btu-heizlast-rechner/). Größere Stromverbraucher wie E-Auto oder PV-Anlage vergleichen Sie im [Elektroauto-vs.-Benziner-Rechner](/de/elektroauto-vs-benziner-kostenrechner/) und im [Photovoltaik-Amortisationsrechner](/de/photovoltaik-rechner-amortisation/).

## faq | Häufige Fragen
### Warum ist der Kühlschrank mit 45 W eingetragen?
Der Kompressor läuft nicht durchgehend. Teilen Sie den Jahresverbrauch vom EU-Energielabel durch 8.760 Stunden, dann erhalten Sie die mittlere Leistung.

### Ist die Grundgebühr enthalten?
Nein. Wer die Monatsrechnung exakt nachbilden will, teilt die Gesamtkosten durch die verbrauchten kWh und nutzt diesen Mischpreis.

### Wie genau ist das Ergebnis?
So genau wie Ihre Stundenangaben. Ein Strommessgerät für die Steckdose liefert nach einer Woche echte Werte.

### Wie hoch ist der Stromverbrauch im Standby pro Jahr?
Ein Gerät mit nur 5 W Dauerverbrauch benötigt 43,8 kWh pro Jahr — bei 0,36 €/kWh sind das knapp 16 €. Kommen Router, Fernseher, Receiver und Ladegeräte zusammen, entstehen im Haushalt schnell 200 bis 400 kWh vermeidbare Standby-Kosten jährlich.

### Wie berechne ich die Spitzenlast aller Geräte im Haushalt?
Addieren Sie die Nennleistung in Watt (multipliziert mit der Stückzahl) aller Geräte, die gleichzeitig laufen können. Im Beispiel liegt die Spitzenlast bei 1.777 W — wichtig etwa für die Absicherung einer Steckdosenleiste oder die Leistung eines Balkonkraftwerks.
