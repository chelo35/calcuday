---
title: Calculer un escalier : giron et angle | CalcuDay
description: Simulateur pour calculer le giron, la hauteur des marches et l'encombrement d'un escalier. Obtenez l'angle et la longueur du limon instantanément.
h1: Calcul d’escalier : marches, giron et angle
lead: Un escalier confortable a des marches toutes identiques, un giron adapté au pas et un angle compris entre 30 et 37 degrés. Partez de la hauteur sol à sol, le calculateur fait le reste.
---
## how | Mode d’emploi
1. Mesurez la hauteur entre sols finis et indiquez la hauteur de marche maximale que vous acceptez, souvent 18 cm.
2. Laissez le giron vide pour qu’il soit déduit de la loi de Blondel 2h + g = 63 cm, ou saisissez un giron imposé.
3. Lisez le nombre de marches, l’angle et le reculement, vérifiez le profil et comparez d’autres solutions dans le tableau.

## formula | Calcul
Toutes les hauteurs de marche doivent être égales, on arrondit donc d’abord le nombre de marches :

```
hauteurs     n = ⌈hauteur à monter ÷ hauteur max⌉
hauteur      h = hauteur à monter ÷ n
giron        g = 63 cm − 2 × h        (si vide)
girons       = n − 1
reculement   = (n − 1) × g
angle        = arctan(h ÷ g)
limon        ≈ √(hauteur² + reculement²)
```

La formule de Blondel, établie au XVIIᵉ siècle, reproduit la longueur moyenne d’un pas. Entre 60 et 64 cm, l’escalier se monte naturellement.

## example | Exemple : 2,80 m entre deux niveaux
Pour **280 cm** avec une hauteur maximale de **18 cm**, il faut **16 hauteurs de marche** de **17,5 cm**. Blondel donne alors un giron de **28 cm**, sur 15 marches.

L’angle est de **32°**, une pente agréable. L’escalier occupe **4,20 m** au sol et chaque limon mesure environ **5,05 m**.

Avec 15 hauteurs seulement, les marches passent à 18,7 cm, le giron à 25,7 cm et l’angle à 36° : on gagne de la place mais l’escalier devient plus raide.

### Repères selon la hauteur à monter (hauteur max 18 cm · Blondel 63 cm)
| Hauteur totale | Hauteurs (n) | Hauteur (h) | Giron (g) | Reculement | Angle | Limon |
| --- | --- | --- | --- | --- | --- | --- |
| 2,40 m | 14 | 17,1 cm | 28,7 cm | 3,73 m | 30,8° | 4,44 m |
| 2,60 m | 15 | 17,3 cm | 28,3 cm | 3,97 m | 31,5° | 4,74 m |
| 2,80 m | 16 | 17,5 cm | 28,0 cm | 4,20 m | 32,0° | 5,05 m |
| 3,00 m | 17 | 17,6 cm | 27,7 cm | 4,43 m | 32,5° | 5,35 m |
| 3,20 m | 18 | 17,8 cm | 27,4 cm | 4,67 m | 32,9° | 5,66 m |

## tips | Conseils
- Intégrez l’épaisseur des revêtements de sol à la hauteur totale, sinon la première ou la dernière marche sera fausse.
- Prévoyez une échappée d’au moins 1,90 à 2 m au-dessus de la ligne de foulée.
- Pour un escalier quart tournant, calculez d’abord l’escalier droit, puis répartissez les marches balancées.
- Pour compléter votre projet, utilisez aussi nos outils de [calcul béton et sacs](/fr/calcul-beton-volume-sacs/), de [pente et surface de toiture](/fr/calcul-pente-surface-toiture/) et de [pente en degrés ou pourcentage](/fr/calcul-pente-degres-pourcentage/).

## faq | Questions fréquentes
### Quelle hauteur de marche est recommandée ?
Entre 16 et 18 cm pour un escalier d’habitation, avec un giron de 25 à 30 cm.

### Pourquoi un giron de moins que de hauteurs ?
Le palier ou le plancher du haut sert de dernière marche.

### À partir de quel angle l’escalier est-il trop raide ?
Au-delà d’environ 40°, on se rapproche de l’échelle de meunier.

### Comment calculer la longueur du limon d’un escalier droit ?
La longueur du limon correspond approximativement à l’hypoténuse du triangle formé par la hauteur totale et le reculement au sol : racine carrée de (hauteur² + reculement²). Pour 2,80 m de haut et 4,20 m de reculement, le limon mesure environ 5,05 m.

### Quelle est la formule de Blondel pour le giron ?
La loi de Blondel vise une foulée confortable telle que 2 × hauteur de marche + giron = 60 à 64 cm (63 cm en valeur cible). Connaissant la hauteur de marche, le giron idéal se calcule donc directement par 63 − 2h.
