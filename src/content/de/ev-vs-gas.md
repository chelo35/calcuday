---
title: Rechner: Elektroauto vs. Benziner (5 Jahre) | CalcuDay
description: Laden an der Wallbox, DC-Schnellladen und Tanken über fünf Jahre verglichen. Mit Mehrpreis des E-Autos, Wartungsersparnis, Ladeverlusten und Break-even.
h1: Elektroauto oder Benziner? Kostenvergleich über 5 Jahre
lead: Ob sich ein E-Auto rechnet, hängt vor allem davon ab, wo Sie laden. Vergleichen Sie Haushaltsstrom, Schnelllader und Benzin mit Ihren eigenen Preisen und sehen Sie, wann der höhere Kaufpreis wieder drin ist.
---
## how | So funktioniert der Rechner
1. Tragen Sie Ihre jährliche Fahrleistung ein sowie den Verbrauch beider Fahrzeuge: kWh pro 100 km beim Stromer, Liter pro 100 km beim Benziner.
2. Geben Sie Ihren Haushaltsstrompreis, den Preis an der Schnellladesäule und den aktuellen Benzinpreis ein. Legen Sie fest, welchen Anteil Sie zu Hause laden.
3. Unter „Kaufpreis, Wartung & Annahmen“ stehen Mehrpreis, Wartungsersparnis und Preissteigerung. Mit „A mit B vergleichen“ testen Sie zum Beispiel ein Szenario ohne eigene Wallbox.

## formula | Die Rechnung dahinter
Jedes Jahr wird einzeln berechnet und mit der erwarteten Preissteigerung fortgeschrieben:

```
Strombedarf/Jahr  = km ÷ 100 × kWh/100 km × (1 + Ladeverlust)
Mischpreis        = Heimanteil × Hausstrom + Rest × Schnellladepreis
Benzinkosten/Jahr = km ÷ 100 × L/100 km × Benzinpreis
Gesamt E-Auto     = Mehrpreis + Σ Stromkosten − Wartungsersparnis × Jahre
Break-even        = erster Zeitpunkt, an dem E-Auto ≤ Benziner
```

Der Ladeverlust von rund 10 % entsteht zwischen Zähler und Akku. Er gehört in die Rechnung, weil Sie ihn mitbezahlen.

## example | Beispiel: 15.000 km im Jahr
Ein Pendler fährt **15.000 km** pro Jahr. Das E-Auto braucht **17 kWh/100 km**, der Benziner **7 L/100 km**. Haushaltsstrom kostet **0,36 €**, der Schnelllader **0,59 €** pro kWh, der Liter Super **1,75 €**.

Bei 80 % Heimladen zahlt er im ersten Jahr **1.139 €** für Strom statt **1.838 €** für Benzin, also **7,59 € statt 12,25 € je 100 km**. Über fünf Jahre kostet nur Heimladen 5.361 €, nur Schnellladen 8.786 € und Benzin 9.756 €.

Das E-Auto ist **3.000 € teurer**, spart aber jährlich 300 € Wartung. Der Mehrpreis ist nach **2 Jahren und 11 Monaten** eingespielt, nach fünf Jahren bleibt ein Vorteil von **2.209 €**. Wer ausschließlich am Schnelllader tankt, liegt dagegen nach fünf Jahren rund 531 € hinten.

### Kostenvergleich über 5 Jahre (15.000 km/Jahr, Energiepreis +3 %/Jahr)
| Szenario (Laden / Kraftstoff) | Kosten / 100 km (Jahr 1) | Energie (Jahr 1) | Energie (5 Jahre) | Mehrpreis − Wartung | Vergleichswert |
| --- | --- | --- | --- | --- | --- |
| 100 % Heimladen (0,36 €/kWh) | 6,73 € | 1.010 € | 5.361 € | +1.500 € | 6.861 € |
| 80 % Heim / 20 % DC-Schnell | 7,59 € | 1.139 € | 6.046 € | +1.500 € | 7.546 € |
| 100 % Schnelllader (0,59 €/kWh) | 11,03 € | 1.655 € | 8.786 € | +1.500 € | 10.286 € |
| Benziner (7,0 L/100 km, 1,75 €/L) | 12,25 € | 1.838 € | 9.756 € | — | 9.756 € |

## tips | Tipps zum Sparen
- Ein dynamischer Stromtarif oder PV-Strom vom eigenen Dach senkt den Heimladepreis oft deutlich unter 0,30 €.
- Ladekarten mit Grundgebühr lohnen sich erst, wenn Sie regelmäßig unterwegs laden.
- Rechnen Sie auch den Wiederverkaufswert mit ein. Der Rechner betrachtet nur Energie, Wartung und Mehrpreis.
- Für weitere Energie- und Ladeplanungen helfen der [Stromverbrauchsrechner für Haushaltsgeräte](/de/stromverbrauch-rechner-geraete/), der [Photovoltaik-Amortisationsrechner](/de/photovoltaik-rechner-amortisation/) und der [Rechner für Kabelquerschnitt und Spannungsfall](/de/kabelquerschnitt-spannungsfall-rechner/).

## faq | Häufige Fragen
### Warum ist Schnellladen so teuer?
Ad-hoc-Preise an HPC-Säulen liegen meist zwischen 0,55 und 0,79 € je kWh. Damit kann ein E-Auto teurer fahren als ein sparsamer Benziner.

### Sind Kfz-Steuer und Versicherung enthalten?
Nein. E-Autos sind in Deutschland bis 2030 von der Kfz-Steuer befreit. Tragen Sie diesen Vorteil als zusätzliche Wartungsersparnis ein.

### Welcher Verbrauch ist realistisch?
Kompakte E-Autos brauchen 15–18 kWh, SUVs 19–24 kWh pro 100 km, im Winter etwa 20 % mehr.

### Warum werden Ladeverluste von rund 10 % eingerechnet?
Beim Wechsel von Wechselstrom aus dem Netz zu Gleichstrom im Akku geht ein Teil der Energie als Wärme verloren. Diese Verluste erscheinen auf der Stromrechnung, stehen aber nicht zum Fahren bereit — bei 17 kWh/100 km Verbrauch bezahlen Sie daher effektiv knapp 18,7 kWh/100 km am Zähler.

### Ab wie vielen Kilometern pro Jahr lohnt sich ein Elektroauto?
Je höher die jährliche Fahrleistung, desto schneller gleicht die Ersparnis pro Kilometer den höheren Kaufpreis aus. Mit überwiegendem Heimladen und 3.000 € Mehrpreis liegt der Break-even auf fünf Jahre meist bereits zwischen etwa 9.000 und 13.000 Kilometern jährlich.
