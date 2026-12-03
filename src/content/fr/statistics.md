---
title: Calcul d'écart type et d'intervalle de confiance en ligne | CalcuDay
description: Collez une série de nombres et obtenez moyenne, médiane, quartiles, écart type d'échantillon ou de population, erreur type et intervalle de confiance à 90, 95 ou 99 %.
h1: Écart type et intervalle de confiance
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

## tips | Conseils
- Gardez le mode échantillon sauf si vous avez mesuré chaque individu. Le n − 1 corrige le biais lié à l'estimation de la moyenne.
- Pour diviser la marge par deux, il faut environ quatre fois plus de données.
- Une valeur extrême isolée ? Présentez plutôt la médiane et l'écart interquartile.

## faq | Questions fréquentes
### Que signifie un intervalle de confiance à 95 % ?
Si l'on répétait l'échantillonnage, environ 95 % des intervalles construits ainsi contiendraient la vraie moyenne.

### Pourquoi t plutôt que 1,96 ?
Parce que la dispersion réelle est inconnue et estimée. Au-delà d'une trentaine de valeurs, t se rapproche de 1,96.

### Les virgules décimales sont-elles acceptées ?
Oui, « 12,5 » est lu comme 12,5. Séparez alors les valeurs par des espaces ou des points-virgules.
