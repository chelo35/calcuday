---
title: Rentabilité panneaux solaires – calcul du retour sur investissement | CalcuDay
description: En combien d’années une installation photovoltaïque est-elle rentabilisée ? Gain net sur 25 ans, TRI, autoconsommation, revente du surplus et vieillissement des panneaux.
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

## tips | Conseils
- Faites tourner lave-linge, lave-vaisselle et ballon d’eau chaude en milieu de journée.
- Demandez au moins trois devis d’installateurs certifiés RGE et comparez le prix au watt.
- Prévoyez le remplacement de l’onduleur au bout de 10 à 15 ans dans le poste d’entretien.

## faq | Questions fréquentes
### Quel productible utiliser en France ?
De 1 000 kWh/kWc dans le Nord à 1 400 kWh/kWc sur le pourtour méditerranéen. L’outil européen PVGIS donne une valeur pour votre adresse.

### La vente totale est-elle plus rentable ?
Rarement aujourd’hui, car le tarif de rachat est bien inférieur au prix du kWh acheté. Pour la simuler, mettez l’autoconsommation à 0 %.

### Une batterie vaut-elle le coup ?
Elle augmente l’autoconsommation, mais son prix allonge souvent le retour. Testez-la en ajoutant son coût et en relevant la part autoconsommée.
