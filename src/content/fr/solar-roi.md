---
title: Rentabilité des panneaux solaires | CalcuDay
description: Simulez le rendement de vos panneaux photovoltaïques. Calculez le retour sur investissement, le TRI et l’impact de l’autoconsommation sur vos gains.
h1: Calculateur de rentabilité des panneaux solaires
lead: Des panneaux sur le toit, c’est un placement sur vingt-cinq ans. Voyez l’année où l’installation devient rentable et l’effet de l’autoconsommation sur votre gain.
---
## how | Comment l’utiliser
1. Saisissez la puissance en kWc, le prix TTC posé figurant sur le devis et, le cas échéant, la prime à l’autoconsommation en pourcentage du prix.
2. Ajoutez la production annuelle par kWc de votre région, votre prix du kWh, le tarif de rachat du surplus et la part que vous consommez vous-même.
3. Lisez le délai de retour sur investissement. Sur la courbe de trésorerie, c’est l’endroit où la ligne passe au-dessus de zéro. Le tableau détaille chaque année.

## formula | Principe du calcul
Chaque année est simulée pour intégrer la baisse de rendement et l’évolution des prix :

```
production(a) = kWc × productible × (1 − perte)^(a−1)
gain(a)       = (production × autoconso × prix du kWh
               + production × surplus × tarif de rachat
               − entretien) × (1 + hausse)^(a−1)
trésorerie    = −investissement net + Σ gains
TRI           = taux qui annule la valeur actuelle des flux
```

Un kWh autoconsommé vaut le prix complet du kWh acheté, un kWh revendu seulement le tarif d’achat de quelques centimes. L’autoconsommation pèse donc lourd dans le résultat.

## example | Exemple : 6 kWc dans le Centre
Une installation de **6 kWc** coûte **12 000 €**. Avec **1 150 kWh par kWc**, elle produit **6 900 kWh** la première année. Le foyer en consomme 40 % à 0,25 € et revend le reste à 0,04 €. Après 150 € d’entretien, le gain atteint **705,60 €** la première année.

Avec une hausse de l’électricité de 3 % par an et 0,5 % de perte de rendement, l’installation est rentabilisée en **14 ans et 5 mois**. Au bout de 25 ans, le gain net est d’environ **11 700 €**, soit 97,5 % de rendement total et un **TRI de 5,4 %**.

En passant à 60 % d’autoconsommation, par exemple avec un chauffe-eau piloté, le retour tombe à environ 10 ans et 9 mois.

### Impact de l’autoconsommation (6 kWc, 12 000 €, 6 900 kWh/an)
| Autoconsommation | Gain année 1 | Retour sur investissement | Gain net (25 ans) | TRI |
| --- | --- | --- | --- | --- |
| 30 % | 560,70 € | 17 ans et 7 mois | 6 760 € | 3,4 % |
| 40 % | 705,60 € | 14 ans et 5 mois | 11 700 € | 5,4 % |
| 60 % | 995,40 € | 10 ans et 9 mois | 21 579 € | 8,9 % |
| 80 % | 1 285,20 € | 8 ans et 6 mois | 31 459 € | 12,0 % |

## tips | Conseils
- Faites tourner lave-linge, lave-vaisselle et ballon d’eau chaude en milieu de journée.
- Demandez au moins trois devis d’installateurs certifiés RGE et comparez le prix au watt.
- Prévoyez le remplacement de l’onduleur au bout de 10 à 15 ans dans le poste d’entretien.
- Pour mieux répartir vos charges en journée, analysez vos postes avec le [calculateur de consommation électrique des appareils](/fr/calculateur-consommation-electrique-appareils/). Pour dimensionner la liaison électrique ou coupler vos panneaux à une recharge à domicile, consultez le [calcul de section de câble et chute de tension](/fr/calcul-section-cable-chute-tension/) et le comparatif [voiture électrique vs essence](/fr/calculateur-voiture-electrique-vs-essence/).

## faq | Questions fréquentes
### Quel productible utiliser en France ?
De 1 000 kWh/kWc dans le Nord à 1 400 kWh/kWc sur le pourtour méditerranéen. L’outil européen PVGIS donne une valeur pour votre adresse.

### La vente totale est-elle plus rentable ?
Rarement aujourd’hui, car le tarif de rachat est bien inférieur au prix du kWh acheté. Pour la simuler, mettez l’autoconsommation à 0 %.

### Une batterie vaut-elle le coup ?
Elle augmente l’autoconsommation, mais son prix allonge souvent le retour. Testez-la en ajoutant son coût et en relevant la part autoconsommée.

### Comment augmenter concrètement la rentabilité de ses panneaux photovoltaïques ?
Le levier le plus efficace consiste à consommer un maximum de votre production au moment où elle arrive : programmation du ballon d’eau chaude, du lave-linge, du lave-vaisselle ou d’une borne de recharge vers midi. Passer de 40 % à 60 % d’autoconsommation fait gagner près de 4 ans sur le délai de retour.

### Quel entretien faut-il prévoir sur 25 ans ?
En plus du nettoyage ponctuel des panneaux et de l’assurance, anticipez le remplacement de l’onduleur central entre la 10e et la 15e année. Intégrer un budget annuel lissé dans le simulateur évite de surestimer le gain net et le taux de rendement interne.
