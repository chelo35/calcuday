---
title: Calcul de section de câble électrique et chute de tension | CalcuDay
description: Déterminez la section de câble en mm² selon le courant, la longueur et la chute de tension admise, en cuivre ou en aluminium, en monophasé, triphasé ou courant continu, avec l’équivalent AWG.
h1: Section de câble et chute de tension
lead: Un câble doit à la fois supporter le courant sans chauffer et livrer une tension suffisante au bout de la ligne. Sur les grandes longueurs, c’est presque toujours la chute de tension qui décide.
---
## how | Mode d’emploi
1. Choisissez le type de circuit : monophasé, triphasé ou courant continu pour une batterie ou des panneaux solaires.
2. Indiquez la tension, la charge en ampères ou en watts et la longueur aller du câble. Sélectionnez cuivre ou aluminium.
3. Fixez la chute de tension admise, souvent 3 %. Le résultat est la plus petite section normalisée qui passe les deux contrôles.

## formula | Formules utilisées
La chute de tension dépend de la résistance du conducteur à sa température de service :

```
courant         I = P ÷ (U × cos φ)          (triphasé : × √3)
chute          ΔU = k × L × I × ρ × cos φ ÷ S
                k = 2 en monophasé et en continu, √3 en triphasé
                ρ = 0,0209 Ω·mm²/m cuivre, 0,0339 aluminium
pertes          = I² × résistance des conducteurs
choix           = plus petite section avec Iz ≥ I et ΔU ≤ limite
```

Les courants admissibles suivent la norme CEI 60364-5-52, mode de pose C, deux ou trois conducteurs chargés.

## example | Exemple : un circuit de prises au fond du jardin
Un abri situé à **30 m** du tableau alimente **16 A** sous **230 V**. Thermiquement, 2,5 mm² suffiraient, mais la chute atteindrait 3,49 %.

En **4 mm²**, elle tombe à **2,18 %**, soit 5 V, et le câble dissipe environ 80 W. C’est l’équivalent d’un AWG 12.

À l’inverse, une batterie de **12 V** qui fournit **20 A** sur seulement 5 m demande déjà **16 mm²** pour rester sous 3 % : en basse tension, la section grimpe vite.

## tips | Conseils
- Mesurez le vrai cheminement du câble, montées et descentes comprises, pas la distance à vol d’oiseau.
- Plusieurs câbles groupés ou une ambiance chaude réduisent fortement le courant admissible.
- La section doit toujours correspondre au calibre du disjoncteur. En cas de doute, faites valider par un électricien.

## faq | Questions fréquentes
### Quelle chute de tension est admise ?
La NF C 15-100 fixe 3 % pour l’éclairage et 5 % pour les autres usages, depuis l’origine de l’installation.

### Pourquoi saisir seulement la longueur aller ?
Le coefficient k tient déjà compte du conducteur de retour.

### Peut-on l’utiliser pour le photovoltaïque ?
Oui, en choisissant le courant continu. Pour les chaînes DC, on vise souvent 1 % de pertes.
