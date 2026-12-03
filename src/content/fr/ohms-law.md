---
title: Calcul loi d’Ohm – tension, intensité, résistance et puissance | CalcuDay
description: Saisissez deux grandeurs parmi tension, intensité, résistance et puissance pour calculer les deux autres, avec affichage en mA, kΩ ou kW, schéma du circuit et les 12 formules.
h1: Loi d’Ohm, puissance et résistance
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

## tips | Conseils
- La résistance varie avec la température : un filament froid mesure bien moins qu’allumé.
- Choisissez une résistance dont la puissance nominale vaut au moins le double de la puissance calculée.
- Pour une LED, retranchez d’abord sa tension de seuil, puis calculez la résistance série avec la tension restante.

## faq | Questions fréquentes
### La loi d’Ohm s’applique-t-elle en alternatif ?
Oui pour les charges purement résistives comme les radiateurs. Pour les moteurs et l’électronique, il faut l’impédance et le facteur de puissance.

### Pourquoi seulement deux valeurs ?
Deux grandeurs définissent entièrement le circuit. Une troisième ferait doublon ou contredirait les autres.

### Quel courant est dangereux pour l’homme ?
Dès 30 mA, un courant traversant le corps peut être mortel. C’est le seuil des disjoncteurs différentiels domestiques.
