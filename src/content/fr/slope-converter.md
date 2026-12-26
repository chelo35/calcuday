---
title: Convertisseur degré et pourcentage de pente | CalcuDay
description: Calculez la pente en degrés ou pourcentage. Inclut la conversion en ratio 1:x, pour mille et calcul de la longueur rampante pour vos travaux.
h1: Calcul de pente : degrés, pourcentage et ratio
lead: Une rampe se donne en pourcentage, un toit en degrés, une canalisation en centimètres par mètre. Saisissez la pente comme vous la connaissez et lisez-la dans toutes les autres unités.
---
## how | Mode d'emploi
1. Choisissez la forme connue : pourcentage, degrés, rapport 1 : x, pour mille, pente US x / 12 ou hauteur et longueur.
2. Saisissez la valeur. Pour hauteur et longueur, indiquez les deux distances dans la même unité.
3. Avec une longueur horizontale, vous obtenez le dénivelé et la longueur rampante, utile pour une rampe, une main courante ou un chevron.

## formula | Formules de conversion
```
pente %          = hauteur ÷ longueur × 100
angle θ          = arctan(hauteur ÷ longueur)
rapport 1:x      → x = 1 ÷ tan θ
pour mille       = pourcentage × 10
longueur rampante = longueur ÷ cos θ
```
Une pente de 100 % correspond à 45°, pas à 90° : hauteur et longueur sont égales.

## example | Exemple : rampe PMR à 5 %
La réglementation accessibilité demande une pente de **5 %** au plus pour une rampe longue. C'est un angle de **2,86°** ou un rapport de **1 : 20**.

Sur 10 m de longueur horizontale, la rampe monte de **50 cm** et la surface rampante mesure **10,01 m**. Au-delà de 10 m, un palier de repos est obligatoire.

### Tableau de correspondance degré / pourcentage
Pour une distance horizontale de **10 m**, voici les équivalences entre pourcentage, angle en degrés, ratio 1 : x, pour mille, dénivelé et longueur rampante :

| Pourcentage | Degrés | Ratio 1 : x | Pour mille | Dénivelé (10 m) | Longueur rampante | Usage courant |
| --- | --- | --- | --- | --- | --- | --- |
| 2 % | 1,15° | 1 : 50 | 20 ‰ | 0,20 m | 10,00 m | Évacuation eaux usées |
| 5 % | 2,86° | 1 : 20 | 50 ‰ | 0,50 m | 10,01 m | Rampe PMR longue |
| 8 % | 4,57° | 1 : 12,5 | 80 ‰ | 0,80 m | 10,03 m | Rampe PMR (≤ 2 m) |
| 10 % | 5,71° | 1 : 10 | 100 ‰ | 1,00 m | 10,05 m | Rampe courte / allée |
| 15 % | 8,53° | 1 : 6,7 | 150 ‰ | 1,50 m | 10,11 m | Descente de garage |
| 25 % | 14,04° | 1 : 4 | 250 ‰ | 2,50 m | 10,31 m | Toiture tuiles faible |
| 35 % | 19,29° | 1 : 2,9 | 350 ‰ | 3,50 m | 10,59 m | Toiture tuiles standard |
| 45 % | 24,23° | 1 : 2,2 | 450 ‰ | 4,50 m | 10,97 m | Toiture en pente marquée |
| 100 % | 45,00° | 1 : 1 | 1 000 ‰ | 10,00 m | 14,14 m | Toit très raide |

## tips | Conseils
- Une pente de 8 % est tolérée sur 2 m maximum et 10 % sur 50 cm pour les bâtiments d'habitation.
- Les évacuations d'eaux usées se posent avec 1 à 3 cm par mètre, soit 1 à 3 %.
- Pourcentage et degrés ne sont proches que pour les faibles pentes : 10 % font 5,7°, 50 % déjà 26,6°.
- Pour dimensionner une charpente ou une couverture, passez au [calcul de pente et surface de toiture](/fr/calcul-pente-surface-toiture/). Pour une rampe coulée ou un accès extérieur, complétez avec le [calcul de volume et sacs de béton](/fr/calcul-beton-volume-sacs/) et le [calcul d'escalier](/fr/calcul-escalier/).

## faq | Questions fréquentes
### Comment convertir un pourcentage en degrés ?
Prenez l'arc tangente du pourcentage divisé par 100 : 5 % donnent arctan(0,05) = 2,86°.

### Que signifie une pente de 2 cm par mètre ?
2 cm de dénivelé pour 100 cm de longueur, soit 2 %.

### Quelle pente pour un toit en tuiles ?
Selon le modèle et la région, de 25 à 45 % pour des tuiles mécaniques, davantage pour des tuiles plates.

### Qu'est-ce qu'une pente en pour mille ?
Un millimètre de dénivelé par mètre de longueur. On l'utilise pour les caniveaux et les voies ferrées : 10 ‰ font 1 %.

### Comment calculer la longueur rampante d'une pente ?
Divisez la distance horizontale par le cosinus de l'angle, ou utilisez le théorème de Pythagore : racine carrée de (longueur horizontale² + dénivelé²). Par exemple, pour 10 m à l'horizontale et un dénivelé de 2,50 m (pente de 25 %), la longueur rampante atteint 10,31 m.

### Quelle est la pente réglementaire pour une rampe PMR ?
En France, la pente maximale d'une rampe d'accès PMR est de 5 % sans limitation de longueur (avec un palier de repos tous les 10 m). Par dérogation, elle peut atteindre 8 % sur une longueur maximale de 2 m, et 10 % sur 50 cm au maximum.
