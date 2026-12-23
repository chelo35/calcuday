---
title: Ohmsches Gesetz Rechner Online: URI & Watt | CalcuDay
description: Spannung (V), Strom (A), Widerstand (Ω) und Leistung (W) nach dem ohmschen Gesetz online berechnen. Zwei Werte eingeben – sofort alle 12 Formeln.
h1: Ohmsches Gesetz, Leistung & Widerstand berechnen
lead: Vier Größen, zwei Gleichungen: Geben Sie zwei Werte vor und der Rechner liefert den Rest. Dazu sehen Sie, wie viel Strom dieselbe Leistung bei anderen Spannungen bräuchte.
---
## how | Anleitung
1. Füllen Sie genau zwei Felder aus, zum Beispiel Spannung und Widerstand. Die anderen beiden bleiben leer.
2. Lesen Sie die vier Ergebniskarten. Ihre Eingaben sind als „Ihr Wert“ markiert, berechnete Größen zeigen die verwendete Formel.
3. Die Schaltskizze, das Spannungsdiagramm und das Formelrad unten helfen beim Nachrechnen von Hand.

## formula | Die Grundgleichungen
Alles lässt sich aus zwei Beziehungen ableiten:

```
Ohmsches Gesetz   U = R × I
Leistung          P = U × I
kombiniert        P = I² × R = U² ÷ R
                  I = √(P ÷ R)     U = √(P × R)
```

Einheiten: Volt (V), Ampere (A), Ohm (Ω) und Watt (W). Kleine und große Werte erscheinen automatisch mit Vorsatz, also 20 mA statt 0,02 A oder 4,7 kΩ statt 4.700 Ω.

## example | Beispiel: Heizwiderstand an 12 V
Ein Heizelement mit **6 Ω** hängt an einer **12-V-Batterie**. Es fließen 12 ÷ 6 = **2 A**, die Leistung beträgt 12² ÷ 6 = **24 W**, die vollständig in Wärme umgesetzt werden.

Dieselben 24 W würden bei **5 V** schon 4,8 A erfordern, bei 230 V nur gut 100 mA. Höhere Spannung bedeutet also dünnere Leitungen bei gleicher Leistung.

Zweites Beispiel: Ein Wasserkocher mit **2.000 W** an **230 V** zieht **8,7 A**; sein Heizdraht hat im Betrieb etwa **26,5 Ω**.

### Typische Ohmsches-Gesetz-Rechnungen im Überblick
Die Tabelle zeigt praxisnahe Werte für Spannung (U), Strom (I), Widerstand (R) und Leistung (P) bei 5 V, 12 V, 24 V und 230 V:

| Anwendung | Spannung (U) | Strom (I) | Widerstand (R) | Leistung (P) |
| --- | --- | --- | --- | --- |
| USB-Ladegerät | 5 V | 2,00 A | 2,5 Ω | 10 W |
| 12-V-Heizwiderstand | 12 V | 2,00 A | 6,0 Ω | 24 W |
| 12-V-Autolampe (H7) | 12 V | 4,58 A | 2,6 Ω | 55 W |
| 24-V-Steuerkreis | 24 V | 0,50 A | 48,0 Ω | 12 W |
| LED-Lampe (Haushalt) | 230 V | 0,04 A | 5.287 Ω | 10 W |
| Wasserkocher | 230 V | 8,70 A | 26,5 Ω | 2.000 W |

## tips | Tipps
- Widerstände ändern sich mit der Temperatur. Eine kalte Glühwendel misst nur einen Bruchteil ihres Betriebswerts.
- Wählen Sie Widerstände mit mindestens doppelter Belastbarkeit gegenüber der berechneten Leistung.
- Bei LEDs ziehen Sie zuerst die Durchlassspannung ab und berechnen den Vorwiderstand aus der Restspannung.
- Für die passende Leitungsdicke bei hohen Strömen hilft der [Kabelquerschnitt- und Spannungsfall-Rechner](/de/kabelquerschnitt-spannungsfall-rechner/).
- Wenn Sie stattdessen die laufenden Stromkosten eines Geräts in kWh und Euro ermitteln möchten, nutzen Sie den [Stromverbrauch-Rechner](/de/stromverbrauch-rechner-geraete/).

## faq | Häufige Fragen
### Gilt das ohmsche Gesetz auch bei Wechselstrom?
Für rein ohmsche Lasten wie Heizungen ja. Bei Motoren und Netzteilen kommen Blindwiderstand und Leistungsfaktor hinzu.

### Warum genau zwei Werte?
Zwei Größen beschreiben den Stromkreis vollständig. Ein dritter Wert wäre entweder doppelt oder widersprüchlich.

### Was ist das Formelrad?
Eine Übersicht aller zwölf Umstellungen von U, I, R und P. Sie finden sie als Tabelle unter den Diagrammen.

### Wie berechne ich Watt (Leistung) mit dem ohmschen Gesetz?
Die elektrische Leistung P in Watt ergibt sich aus Spannung mal Strom (P = U × I). Kennen Sie den Widerstand R, gelten ebenso P = I² × R oder P = U² ÷ R.

### Wie hängen Spannung, Strom und Widerstand zusammen?
Bei festem Widerstand wächst die Stromstärke proportional zur Spannung (I = U ÷ R): Verdoppeln Sie die Spannung, verdoppelt sich der Strom. Umgekehrt sinkt der Strom auf die Hälfte, wenn Sie bei gleicher Spannung den Widerstand verdoppeln.

### Was passiert mit dem Strom, wenn sich die Spannung bei gleicher Leistung ändert?
Da P = U × I gilt, sinkt der benötigte Strom, sobald die Spannung steigt. Für **24 W** fließen bei 5 V noch **4,8 A**, bei 12 V nur **2,0 A** und an 230 V rund **0,10 A**. Deshalb lassen sich hohe Leistungen bei höherer Spannung über deutlich dünnere Leitungen übertragen.

### Wie berechnet man den Vorwiderstand für eine LED?
Ziehen Sie die Durchlassspannung der LED von der Versorgungsspannung ab und teilen Sie die Restspannung durch den gewünschten Strom. Beispiel: Eine rote LED (2 V, 20 mA = 0,02 A) an 5 V benötigt (5 − 2) ÷ 0,02 = **150 Ω**. Die Verlustleistung am Widerstand beträgt 3 V × 0,02 A = **0,06 W** – ein Standard-0,25-W-Widerstand reicht aus.

### Wie funktioniert die Leistungsberechnung nach dem ohmschen Gesetz an 230 V?
Bei rein ohmschen Haushaltsgeräten wie Heizlüftern oder Wasserkochern teilen Sie die Leistung in Watt durch 230 V, um den Betriebsstrom zu erhalten (I = P ÷ U). Ein 2.000-W-Wasserkocher zieht somit 2.000 ÷ 230 ≈ **8,7 A** und besitzt im warmen Betrieb etwa **26,5 Ω** Widerstand.
