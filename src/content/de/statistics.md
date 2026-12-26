---
title: Standardabweichung & Konfidenzintervall berechnen | CalcuDay
description: Berechnen Sie Standardabweichung, Mittelwert und Konfidenzintervall (90 %, 95 %, 99 %). Einfach Werte einfügen und alle Kennzahlen sowie Diagramme erhalten.
h1: Standardabweichung und Konfidenzintervall
lead: Zwei Kurse können denselben Notenschnitt haben und trotzdem völlig verschieden aussehen. Fügen Sie Ihre Messwerte ein und sehen Sie, wie stark sie streuen und wie genau sie den wahren Mittelwert eingrenzen.
---
## how | So funktioniert's
1. Werte in das Feld kopieren oder tippen. Getrennt wird mit Leerzeichen, Zeilenumbruch oder Semikolon; eine Spalte aus Excel lässt sich direkt einfügen.
2. Festlegen, ob es sich um eine Stichprobe handelt (der Normalfall) oder um die vollständige Grundgesamtheit.
3. Konfidenzniveau wählen. Die Karten zeigen Mittelwert, Streuung, Intervall und Median, darunter folgen Punktdiagramm, Histogramm und alle Kennzahlen.

## formula | Formeln
Für das Intervall wird die t-Verteilung nach Student verwendet:

```
Mittelwert       x̄ = Σx ÷ n
Stichproben-SD   s = √( Σ(x − x̄)² ÷ (n − 1) )
SD Grundgesamt.  σ = √( Σ(x − x̄)² ÷ n )
Standardfehler   SE = s ÷ √n
Intervall        x̄ ± t(1 − α/2; n − 1) × SE
```

Quartile werden linear zwischen den sortierten Werten interpoliert, wie bei QUARTILE.INKL in Excel.

## example | Beispiel: zwölf Punktzahlen einer Klausur
Eingegeben werden **72, 85, 90, 66, 78, 88, 95, 70, 81, 84, 77, 92** Punkte. Der Mittelwert liegt bei **81,5**, der Median bei **82,5**.

Die Stichproben-Standardabweichung beträgt **9,15** Punkte, der Standardfehler 2,64. Bei 11 Freiheitsgraden ist t = 2,201, das ergibt eine Fehlerspanne von **± 5,81** und ein 95-%-Intervall von **75,7 bis 87,3** Punkten.

Mit 99 % wird es breiter (73,3 bis 89,7), mit 90 % schmaler (76,8 bis 86,2). Ausreißer gibt es keine.

### Konfidenzintervalle im Vergleich (n = 12, x̄ = 81,5, s = 9,15, SE = 2,64)
| Konfidenzniveau | t-Wert (df = 11) | Fehlerspanne (±) | Untergrenze | Obergrenze |
| --- | --- | --- | --- | --- |
| 90 % | 1,796 | ± 4,74 | 76,8 | 86,2 |
| 95 % | 2,201 | ± 5,81 | 75,7 | 87,3 |
| 99 % | 3,106 | ± 8,20 | 73,3 | 89,7 |

## tips | Tipps
- Die Stichproben-Variante ist fast immer richtig. Die Division durch n − 1 gleicht aus, dass der Mittelwert aus denselben Daten geschätzt wurde.
- Für eine halb so große Fehlerspanne braucht es etwa viermal so viele Werte.
- Zieht ein einzelner Extremwert den Mittelwert weg, berichten Sie besser Median und Quartilsabstand.
- Wenn Sie stattdessen gewichtete Modulnoten und Ihre Zielnote für die Abschlussprüfung berechnen möchten, nutzen Sie den [Notendurchschnitt- und Klausurnoten-Rechner](/de/notendurchschnitt-klausur-rechner/).

## faq | Häufige Fragen
### Was bedeutet ein 95-%-Konfidenzintervall?
Bei vielen Wiederholungen der Stichprobe würden rund 95 % der so berechneten Intervalle den wahren Mittelwert enthalten.

### Warum t statt 1,96?
Die wahre Streuung ist unbekannt und wird geschätzt. Die t-Verteilung berücksichtigt das; ab etwa 30 Werten liegt sie nahe bei 1,96.

### Kann ich Dezimalkommas verwenden?
Ja, „1,5“ wird als 1,5 gelesen. Trennen Sie die Werte dann mit Leerzeichen oder Semikolon.

### Wann nehme ich die Standardabweichung der Grundgesamtheit?
Nur wenn Ihre Daten wirklich alle Fälle enthalten, etwa die Noten aller 25 Schüler einer Klasse, über die Sie eine Aussage treffen. Wollen Sie auf andere Klassen schließen, bleibt es eine Stichprobe.

### Wie hängen Standardfehler und Konfidenzintervall zusammen?
Der Standardfehler (s ÷ √n) misst, wie stark der geschätzte Mittelwert zwischen verschiedenen Stichproben schwanken würde. Multipliziert mit dem passenden t-Wert ergibt er die Fehlerspanne rund um den Mittelwert — je größer die Stichprobe, desto schmaler wird das Intervall.

### Wie werden die Quartile im Rechner bestimmt?
Die sortierte Datenreihe wird linear interpoliert, genau wie bei der Funktion QUARTILE.INKL in Excel. So erhalten Sie auch bei gerader oder ungerader Anzahl von Messwerten konsistente Werte für das 25.-, 50.- (Median) und 75.-Perzentil.
