---
title: GPU-VRAM-Rechner für LLMs & Cloud | CalcuDay
description: Wie viel VRAM braucht ein LLM in FP16, FP8 oder INT4? Finden Sie die passende GPU, berechnen Sie die Anzahl der Karten und die monatlichen Cloud-Kosten.
h1: KI-GPU-VRAM- & Cloud-Server-Rechner
lead: Modellgröße, Genauigkeit und Kontextlänge wählen – und sofort sehen, wie viel Grafikspeicher ein Sprachmodell belegt, wie viele GPUs nötig sind und was die Miete im Monat kostet.
---
## how | So funktioniert es
1. Wählen Sie eine Modellgröße von 7B bis 405B oder geben Sie die Parameterzahl selbst ein. Legen Sie Genauigkeit und Einsatz fest: Betrieb (Inferenz), LoRA oder volles Feintuning.
2. Stellen Sie Kontextlänge und gleichzeitige Nutzer ein. Unter „Modellarchitektur“ stehen Schichten und KV-Breite; die Vorlagen setzen typische Werte.
3. Wählen Sie die GPU. Speicher und ein üblicher Stundenpreis werden eingetragen – ersetzen Sie den Preis durch Ihr Angebot und lesen Sie Kartenanzahl und Monatskosten ab.

## formula | Rechenweg
Der Bedarf setzt sich aus vier Teilen zusammen (GB, Parameter in Milliarden):

```
Gewichte   = Parameter × Byte je Gewicht   (FP16 = 2, FP8 = 1, INT4 ≈ 0,56)
KV-Cache   = 2 × Schichten × KV-Breite × KV-Byte × Kontext × Nutzer ÷ 10⁹
Training   = voll: Parameter × (16 − Byte)   LoRA: Parameter × 0,16
Summe      = (Gewichte + KV-Cache + Training) × (1 + Zuschlag)
GPUs       = aufrunden(Summe ÷ Speicher je GPU)
Tempo      ≈ Bandbreite × GPUs × 0,7 ÷ gelesene Byte je Token
```

Volles Feintuning mit Adam kostet rund 16 Byte pro Parameter: Gewichte, Gradienten, zwei Optimiererzustände und eine FP32-Masterkopie. Das Tempo ist eine Obergrenze für einen Nutzer, denn für jedes Token müssen alle Gewichte einmal aus dem Speicher gelesen werden.

## example | Beispiel: 70B-Modell auf H100
Ein **70B-Modell in FP16** belegt allein **140 GB** mit Gewichten. 8.192 Token Kontext für einen Nutzer bringen 2,7 GB KV-Cache, mit 10 % Zuschlag sind es **157 GB** – zwei **H100 mit je 80 GB**, zu 98 % gefüllt.

Bei 3,49 $ pro GPU-Stunde und Dauerbetrieb (730 Stunden) ergibt das **5.095 $ im Monat**. In **INT4** schrumpft der Bedarf auf 46 GB; eine einzige H100 genügt, die Kosten halbieren sich auf 2.548 $ und die Tempo-Obergrenze steigt von etwa 33 auf 56 Token pro Sekunde.

Sollen 32 Nutzer parallel arbeiten, braucht jeder seinen eigenen KV-Cache – der Bedarf klettert auf 248 GB, also vier Karten.

### Vergleich: 70B-Modell auf H100 (8.192 Token Kontext, 10 % Reserve)
| Konfiguration | Gewichte | KV-Cache | Gesamt (+10 %) | H100 (80 GB) | Monatskosten (730 h) |
| --- | --- | --- | --- | --- | --- |
| 70B FP16 · 1 Nutzer | 140 GB | 2,7 GB | 157 GB | 2 Karten | 5.095 $ |
| 70B FP8 · 1 Nutzer | 70 GB | 2,7 GB | 80 GB | 1 Karte | 2.548 $ |
| 70B INT4 · 1 Nutzer | 39,2 GB | 2,7 GB | 46,1 GB | 1 Karte | 2.548 $ |
| 70B FP16 · 32 Nutzer | 140 GB | 86,4 GB | 249 GB | 4 Karten | 10.191 $ |

## tips | Praxistipps
- Planen Sie Reserve ein. Inferenz-Server brauchen Platz für Batching; eine zu 98 % volle Karte lehnt längere Prompts ab.
- Testen Sie FP8 vor INT4. FP8 halbiert den Speicher mit kaum messbarem Qualitätsverlust, INT4 kann kleinen Modellen beim logischen Denken schaden.
- Bei vielen Nutzern dominiert der KV-Cache. FP8-Cache, kürzere Kontexte oder Paged Attention helfen oft mehr als größere Karten.
- Zum Kostenvergleich zwischen eigener GPU-Miete und nutzungsbasierter API nutzen Sie den [LLM-Token- und API-Kostenrechner](/de/llm-token-api-kostenrechner/). Ergänzend stehen der [SaaS-Rechner für Churn, LTV & Bewertung](/de/saas-churn-ltv-bewertung-rechner/) und der [Video-Bitraten- und Speicherrechner](/de/video-bitrate-speicher-rechner/) bereit.

## faq | Häufige Fragen
### Läuft ein 8B-Modell auf einer Gaming-Grafikkarte?
Ja. In INT4 braucht es rund 6 GB, eine RTX 4090 mit 24 GB hat also Luft für lange Kontexte. In FP16 sind es etwa 19 GB.

### Woher stammen die Stundenpreise?
Es sind Mediane der On-Demand-Preise aus GPU-Preisvergleichen vom Dezember 2026. Spot-, Reserved- und Hyperscaler-Tarife weichen stark ab; tragen Sie Ihren Preis ein.

### Passt LoRA-Feintuning auf eine Karte?
Meist ja. LoRA friert das Basismodell ein und trainiert kleine Adapter; ein 7B-Modell braucht so etwa 18 GB. Mit QLoRA passen auch größere Modelle.

### Wie genau ist die Token-Geschwindigkeit?
Sie ist eine theoretische Obergrenze ohne Rechen-, Netzwerk- und Software-Verluste. In der Praxis erreicht man für einen Nutzer meist 50–80 % davon.

### Welche GPU eignet sich für ein LLM in der Praxis?
Für kleine Modelle bis 8B in INT4 oder FP8 reicht oft eine Karte mit 16–24 GB VRAM (z. B. RTX 4090). Ein 70B-Modell benötigt in FP16 zwei H100 mit je 80 GB, während FP8 oder INT4 auf einer einzelnen 80-GB-Karte Platz finden — entscheidend sind Kontextlänge und gleichzeitige Nutzer.

### Wie stark treibt der KV-Cache den Speicherbedarf nach oben?
Jeder aktive Nutzer belegt einen eigenen KV-Cache, der linear mit Kontextlänge und Nutzerzahl wächst. Bei einem 70B-Modell mit 8.192 Token steigt der KV-Cache von 2,7 GB für einen Nutzer auf über 86 GB bei 32 parallelen Sitzungen.
