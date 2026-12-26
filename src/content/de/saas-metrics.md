---
title: SaaS-Rechner – Churn, LTV & Bewertung | CalcuDay
description: Berechnen Sie SaaS Churn Rate, LTV, LTV:CAC und CAC-Amortisation. Prognostizieren Sie MRR und den Unternehmenswert basierend auf Ihrem ARR-Multiple.
h1: SaaS Churn-, LTV- & Bewertungsrechner
lead: Die Kündigungsrate entscheidet still über die Obergrenze eines Abo-Geschäfts. Tragen Sie Kunden und Preise ein und sehen Sie Unit Economics, MRR-Verlauf und möglichen Unternehmenswert.
---
## how | So funktioniert es
1. Geben Sie zahlende Kunden, den durchschnittlichen Monatsumsatz je Kunde (ARPA), die monatliche Churn-Rate und die Neukunden pro Monat ein.
2. Ergänzen Sie Netto-Expansion (Upsells abzüglich Downgrades), Rohertragsmarge und die Kosten für die Gewinnung eines Kunden (CAC).
3. Wählen Sie Bewertungsmultiple und Prognosezeitraum. Vergleichen Sie die MRR-Linie mit der Linie „halbierte Churn-Rate“ und öffnen Sie die Monatstabelle.

## formula | Die Kennzahlen im Überblick
Die Prognose läuft Monat für Monat, die Unit Economics nutzen Gleichgewichtsformeln:

```
MRR             = Kunden × ARPA              ARR = MRR × 12
Kunden (neu)    = Kunden × (1 − Churn) + Neukunden
LTV             = ARPA × Marge ÷ monatlicher Churn
LTV:CAC         = LTV ÷ CAC
CAC-Amortisation = CAC ÷ (ARPA × Marge)        in Monaten
NRR (Jahr)      = ((1 − Churn) × (1 + Expansion))^12
Bewertung       = ARR am Ende × Multiple
```

Weil die Zahl der Kündigungen mit dem Kundenstamm wächst, flacht das Wachstum ab, bis Neukunden und Abgänge gleich sind. Diese Grenze liegt bei Neukunden ÷ Churn: 40 im Monat bei 3 % Churn ergeben rund 1.333 Kunden.

## example | Beispiel: B2B-Software mit 400 Kunden
Ein Anbieter hat **400 Kunden zu je 60 € im Monat**: 24.000 € MRR und **288.000 € ARR**. Monatlich kündigen **3 %**, **40 Neukunden** kommen hinzu, der Umsatz je Kunde wächst um 1 % pro Monat, die Marge beträgt 80 %.

Ein Kunde bringt 48 € Rohertrag im Monat und bleibt im Schnitt rund 33 Monate – **LTV 1.600 €**. Bei **450 € CAC** liegt LTV:CAC bei **3,6** und die Akquisekosten sind nach etwa **9 Monaten** wieder eingespielt. Die Netto-Umsatzbindung beträgt 78,2 % pro Jahr.

Nach **24 Monaten** zählt das Unternehmen etwa 884 Kunden und 808.170 € ARR. Beim **5-fachen ARR** ergibt das rund **4,04 Mio. €**. Eine halbierte Churn-Rate von 1,5 % verdoppelt den LTV auf 3.200 € und hebt die Bewertung bei gleichem Vertrieb auf etwa 4,98 Mio. €.

### Sensitivität nach monatlicher Churn-Rate (400 Startkunden, 24 Monate, 5× ARR)
| Churn / Monat | LTV | LTV:CAC | Kundenobergrenze | Kunden (24 M.) | ARR (24 M.) | Bewertung (5×) |
| --- | --- | --- | --- | --- | --- | --- |
| 1,0 % | 4.800 € | 10,7 | 4.000 | 1.172 | 1.071.049 € | 5,36 Mio. € |
| 1,5 % | 3.200 € | 7,1 | 2.667 | 1.090 | 996.098 € | 4,98 Mio. € |
| 3,0 % | 1.600 € | 3,6 | 1.333 | 884 | 808.170 € | 4,04 Mio. € |
| 5,0 % | 960 € | 2,1 | 800 | 683 | 624.592 € | 3,12 Mio. € |

## tips | Stellschrauben
- Senken Sie zuerst die Kündigungen, dann kaufen Sie Wachstum. Jeder Prozentpunkt weniger Churn erhöht LTV und Kundenobergrenze zugleich.
- Ein LTV:CAC von mindestens 3 und eine Amortisation unter 12 Monaten gelten als gesund; darunter verbrennt Wachstum mehr Geld, als zurückkommt.
- Jahrespläne mit Rabatt senken die Churn-Rate und holen Liquidität nach vorn.
- Für die Kalkulation der laufenden KI- oder Infrastrukturkosten nutzen Sie den [LLM-Token- und API-Kostenrechner](/de/llm-token-api-kostenrechner/), den [GPU-VRAM-Rechner für LLMs](/de/gpu-vram-rechner-llm/) sowie den [Video-Bitraten- und Speicherrechner](/de/video-bitrate-speicher-rechner/).

## faq | Häufige Fragen
### Welche Churn-Rate ist normal?
Bei SaaS für Kleinunternehmen sind 3–5 % im Monat üblich, im Mittelstand 1–2 %, bei Enterprise-Verträgen oft unter 1 %.

### Was unterscheidet Kunden-Churn von Umsatz-Churn?
Kunden-Churn zählt verlorene Kunden, Umsatz-Churn verlorenes MRR. Mit Upsells kann der Umsatz-Churn sogar negativ werden, obwohl Kunden gehen.

### Welches Multiple ist realistisch?
Das hängt von Wachstum, Kundenbindung, Marge und Marktlage ab. Private SaaS-Transaktionen liegen häufig beim 3- bis 8-Fachen des ARR; schnell wachsende Firmen mit über 110 % NRR erzielen mehr.

### Warum fehlt die Expansion im LTV?
Die einfache Formel hält den LTV bewusst vorsichtig. In MRR-Prognose, NRR und Bewertung ist die Expansion enthalten.

### Wie hoch sollte ein gesundes LTV:CAC-Verhältnis sein?
Im B2B-SaaS gilt ein LTV:CAC von mindestens 3 in Kombination mit einer CAC-Amortisation von unter 12 Monaten als nachhaltig. Liegt der Wert dauerhaft deutlich unter 3, kostet die Kundengewinnung zu viel im Verhältnis zum Ertrag; über 5 besteht meist Spielraum für schnelleres Wachstum.

### Wann flacht das Wachstum eines SaaS-Modells ab?
Sobald die monatlichen Kündigungen genauso groß sind wie die Zahl der neu gewonnenen Kunden. Bei 40 Neukunden im Monat und 3 % Churn liegt diese rechnerische Obergrenze bei 1.333 aktiven Kunden — erst sinkender Churn oder mehr Neukunden verschieben das Plateau nach oben.
