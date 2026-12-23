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

### Wann amortisiert sich eine PV-Anlage? Vergleich nach Eigenverbrauch (8 kWp, 12.000 €)
Gleiche Annahmen wie im Beispiel (**950 kWh/kWp**, Arbeitspreis **0,36 €/kWh**, Einspeisevergütung **7,8 Ct/kWh**, Betriebskosten **150 €/Jahr**, Strompreisanstieg **2 %/Jahr**, Degradation **0,5 %/Jahr**):

| Eigenverbrauch | Ersparnis Jahr 1 | Amortisationszeit | Nettogewinn (25 Jahre) | IRR / Jahr |
| --- | --- | --- | --- | --- |
| 25 % | 979 € | 11 J. 5 Mon. | 17.082 € | 7,8 % |
| 35 % | 1.193 € | 9 J. 6 Mon. | 23.517 € | 10,1 % |
| 50 % | 1.514 € | 7 J. 7 Mon. | 33.169 € | 13,3 % |
| 65 % | 1.836 € | 6 J. 3 Mon. | 42.822 € | 16,2 % |
| 80 % | 2.157 € | 5 J. 5 Mon. | 52.474 € | 19,1 % |

### Passende Energie- und Kostenrechner
- Laden Sie ein E-Auto über die Wallbox mit eigenem Solarstrom? Vergleichen Sie im [Elektroauto-vs-Benziner-Kostenrechner](/de/elektroauto-vs-benziner-kostenrechner/).
- Prüfen Sie die größten Stromfresser im Haushalt mit dem [Stromverbrauch-Rechner für Geräte](/de/stromverbrauch-rechner-geraete/).
- Planen Sie Kühlung oder Heizlast? Nutzen Sie den [Klimaanlage-BTU- und Heizlastrechner](/de/klimaanlage-btu-heizlast-rechner/).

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

### Wie beeinflusst der Eigenverbrauch die Rendite einer PV-Anlage?
Jede selbst genutzte Kilowattstunde spart den vollen Strompreis (z. B. **0,36 €/kWh**), während jede eingespeiste nur die Vergütung (ca. **7,8 Cent**) bringt. Daher verkürzt ein höherer Eigenverbrauch die Amortisationszeit am stärksten.

### Wie wirkt sich die Alterung der Solarmodule auf den Ertrag aus?
Der Rechner simuliert jedes Jahr getrennt und zieht die jährliche Degradation (Standardwert **0,5 % pro Jahr**) vom Ertrag ab, damit die 25-Jahres-Prognose realistisch bleibt.

### Wann amortisiert sich eine PV-Anlage in Deutschland?
Ohne Speicher liegt die Amortisation im 8-kWp-Beispiel bei **35 % Eigenverbrauch** bei rund **9 Jahren und 6 Monaten**. Mit Wärmepumpe oder Wallbox (50–65 % Eigenverbrauch) verkürzt sie sich auf **6 bis 8 Jahre**.

### Wie lautet die Formel für die Amortisation einer PV-Anlage?
Die Amortisation ist das Jahr, in dem die kumulierte Jahresersparnis (**Eigenverbrauch × Strompreis + Einspeisung × Vergütung − Betriebskosten**) die Netto-Investition übersteigt. Im Gegensatz zu einer einfachen Excel-Tabelle berücksichtigt das Tool Strompreisanstieg, Degradation und IRR automatisch.
