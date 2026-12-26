---
title: Sparziel-Rechner mit ETF-Sparplan-Option | CalcuDay
description: Finden Sie die passende Sparrate für Ihr Ziel. Berücksichtigt werden Startguthaben, Zinsen, Inflation sowie eine dynamische Anpassung der Sparrate.
h1: Sparziel-Rechner
lead: Eigenkapital für die Wohnung, ein Auto, ein Sabbatjahr: Ziel und Termin eingeben, der Rechner nennt die nötige Monatsrate und zeigt, wie viel davon die Zinsen übernehmen.
---
## how | So nutzen Sie den Rechner
1. Tragen Sie Sparziel, bereits gespartes Geld und die Zeit bis zum Termin in Jahren ein. Auch 2,5 Jahre sind möglich.
2. Wählen Sie eine realistische Rendite. Tagesgeld, Anleihen und ein Aktien-ETF unterscheiden sich stark, vor allem bei kurzen Zeiträumen.
3. Soll das Ziel seine Kaufkraft behalten, stellen Sie „in heutiger Kaufkraft“ ein und geben die Inflation an. Unter „Sparrate“ lässt sich eine jährliche Erhöhung (Dynamik) und der Einzahlungszeitpunkt festlegen.

## formula | Das Rechenmodell
```
Monatszins i    = (1 + Jahresrendite)^(1/12) − 1
Ziel am Termin  = Ziel × (1 + Inflation)^Jahre    (nur bei heutiger Kaufkraft)
Fehlbetrag      = Ziel am Termin − Guthaben × (1 + i)^n
Sparrate        = Fehlbetrag ÷ Σ (1 + Dynamik)^Jahr(t) × (1 + i)^(n − t)
```
Jede Einzahlung verzinst sich für die verbleibenden Monate, eine Dynamik erhöht spätere Raten.

## example | Rechenbeispiel: 30.000 € in fünf Jahren
Mit **3.000 €** Startguthaben und **3 %** Rendite sind **410,68 € pro Monat** nötig, etwa 95 € pro Woche.

Eingezahlt werden 24.641 € plus Startguthaben, die Zinsen steuern **2.359 €** bei, knapp 8 % des Endbetrags. Ganz ohne Zinsen müssten Sie **450 €** im Monat zurücklegen.

### Vergleich nach Rendite (30.000 € Ziel, 3.000 € Start, 5 Jahre)
| Jährliche Rendite | Nötige Monatsrate | Eigene Einzahlungen | Zinsanteil |
| --- | --- | --- | --- |
| 0 % (Girokonto) | 450,00 € | 27.000 € | 0 € |
| 3 % (Tages-/Festgeld) | 410,68 € | 24.641 € | 2.359 € |
| 5 % (Mischdepot) | 385,93 € | 23.156 € | 3.844 € |
| 7 % (Aktien-ETF) | 362,27 € | 21.736 € | 5.264 € |

## tips | Tipps
- Für Ziele unter drei Jahren eignen sich Tagesgeld oder Festgeld. Ein Aktienfonds kann genau im falschen Jahr 20 % im Minus stehen.
- Richten Sie einen Dauerauftrag zum Gehaltseingang ein. Einzahlung am Monatsanfang bringt einen Monat mehr Zinsen.
- Zinsen über dem Sparerpauschbetrag von 1.000 € (2.000 € bei Paaren) sind steuerpflichtig. Geben Sie dann die Rendite nach Abgeltungsteuer ein.
- Für das Wachstum ohne festes Endziel nutzen Sie den [Zinseszinsrechner](/de/zinseszinsrechner/) und für die Kaufkraft den [Inflationsrechner](/de/inflationsrechner/). Wenn noch hochverzinste Kredite laufen, prüfen Sie zuerst den [Schulden-tilgen-Rechner](/de/schulden-tilgen-rechner/).

## faq | Häufige Fragen
### Soll ich die Inflation berücksichtigen?
Ja, wenn das Ziel ein Preis ist, der steigt, etwa ein Auto. Nein, wenn es ein fester Betrag ist.

### Welche Rendite ist realistisch?
Für kurze Ziele der aktuelle Tagesgeldzins. Für zehn Jahre und mehr der langfristige Schnitt eines gemischten Depots nach Kosten.

### Was ist eine dynamische Sparrate?
Die Rate steigt jedes Jahr um einen festen Prozentsatz, zum Beispiel mit dem Gehalt. So startet sie niedriger.

### Gilt das auch für einen ETF-Sparplan?
Ja, rechnerisch ist es dasselbe. Bei Aktien schwankt die Rendite stark, deshalb lohnt sich ein vorsichtiger Wert und ein Puffer, falls das Ziel einen festen Termin hat.

### Was passiert mit Zinsen über dem Sparerpauschbetrag?
In Deutschland bleiben Kapitalerträge bis 1.000 € pro Jahr (2.000 € bei zusammenveranlagten Paaren) steuerfrei. Alles darüber unterliegt der Abgeltungsteuer von 25 % zuzüglich Solidaritätszuschlag und gegebenenfalls Kirchensteuer — tragen Sie in diesem Fall die Nettorendite nach Steuern ein.

### Wie verkürzt ein höheres Startguthaben meine Sparrate?
Das Startguthaben verzinst sich über die gesamte Laufzeit und reduziert dadurch den fehlenden Restbetrag deutlich. Wer beim 30.000-€-Ziel bereits 3.000 € mitbringt, spart nicht nur diesen Betrag selbst, sondern bei 3 % Rendite über fünf Jahre zusätzlich knapp 480 € an Zinsen darauf.
