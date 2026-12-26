---
title: Treppenrechner – Stufen & Steigung | CalcuDay
description: Treppen online berechnen: Ermitteln Sie Stufenhöhe, Auftritt nach Schrittmaßregel, Neigungswinkel und Lauflänge basierend auf der Geschosshöhe.
h1: Treppenrechner: Stufen, Auftritt und Winkel
lead: Eine bequeme Treppe hat gleich hohe Stufen, einen Auftritt passend zur Schrittlänge und einen Winkel zwischen 30 und 37 Grad. Starten Sie mit der Geschosshöhe, den Rest legt der Rechner aus.
---
## how | Bedienung
1. Messen Sie die Geschosshöhe von Fertigfußboden zu Fertigfußboden und geben Sie die maximale Steigung ein, die Sie zulassen wollen.
2. Lassen Sie den Auftritt leer, dann wird er aus der Schrittmaßregel 2s + a = 63 cm berechnet. Oder tragen Sie einen festen Auftritt ein.
3. Lesen Sie Stufenzahl, Winkel und Lauflänge ab, prüfen Sie die Seitenansicht und vergleichen Sie in der Tabelle andere Stufenzahlen.

## formula | Berechnung
Alle Steigungen müssen gleich hoch sein, deshalb wird die Anzahl zuerst aufgerundet:

```
Steigungen   n = ⌈Geschosshöhe ÷ max. Steigung⌉
Steigung     s = Geschosshöhe ÷ n
Auftritt     a = 63 cm − 2 × s        (wenn leer)
Auftritte    = n − 1
Lauflänge    = (n − 1) × a
Winkel       = arctan(s ÷ a)
Wange        ≈ √(Höhe² + Lauflänge²)
```

Die Schrittmaßregel nach DIN 18065 bildet die menschliche Schrittlänge nach. Werte zwischen 59 und 65 cm gelten als gut begehbar.

## example | Beispiel: 2,80 m Geschosshöhe
Bei **280 cm** Höhe und höchstens **18 cm** Steigung ergeben sich **16 Steigungen** zu je **17,5 cm**. Die Schrittmaßregel liefert einen Auftritt von **28 cm**, es gibt 15 Auftritte.

Der Winkel beträgt **32,0°**, die Treppe ist bequem. Sie braucht **4,20 m** Lauflänge, die Wange ist etwa **5,05 m** lang.

Mit nur 15 Steigungen wären es 18,7 cm Steigung, 25,7 cm Auftritt und 36°: Platz gespart, aber spürbar steiler.

### Stufenalternativen bei 280 cm Geschosshöhe (Schrittmaßregel 2s + a = 63 cm)
| Steigungen | Steigung (s) | Auftritt (a) | Lauflänge | Winkel | Wangenlänge | Bewertung |
| --- | --- | --- | --- | --- | --- | --- |
| 15 | 18,7 cm | 25,7 cm | 3,59 m | 36,0° | 4,56 m | Platzsparend, steiler |
| 16 | 17,5 cm | 28,0 cm | 4,20 m | 32,0° | 5,05 m | Optimal & bequem |
| 17 | 16,5 cm | 30,1 cm | 4,81 m | 28,7° | 5,57 m | Sehr flach, viel Platz |
| 18 | 15,6 cm | 31,9 cm | 5,42 m | 26,0° | 6,10 m | Außen-/Gartentreppe |

## tips | Praxistipps
- Rechnen Sie Bodenaufbauten wie Estrich und Parkett in die Geschosshöhe ein, sonst wird die erste oder letzte Stufe zu hoch.
- Planen Sie mindestens 2 m lichte Durchgangshöhe über der gesamten Lauflinie ein.
- Eine Treppe darf innerhalb eines Laufs nur um wenige Millimeter in der Steigung abweichen.
- Für eine gegossene Außentreppe berechnen Sie das Material im [Betonrechner für m³ und Säcke](/de/beton-rechner-saecke/). Zum Umrechnen von Winkeln und Neigungen helfen der [Gefällerechner für Grad und Prozent](/de/gefaelle-rechner-grad-prozent/) sowie der [Rechner für Dachneigung und Dachfläche](/de/dachneigung-dachflaeche-rechner/).

## faq | Häufige Fragen
### Welche Steigung ist in Wohngebäuden erlaubt?
Nach DIN 18065 höchstens 20 cm bei mindestens 23 cm Auftritt für notwendige Treppen in Wohngebäuden mit bis zu zwei Wohnungen.

### Warum gibt es einen Auftritt weniger als Steigungen?
Die oberste Stufe ist der Fußboden des oberen Geschosses.

### Ab welchem Winkel ist eine Treppe zu steil?
Über etwa 40° fühlt sie sich leiterartig an. Raumspartreppen folgen eigenen Regeln.

### Wie lautet die Schrittmaßregel für eine bequeme Treppe?
Die bewährte Schrittmaßregel lautet 2 × Steigungshöhe (s) + Auftrittstiefe (a) = 63 cm, mit einem komfortablen Bereich zwischen 59 und 65 cm. Bei 17,5 cm Steigung ergibt sich daraus genau der ideale Auftritt von 28,0 cm.

### Was muss ich beim Messen der Geschosshöhe beachten?
Messen Sie immer von Oberkante Fertigfußboden des unteren Geschosses bis Oberkante Fertigfußboden des oberen Geschosses. Wer nur im Rohbau misst und Estrich sowie Bodenbelag vergisst, riskiert eine abweichende erste oder letzte Stufe.
