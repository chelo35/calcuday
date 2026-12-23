---
title: Calcul surface toiture avec pente (2/4 pans) | CalcuDay
description: Calculez la pente (en degrés ou %), la surface réelle de toiture en ligne (monopente, 2 ou 4 pans), chevrons et nombre de tuiles en quelques secondes.
h1: Pente, surface et matériaux de toiture
lead: Un toit en pente est toujours plus grand que la surface qu’il couvre. Entrez l’emprise du bâtiment et la pente pour obtenir la vraie surface et la liste des matériaux, en deux pans, quatre pans ou monopente.
---
## how | Mode d’emploi
1. Choisissez la forme du toit et indiquez la longueur, la largeur et le débord de toit.
2. Saisissez la pente en degrés ou en pourcentage ; la première carte la convertit dans l’autre unité.
3. Dans « Matériaux & prix », réglez le nombre de tuiles au m², la taille des rouleaux d’écran, les faîtières et les prix.

## formula | Méthode
Pour un toit de pente unique, la surface ne dépend que de l’emprise et de l’angle :

```
angle α        = degrés ou arctan(pourcentage ÷ 100)
emprise        = (longueur + 2 × débord) × (largeur + 2 × débord)
surface toit   = emprise ÷ cos α
hauteur        = demi-largeur × tan α      (monopente : largeur entière)
chevron        = demi-largeur ÷ cos α
arêtier        = √(2 × demi-largeur² + hauteur²)
tuiles         = surface × (1 + casse) × tuiles au m²
```

C’est aussi vrai pour un toit à quatre pans : les croupes ont la même pente et augmentent la surface du même facteur.

## example | Exemple : une maison de 10 × 8 m
Avec **50 cm** de débord, l’emprise devient 11 × 9 m, soit 99 m². À **35°** de pente, la toiture mesure **120,9 m²**.

À 12 tuiles au m² et 10 % de casse, il faut **1 596 tuiles** et **deux rouleaux** d’écran de 75 m², soit environ **2 564 €** de matériaux à 1,50 € la tuile.

Le faîtage culmine à **3,15 m** au-dessus de l’égout, chaque chevron mesure **5,49 m**, et 11 m de faîtage demandent 33 faîtières.

### Tableau des pentes de toiture (emprise 99 m², 12 tuiles/m² + 10 % de casse)
Ce tableau permet de convertir une pente de toit en degrés ou pourcentage et d’estimer immédiatement la surface réelle en m² :

| Pente (°) | Pente (%) | Coefficient (1/cos α) | Surface toiture (m²) | Tuiles estimées |
| --- | --- | --- | --- | --- |
| 15° | 26,8 % | 1,035 | 102,5 m² | 1 353 |
| 20° | 36,4 % | 1,064 | 105,4 m² | 1 391 |
| 25° | 46,6 % | 1,103 | 109,2 m² | 1 442 |
| 30° | 57,7 % | 1,155 | 114,3 m² | 1 509 |
| 35° | 70,0 % | 1,221 | 120,9 m² | 1 596 |
| 40° | 83,9 % | 1,305 | 129,2 m² | 1 706 |
| 45° | 100,0 % | 1,414 | 140,0 m² | 1 849 |

## tips | Conseils
- Respectez la pente minimale indiquée par le fabricant de tuiles, qui dépend aussi de votre zone climatique. Pour convertir rapidement un angle, utilisez le [calculateur de pente en degrés et pourcentage](/fr/calcul-pente-degres-pourcentage/).
- Lucarnes, noues et cheminées augmentent les coupes : passez à 15 % de casse.
- Le nombre de tuiles au m² varie de 10 à 22 selon le modèle. Vérifiez-le sur la fiche technique.
- Pour vos autres travaux de gros œuvre, accédez au [calcul de béton en volume et sacs](/fr/calcul-beton-volume-sacs/) ou au [calcul d’escalier](/fr/calcul-escalier/).

## faq | Questions fréquentes
### Comment passer des degrés au pourcentage ?
Pourcentage = tan(degrés) × 100. 30° font 57,7 %, 35° font 70 % et 45° font 100 %.

### Le débord de toit est-il compris ?
Oui, il est couvert lui aussi et entre donc dans les quantités.

### Un toit quatre pans est-il plus grand qu’un deux pans ?
Pas à pente et débord identiques : la surface est la même. Ce sont les arêtiers, le faîtage et les coupes qui changent.

### Comment calculer la surface d’une toiture en ligne avec la pente ?
Multipliez la longueur par la largeur (en ajoutant les débords de toit) pour obtenir la surface au sol, puis divisez par le cosinus de l’angle de pente. À 35°, une emprise de 99 m² donne 120,9 m² de toiture réelle.

### Comment calculer la longueur des chevrons ?
Pour un toit à deux ou quatre pans, divisez la demi-largeur (débord compris) par le cosinus de l’angle de pente. Sur une largeur de 9 m (demi-largeur 4,5 m) avec une pente de 35°, chaque chevron mesure `4,5 ÷ cos 35°` = **5,49 m**.

### Comment calculer la hauteur du faîtage ?
Multipliez la demi-largeur par la tangente de l’angle de pente (pour un toit monopente, utilisez la largeur entière). Avec 4,5 m de demi-largeur à 35°, la hauteur au faîtage atteint `4,5 × tan 35°` = **3,15 m** au-dessus de l’égout.

### Combien de tuiles faut-il pour une toiture de 100 m² ?
Tout dépend du modèle choisi (de 10 à 22 tuiles au m²). Avec un format courant de **12 tuiles/m²** et **10 % de marge de casse**, prévoyez `100 × 12 × 1,10` = **1 320 tuiles**. Pensez aussi à ajouter les faîtières et les tuiles de rive selon la géométrie du toit.
