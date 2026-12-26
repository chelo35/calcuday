---
title: Calcul briques, parpaings et mortier | CalcuDay
description: Calculez le nombre de parpaings ou de briques, le volume de mortier, le sable et le ciment nécessaires pour votre mur, incluant le coût des matériaux.
h1: Calcul briques et parpaings avec mortier
lead: Mesurez le mur, choisissez le format du bloc et obtenez la liste d'achats : blocs avec pertes, sacs de ciment, sable et budget.
---
## how | Mode d'emploi
1. Saisissez la longueur et la hauteur du mur en mètres, puis la surface totale des portes et fenêtres à déduire.
2. Vérifiez le format : par défaut un parpaing creux de 50 × 20 × 20 cm avec joint de 1 cm. Pour une brique pleine, indiquez par exemple 22 × 10,5 × 6 cm.
3. Dans « Dosage du mortier », choisissez le rapport ciment-sable et la taille du sac. Avec les prix, vous obtenez le coût au mètre carré.

## formula | Méthode de calcul
```
blocs par m²   = 1 ÷ ((longueur + joint) × (hauteur + joint))
blocs          = surface nette × blocs par m² × parois × (1 + pertes)
mortier frais  = volume du mur − volume des blocs
mélange sec    = mortier frais × 1,27
ciment         = mélange sec ÷ (1 + rapport) × 1 440 kg/m³
sable          = mélange sec × rapport ÷ (1 + rapport)
```
Le coefficient 1,27 couvre les vides du sable et le retrait du mélange humide.

## example | Exemple : mur de 6 m sur 2,70 m
Avec une porte de 2,5 m², la surface nette est de **13,7 m²**. En parpaings de 50 × 20, il en faut **9,34 par m²**, soit **135 parpaings** avec 5 % de pertes.

Les joints demandent environ **0,19 m³** de mortier : **2 sacs** de ciment de 35 kg et 0,19 m³ de sable au dosage 1 : 4. À 1,60 € le parpaing, le matériel revient à environ **246 €**.

### Repères par format courant de bloc (joint de 1 cm, sauf collage)
| Format (L × H × ép.) | Blocs nets/m² | Avec 5 % de pertes | Avec 10 % de pertes | Mur de 13,7 m² (+5 %) |
| --- | --- | --- | --- | --- |
| Parpaing creux (50 × 20 × 20 cm) | 9,34 | 10 unités/m² | 11 unités/m² | 135 blocs |
| Parpaing creux (50 × 20 × 15 cm) | 9,34 | 10 unités/m² | 11 unités/m² | 135 blocs |
| Brique creuse (50 × 20 × 20 cm) | 9,34 | 10 unités/m² | 11 unités/m² | 135 briques |
| Brique pleine (22 × 6 × 10,5 cm) | 62,11 | 66 unités/m² | 69 unités/m² | 894 briques |
| Béton cellulaire collé (62,5 × 25 cm) | 6,40 | 7 unités/m² | 8 unités/m² | 93 blocs |

## tips | Conseils
- Comptez 5 % de pertes pour un mur droit, 10 % avec beaucoup d'angles et de coupes.
- Les parpaings creux et les briques alvéolées absorbent plus de mortier : ajoutez 10 à 20 %.
- Pour des blocs rectifiés montés à la colle, mettez le joint à 0 : aucun mortier ciment-sable n'est compté.
- Pour la suite du chantier, consultez aussi nos outils d'[enduit, mortier et chape](/fr/calcul-enduit-mortier-chape/), de [béton et sacs](/fr/calcul-beton-volume-sacs/) et de [peinture, papier peint et carrelage](/fr/calcul-peinture-papier-peint-carrelage/).

## faq | Questions fréquentes
### Combien de parpaings au m² ?
Environ 10 parpaings de 50 × 20 cm par mètre carré, joints compris.

### Combien de sacs de ciment pour monter des parpaings ?
Environ un sac de 35 kg pour 6 à 8 m² de mur en parpaings de 20 cm, selon le dosage.

### La fondation est-elle comprise ?
Non. Pour la semelle, utilisez le calculateur de béton.

### Quel pourcentage de perte prévoir pour un mur en briques ou parpaings ?
Sur un mur droit et sans ouvertures complexes, 5 % de marge suffisent généralement. Si le chantier comporte plusieurs angles, linteaux, appuis de fenêtre ou coupes fréquentes, prévoyez plutôt 10 % pour éviter les manques de fin de chantier.

### Quelle différence entre mortier classique et montage à la colle ?
Les parpaings creux et briques alvéolées montés au mortier absorbent plus de mélange que la brique pleine : majorez la quantité de 10 à 20 %. Sur des blocs rectifiés montés au mortier-colle fin, mettez l’épaisseur de joint à 0 pour ignorer le calcul ciment-sable.
