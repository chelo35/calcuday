---
title: Calcul d’escalier – nombre de marches, giron, angle et reculement | CalcuDay
description: À partir de la hauteur à monter, calculez le nombre et la hauteur des marches, le giron selon la loi de Blondel, l’angle, le reculement et la longueur du limon, avec vue de profil.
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

## tips | Conseils
- Intégrez l’épaisseur des revêtements de sol à la hauteur totale, sinon la première ou la dernière marche sera fausse.
- Prévoyez une échappée d’au moins 1,90 à 2 m au-dessus de la ligne de foulée.
- Pour un escalier quart tournant, calculez d’abord l’escalier droit, puis répartissez les marches balancées.

## faq | Questions fréquentes
### Quelle hauteur de marche est recommandée ?
Entre 16 et 18 cm pour un escalier d’habitation, avec un giron de 25 à 30 cm.

### Pourquoi un giron de moins que de hauteurs ?
Le palier ou le plancher du haut sert de dernière marche.

### À partir de quel angle l’escalier est-il trop raide ?
Au-delà d’environ 40°, on se rapproche de l’échelle de meunier.
