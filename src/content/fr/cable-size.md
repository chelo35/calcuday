---
title: Calculateur section de câble et chute de tension | CalcuDay
description: Calculez la section de câble (mm² ou AWG) selon le courant, la longueur et la chute de tension admise en monophasé, triphasé ou courant continu.
h1: Calculateur de section de câble et chute de tension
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

### Comparatif rapide : monophasé, triphasé, courant continu et aluminium
Valeurs calculées à facteur de puissance cos φ = 1 (avec ρ cuivre = 0,0209 Ω·mm²/m et ρ aluminium = 0,0339 Ω·mm²/m) :

| Circuit | Courant | Longueur aller | Conducteur et section | Chute (V) | Chute (%) |
| --- | --- | --- | --- | --- | --- |
| 230 V monophasé | 16 A | 30 m | Cuivre 2,5 mm² | 8,03 V | 3,49 % |
| 230 V monophasé | 16 A | 30 m | Cuivre 4 mm² | 5,02 V | 2,18 % |
| 230 V monophasé | 20 A | 25 m | Cuivre 4 mm² | 5,22 V | 2,27 % |
| 230 V monophasé | 20 A | 25 m | Aluminium 6 mm² | 5,65 V | 2,46 % |
| 400 V triphasé | 25 A | 40 m | Cuivre 6 mm² | 6,03 V | 1,51 % |
| 12 V courant continu | 20 A | 5 m | Cuivre 16 mm² | 0,26 V | 2,18 % |

## tips | Conseils
- Mesurez le vrai cheminement du câble, montées et descentes comprises, pas la distance à vol d’oiseau.
- Plusieurs câbles groupés ou une ambiance chaude réduisent fortement le courant admissible.
- La section doit toujours correspondre au calibre du disjoncteur. En cas de doute, faites valider par un électricien.
- Pour vérifier une puissance, une résistance ou une intensité avant de choisir votre câble, utilisez le [calcul de la loi d’Ohm et puissance](/fr/calcul-loi-ohm-puissance/). Pour estimer la charge d’une pièce ou d’un local, voyez aussi le [calculateur de consommation électrique des appareils](/fr/calculateur-consommation-electrique-appareils/) et le [calculateur de rentabilité des panneaux solaires](/fr/calculateur-rentabilite-panneaux-solaires/).

## faq | Questions fréquentes
### Quelle chute de tension est admise ?
La NF C 15-100 fixe 3 % pour l’éclairage et 5 % pour les autres usages, depuis l’origine de l’installation.

### Pourquoi saisir seulement la longueur aller ?
Le coefficient k tient déjà compte du conducteur de retour.

### Peut-on l’utiliser pour le photovoltaïque ?
Oui, en choisissant le courant continu. Pour les chaînes DC, on vise souvent 1 % de pertes.

### Quelle est la différence entre cuivre et aluminium pour la chute de tension ?
À section identique, l’aluminium présente une résistivité d’environ 0,0339 Ω·mm²/m contre 0,0209 Ω·mm²/m pour le cuivre en température de service, soit environ 62 % de pertes en plus. Il faut donc généralement monter d’une ou deux sections normalisées en aluminium pour obtenir la même chute de tension qu’en cuivre.

### Comment différencier un calcul en courant alternatif monophasé et triphasé ?
En courant alternatif monophasé (230 V), la formule applique un coefficient k = 2 pour l’aller-retour entre la phase et le neutre. En triphasé équilibré (400 V), ce coefficient devient √3 (environ 1,732) et le courant est réduit à puissance égale, ce qui limite sensiblement la section nécessaire sur les longues liaisons.
