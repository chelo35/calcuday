---
title: Calcul briques et parpaings – nombre de blocs et mortier pour un mur | CalcuDay
description: Calculez le nombre de parpaings ou de briques pour un mur, ouvertures déduites, ainsi que le volume de mortier, les sacs de ciment, le sable et le coût des matériaux.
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

## tips | Conseils
- Comptez 5 % de pertes pour un mur droit, 10 % avec beaucoup d'angles et de coupes.
- Les parpaings creux et les briques alvéolées absorbent plus de mortier : ajoutez 10 à 20 %.
- Pour des blocs rectifiés montés à la colle, mettez le joint à 0 : aucun mortier ciment-sable n'est compté.

## faq | Questions fréquentes
### Combien de parpaings au m² ?
Environ 10 parpaings de 50 × 20 cm par mètre carré, joints compris.

### Combien de sacs de ciment pour monter des parpaings ?
Environ un sac de 35 kg pour 6 à 8 m² de mur en parpaings de 20 cm, selon le dosage.

### La fondation est-elle comprise ?
Non. Pour la semelle, utilisez le calculateur de béton.
