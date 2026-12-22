---
title: Photovoltaik-Rechner: Amortisation & Rendite | CalcuDay
description: Amortisationszeit Ihrer PV-Anlage online berechnen: 25-Jahres-Gewinn & IRR mit Eigenverbrauch, Speicher, Einspeisevergütung und Strompreisanstieg.
h1: Photovoltaik-Rechner: Amortisation und Rendite
lead: Eine Solaranlage auf dem Dach ist eine Investition über Jahrzehnte. Der Rechner zeigt, ab welchem Jahr sie Geld verdient und wie stark der Eigenverbrauch das Ergebnis beeinflusst.
---
## how | Bedienung in drei Schritten
1. Geben Sie die Anlagengröße in kWp und den Angebotspreis inklusive Montage ein. Zuschüsse von Land oder Kommune tragen Sie als Prozentsatz ein.
2. Ergänzen Sie den Jahresertrag je kWp für Ihren Standort, Ihren Strompreis, die Einspeisevergütung und den geschätzten Eigenverbrauchsanteil.
3. Lesen Sie die Amortisation ab. In der Cashflow-Kurve ist das der Punkt, an dem die Linie die Nulllinie kreuzt. Die Tabelle zeigt Ertrag und Ersparnis für jedes einzelne Jahr.

## formula | So rechnet das Tool
Jedes Betriebsjahr wird getrennt simuliert, damit Alterung und Preisentwicklung korrekt einfließen:

```
Ertrag(j)     = kWp × Ertrag je kWp × (1 − Degradation)^(j−1)
Ersparnis(j)  = (Ertrag × Eigenverbrauch × Strompreis
               + Ertrag × Einspeiseanteil × Vergütung
               − Betriebskosten) × (1 + Preisanstieg)^(j−1)
Cashflow      = −Netto-Investition + Σ Ersparnis
IRR           = Zinssatz, bei dem der Kapitalwert null ist
```

Jede selbst genutzte Kilowattstunde spart den vollen Arbeitspreis, jede eingespeiste bringt nur die Vergütung von rund 8 Cent. Darum entscheidet der Eigenverbrauch über die Rendite.

## example | Beispiel: 8 kWp in Süddeutschland
Eine **8-kWp-Anlage** kostet **12.000 €**. Bei **950 kWh je kWp** erzeugt sie im ersten Jahr **7.600 kWh**. Davon verbraucht der Haushalt 35 % selbst und spart 0,36 € je kWh, der Rest wird für 7,8 Cent eingespeist. Abzüglich 150 € für Versicherung und Wartung bleiben **1.193 €** im ersten Jahr.

Mit 2 % Strompreisanstieg und 0,5 % Leistungsverlust pro Jahr hat sich die Anlage nach **9 Jahren und 6 Monaten** amortisiert. Nach 25 Jahren steht ein Nettogewinn von **23.517 €**, das entspricht einer Gesamtrendite von 196 % und einem IRR von **10,1 % pro Jahr**.

Steigt der Eigenverbrauch durch Wärmepumpe oder Wallbox auf 55 %, sinkt die Amortisation auf rund 7 Jahre.

## tips | Tipps für eine kürzere Amortisation
- Holen Sie mindestens drei Angebote ein und vergleichen Sie den Preis pro kWp.
- Planen Sie einen Wechselrichtertausch nach etwa 15 Jahren ein, zum Beispiel über höhere Betriebskosten.
- Ein Speicher erhöht den Eigenverbrauch, verlängert aber meist die Amortisation. Rechnen Sie beides durch.

## faq | Häufige Fragen
### Welcher Ertrag ist in Deutschland realistisch?
Zwischen 850 kWh im Norden und 1.100 kWh je kWp im Süden. Das PVGIS-Tool der EU liefert einen Wert für Ihre Adresse.

### Fällt Mehrwertsteuer an?
Für private Anlagen bis 30 kWp gilt seit 2023 der Nullsteuersatz. Geben Sie also den Bruttopreis ohne MwSt. ein.

### Was passiert nach 20 Jahren Einspeisevergütung?
Danach gilt ein niedrigerer Marktwert. Wer vorsichtig rechnet, setzt die Vergütung von Anfang an etwas niedriger an.

### Lohnt sich ein Stromspeicher für die Amortisation der PV-Anlage?
Ein Speicher hebt den Eigenverbrauch deutlich, erhöht aber die Anschaffungskosten. Tragen Sie die Mehrkosten beim Kaufpreis und den höheren Eigenverbrauchsanteil ein, um beide Varianten direkt zu vergleichen.
