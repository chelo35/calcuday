---
title: Calcul loi d'Ohm et puissance électrique | CalcuDay
description: Calculez tension, intensité, résistance et puissance. Obtenez les résultats en mA, kΩ ou MW avec les 12 formules de la loi d'Ohm et un schéma de circuit.
h1: Calculateur de loi d'Ohm et puissance
lead: Quatre grandeurs, deux équations. Donnez deux valeurs, le calculateur trouve les autres et montre le courant nécessaire pour la même puissance sous d’autres tensions.
---
## how | Comment l’utiliser
1. Remplissez exactement deux champs, par exemple la tension et la résistance, et laissez les deux autres vides.
2. Lisez les quatre cartes de résultat : vos saisies sont marquées « votre valeur », les grandeurs calculées affichent la formule utilisée.
3. Le schéma, le graphique en fonction de la tension et la roue des formules permettent de refaire le calcul à la main.

## formula | Les relations de base
Tout découle de deux lois :

```
loi d’Ohm      U = R × I
puissance      P = U × I
combinées      P = R × I² = U² ÷ R
               I = √(P ÷ R)     U = √(P × R)
```

Unités : volt (V), ampère (A), ohm (Ω) et watt (W). Les très petites ou très grandes valeurs passent automatiquement en mA, kΩ ou MW pour rester lisibles.

## example | Exemple : une résistance chauffante en 12 V
Une résistance de **6 Ω** est branchée sur une batterie de **12 V**. Le courant vaut 12 ÷ 6 = **2 A** et la puissance 12² ÷ 6 = **24 W**, entièrement transformés en chaleur.

Pour obtenir ces mêmes 24 W sous **5 V**, il faudrait 4,8 A ; sous 230 V, à peine 104 mA. Une tension plus haute permet donc des câbles plus fins.

Autre cas : une bouilloire de **2 000 W** sur le **230 V** absorbe **8,7 A**, et son élément chauffant présente environ **26,5 Ω** à chaud.

### Comparatif rapide de courant et résistance
| Cas pratique | Tension (U) | Puissance (P) | Intensité (I) | Résistance (R) |
| --- | --- | --- | --- | --- |
| USB (5 V, 24 W) | 5 V | 24 W | 4,80 A | 1,0 Ω |
| Batterie 12 V (24 W) | 12 V | 24 W | 2,00 A | 6,0 Ω |
| Système 24 V (24 W) | 24 V | 24 W | 1,00 A | 24,0 Ω |
| Secteur 230 V (24 W) | 230 V | 24 W | 104 mA | 2 204,2 Ω |
| Bouilloire (230 V, 2 000 W) | 230 V | 2 000 W | 8,70 A | 26,5 Ω |

## tips | Conseils
- La résistance varie avec la température : un filament froid mesure bien moins qu’allumé.
- Choisissez une résistance dont la puissance nominale vaut au moins le double de la puissance calculée.
- Pour une LED, retranchez d’abord sa tension de seuil, puis calculez la résistance série avec la tension restante.
- Pour vos autres calculs électriques, utilisez nos outils de [section de câble et chute de tension](/fr/calcul-section-cable-chute-tension/), de [consommation électrique des appareils](/fr/calculateur-consommation-electrique-appareils/) et de [rentabilité des panneaux solaires](/fr/calculateur-rentabilite-panneaux-solaires/).

## faq | Questions fréquentes
### La loi d’Ohm s’applique-t-elle en alternatif ?
Oui pour les charges purement résistives comme les radiateurs. Pour les moteurs et l’électronique, il faut l’impédance et le facteur de puissance.

### Pourquoi seulement deux valeurs ?
Deux grandeurs définissent entièrement le circuit. Une troisième ferait doublon ou contredirait les autres.

### Quel courant est dangereux pour l’homme ?
Dès 30 mA, un courant traversant le corps peut être mortel. C’est le seuil des disjoncteurs différentiels domestiques.

### Comment calculer l’intensité (I) avec la puissance et la tension ?
Divisez la puissance en watts par la tension en volts : I = P ÷ U. Par exemple, un appareil de 2 000 W alimenté en 230 V consomme environ 8,7 A, tandis que la même puissance en 12 V demanderait plus de 166 A.

### Comment convertir mA, A, Ω, kΩ et W, kW ?
Chaque préfixe décale la valeur d’un facteur mille : 1 A équivaut à 1 000 mA, 1 kΩ à 1 000 Ω et 1 kW à 1 000 W. Le calculateur bascule automatiquement vers l’unité la plus lisible.
