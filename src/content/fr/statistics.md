---
title: Calcul d'écart type et intervalle de confiance | CalcuDay
description: Calculez l'intervalle de confiance (90 %, 95 %, 99 %), l'écart type et la moyenne. Collez vos données pour obtenir l'erreur type et les quartiles.
h1: Calcul d'écart type et d'intervalle de confiance
lead: Deux classes peuvent avoir la même moyenne et des profils très différents. Collez vos données pour mesurer leur dispersion et la précision avec laquelle elles estiment la vraie moyenne.
---
## how | Mode d'emploi
1. Collez ou saisissez vos valeurs. Espaces, retours à la ligne et points-virgules servent de séparateurs, ce qui permet de coller une colonne de tableur.
2. Indiquez s'il s'agit d'un échantillon, le cas le plus courant, ou de la population entière.
3. Choisissez le niveau de confiance. Les cartes donnent moyenne, écart type, intervalle et médiane ; le nuage de points, l'histogramme et le tableau complet suivent.

## formula | Les formules
L'intervalle repose sur la loi de Student, plus large que la loi normale pour les petits effectifs :

```
moyenne          x̄ = Σx ÷ n
écart type (éch.) s = √( Σ(x − x̄)² ÷ (n − 1) )
écart type (pop.) σ = √( Σ(x − x̄)² ÷ n )
erreur type      ET = s ÷ √n
intervalle       x̄ ± t(1 − α/2 ; n − 1) × ET
```

Les quartiles sont interpolés linéairement entre les valeurs triées, comme la fonction QUARTILE.INCLURE.

## example | Exemple : douze copies notées sur 100
Un professeur saisit les notes **72, 85, 90, 66, 78, 88, 95, 70, 81, 84, 77, 92**. La moyenne vaut **81,5** et la médiane **82,5**.

L'écart type d'échantillon atteint **9,15** points ; une copie s'écarte donc en général de neuf points de la moyenne. L'erreur type vaut 2,64.

Avec 11 degrés de liberté, t = 2,201 : la marge est de **± 5,81** et l'intervalle à 95 % va de **75,7 à 87,3**. À 99 %, il s'élargit à 73,3 – 89,7 ; à 90 %, il se resserre à 76,8 – 86,2.

### Comparatif des intervalles de confiance (n = 12 · moyenne 81,5 · ET 2,64)
| Niveau de confiance | Valeur critique t (dl = 11) | Marge d'erreur | Intervalle estimé |
| --- | --- | --- | --- |
| 90 % | 1,796 | ± 4,74 | 76,8 – 86,2 |
| 95 % | 2,201 | ± 5,81 | 75,7 – 87,3 |
| 99 % | 3,106 | ± 8,20 | 73,3 – 89,7 |

## tips | Conseils
- Gardez le mode échantillon sauf si vous avez mesuré chaque individu. Le n − 1 corrige le biais lié à l'estimation de la moyenne.
- Pour diviser la marge par deux, il faut environ quatre fois plus de données.
- Une valeur extrême isolée ? Présentez plutôt la médiane et l'écart interquartile.
- Pour calculer une moyenne pondérée ou la note nécessaire à l'examen, utilisez notre outil de [moyenne pondérée et note visée](/fr/calcul-moyenne-ponderee-note-examen/).

## faq | Questions fréquentes
### Que signifie un intervalle de confiance à 95 % ?
Si l'on répétait l'échantillonnage, environ 95 % des intervalles construits ainsi contiendraient la vraie moyenne.

### Pourquoi t plutôt que 1,96 ?
Parce que la dispersion réelle est inconnue et estimée. Au-delà d'une trentaine de valeurs, t se rapproche de 1,96.

### Les virgules décimales sont-elles acceptées ?
Oui, « 12,5 » est lu comme 12,5. Séparez alors les valeurs par des espaces ou des points-virgules.

### Comment importer une colonne depuis Excel ?
Copiez directement la colonne depuis Excel ou Google Sheets et collez-la dans la zone de saisie. Les retours à la ligne, espaces et points-virgules sont reconnus automatiquement comme séparateurs.

### Quelle différence entre écart type d'échantillon et de population ?
L'écart type d'échantillon (s) divise par n − 1 pour corriger le biais lié au fait que la moyenne est estimée sur les mêmes données ; c'est le mode adapté aux sondages et mesures partielles. L'écart type de population (σ) divise par n et ne sert que si vous possédez l'intégralité des individus.
