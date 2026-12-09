---
title: Sparziel-Rechner – Welche Sparrate brauche ich pro Monat? | CalcuDay
description: Berechnen Sie die monatliche Sparrate für ein Sparziel bis zu einem Datum, mit vorhandenem Guthaben, Zinsen, Inflation und jährlich steigender Rate, inklusive Sparplan pro Jahr.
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

## tips | Tipps
- Für Ziele unter drei Jahren eignen sich Tagesgeld oder Festgeld. Ein Aktienfonds kann genau im falschen Jahr 20 % im Minus stehen.
- Richten Sie einen Dauerauftrag zum Gehaltseingang ein. Einzahlung am Monatsanfang bringt einen Monat mehr Zinsen.
- Zinsen über dem Sparerpauschbetrag von 1.000 € (2.000 € bei Paaren) sind steuerpflichtig. Geben Sie dann die Rendite nach Abgeltungsteuer ein.

## faq | Häufige Fragen
### Soll ich die Inflation berücksichtigen?
Ja, wenn das Ziel ein Preis ist, der steigt, etwa ein Auto. Nein, wenn es ein fester Betrag ist.

### Welche Rendite ist realistisch?
Für kurze Ziele der aktuelle Tagesgeldzins. Für zehn Jahre und mehr der langfristige Schnitt eines gemischten Depots nach Kosten.

### Was ist eine dynamische Sparrate?
Die Rate steigt jedes Jahr um einen festen Prozentsatz, zum Beispiel mit dem Gehalt. So startet sie niedriger.

### Gilt das auch für einen ETF-Sparplan?
Ja, rechnerisch ist es dasselbe. Bei Aktien schwankt die Rendite stark, deshalb lohnt sich ein vorsichtiger Wert und ein Puffer, falls das Ziel einen festen Termin hat.
