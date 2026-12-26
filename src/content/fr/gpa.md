---
title: Moyenne pondérée et note d'examen | CalcuDay
description: Calculez votre moyenne avec coefficients et trouvez la note nécessaire à l'examen pour valider ou atteindre votre objectif. Barème sur 20, 10 ou GPA.
h1: Moyenne pondérée et note à viser à l'examen
lead: Où en est ma moyenne, et combien dois-je avoir à l'examen ? Saisissez vos matières avec leurs coefficients et votre moyenne de contrôle continu pour le savoir tout de suite.
---
## how | Mode d'emploi
1. Choisissez le barème puis saisissez jusqu'à six matières avec leur note et leur coefficient. Les lignes vides sont ignorées.
2. Dans la partie examen, indiquez votre moyenne actuelle, le poids de l'examen final et la note visée.
3. Lisez la note nécessaire sur les cartes ; le graphique montre la note finale pour chaque note d'examen possible.

## formula | Le calcul
Deux moyennes pondérées :

```
moyenne         = Σ(note × coefficient) ÷ Σ coefficients
note finale     = actuelle × (1 − p) + examen × p
note nécessaire = (objectif − actuelle × (1 − p)) ÷ p
```

p est le poids de l'examen en décimal. Un résultat au-dessus de 20 signifie que l'objectif est hors d'atteinte ; un résultat négatif, qu'il est déjà acquis.

## example | Exemple : un semestre de licence
Cinq matières : 14,5 (coef. 3), 12 (coef. 4), 16 (coef. 2), 9,5 (coef. 2) et 13 (coef. 1). La somme pondérée fait 155,5 pour 12 coefficients, soit une **moyenne de 12,96/20**.

En économie, le contrôle continu donne **11,5**, l'examen compte pour **50 %** et l'objectif est **12**. Il faut (12 − 11,5 × 0,5) ÷ 0,5 = **12,5** à l'examen.

Pour valider avec 10, un **8,5** suffit. Avec 20 à l'examen, la matière monterait à 15,75 ; avec 0, elle tomberait à 5,75.

### Note d'examen nécessaire selon l'objectif (contrôle continu 11,5/20 · poids examen 50 %)
| Objectif final | Mention | Note d'examen requise | Faisabilité |
| --- | --- | --- | --- |
| 10/20 | Validation | 8,5/20 | Atteignable |
| 12/20 | Assez bien | 12,5/20 | Atteignable |
| 14/20 | Bien | 16,5/20 | Exigeant |
| 16/20 | Très bien | 20,5/20 | Hors d'atteinte (> 20) |

## tips | Conseils
- Vérifiez si votre établissement applique la compensation : une matière sous 10 peut être rattrapée par les autres de l'UE.
- Les ECTS servent souvent de coefficients à l'université ; saisissez-les dans la colonne coefficient.
- Au bac, les coefficients du contrôle continu et des épreuves finales diffèrent : utilisez la partie examen pour chaque épreuve.
- Pour analyser la dispersion d'un jeu de notes, consultez aussi notre outil de [calcul d'écart type et intervalle de confiance](/fr/calcul-ecart-type-intervalle-confiance/).

## faq | Questions fréquentes
### Comment obtenir une mention ?
Assez bien à partir de 12, bien à partir de 14, très bien à partir de 16 de moyenne générale.

### Puis-je calculer une moyenne sur 10 ou sur 100 ?
Oui, choisissez simplement le barème correspondant.

### Que faire si la note nécessaire dépasse 20 ?
L'objectif n'est plus atteignable à cet examen. Visez la validation et renseignez-vous sur la session de rattrapage.

### Quelle est la formule d'une moyenne pondérée ?
Multipliez chaque note par son coefficient (ou ses crédits ECTS), additionnez tous ces produits, puis divisez par la somme des coefficients. Ainsi, une matière de coefficient 4 pèse deux fois plus qu'une matière de coefficient 2.

### Comment convertir une note sur 20 en pourcentage ou GPA ?
Pour une note sur 20, multipliez par 5 pour obtenir l'équivalent sur 100. Le calculateur gère directement les barèmes sur 20, 10, 100 et GPA sur 4.
