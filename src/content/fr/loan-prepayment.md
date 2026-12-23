---
title: Simulateur Remboursement Anticipé & IRA | CalcuDay
description: Calculez les intérêts économisés et les IRA d’un remboursement anticipé partiel (prêt immobilier ou conso). Comparez durée réduite et placement.
h1: Simulateur de remboursement anticipé
lead: Rembourser par anticipation rapporte exactement le taux du prêt, sans risque. Mais la banque peut prendre des indemnités et l'argent pourrait être placé. Le simulateur compare les trois.
---
## how | Mode d'emploi
1. Saisissez le capital restant dû, le taux annuel et le nombre de mois restants, indiqués sur le tableau d'amortissement.
2. Indiquez la somme remboursée maintenant et choisissez : garder la mensualité et finir plus tôt, ou garder la durée et payer moins chaque mois.
3. Dans la section des indemnités, le modèle France applique la règle légale : le plus bas entre 3 % du capital restant dû avant le remboursement et six mois d'intérêts sur la somme remboursée. Pour comparer avec un placement, renseignez un rendement annuel.

## formula | Méthode de calcul
```
mensualité   = capital × r ÷ (1 − (1 + r)^−n)      r = taux ÷ 12
même mensualité → nouveau capital remboursé jusqu'à zéro
même durée   → nouvelle mensualité sur n mois
IRA (France) = min(3 % × capital restant dû ; 6 × somme × r)
économie nette = intérêts évités − IRA
```
La comparaison avec un placement suppose qu'on dépense la même somme aujourd'hui : soit elle rembourse le prêt et les mensualités libérées sont placées, soit elle est placée directement avec les indemnités évitées.

## example | Exemple : 20 000 € sur un prêt de 180 000 €
À 3,6 % sur 200 mois, la mensualité est de 1 198 €. En remboursant **20 000 €** et en gardant la mensualité, le prêt se termine **29 mois plus tôt** et l'on économise **14 897 €** d'intérêts.

Les IRA sont plafonnées à six mois d'intérêts, soit **360 €**, bien en dessous du plafond de 3 % du capital restant dû (5 400 €). Il reste **14 537 €** de gain net. Face à un placement à 3 %, le remboursement reste devant d'environ **2 800 €**.

### Comparaison d'un remboursement partiel (prêt immo 180 000 € à 3,6 %, 200 mois)
Ce tableau compare l'impact d'un versement exceptionnel en conservant la même mensualité (**1 198 €/mois**) :

| Somme remboursée | Mois gagnés | Intérêts évités | IRA (plafond 6 mois) | Gain net |
| --- | --- | --- | --- | --- |
| 10 000 € | 15 mois | 7 829 € | 180 € | 7 649 € |
| 20 000 € | 29 mois | 14 897 € | 360 € | 14 537 € |
| 30 000 € | 43 mois | 21 266 € | 540 € | 20 726 € |
| 50 000 € | 69 mois | 32 122 € | 900 € | 31 222 € |

## tips | Conseils
- Beaucoup de contrats prévoient l'absence d'IRA en cas de vente liée à une mutation, un licenciement ou un décès.
- Un remboursement inférieur à 10 % du capital initial peut être refusé, sauf s'il s'agit du solde.
- Pensez à l'assurance emprunteur : si elle est calculée sur le capital restant, elle baisse aussi.
- Pour vérifier d'abord vos mensualités de crédit immobilier, utilisez le [simulateur de prêt immobilier](/fr/simulateur-pret-immobilier/) ; pour prioriser plusieurs crédits, passez au [plan de remboursement de dettes](/fr/plan-remboursement-dettes/).
- Avant d'arbitrer entre rembourser et placer, estimez le rendement futur de votre épargne avec le [calculateur d'intérêts composés](/fr/calculateur-interets-composes/).

## faq | Questions fréquentes
### Réduire la durée ou la mensualité ?
Réduire la durée économise beaucoup plus d'intérêts. Réduire la mensualité améliore le budget et le taux d'endettement.

### Les IRA existent-elles pour un crédit consommation ?
Elles sont limitées à 1 % du montant remboursé (0,5 % si moins d'un an reste) et interdites sous 10 000 € par an.

### Quand le placement gagne-t-il ?
Quand son rendement net d'impôt dépasse le taux réel du prêt, assurance comprise.

### Comment sont calculées les IRA en cas de remboursement partiel ?
En France, pour un prêt immobilier, les indemnités de remboursement anticipé sont plafonnées par la loi au plus bas entre 6 mois d'intérêts sur le capital remboursé et 3 % du capital restant dû avant le remboursement.

### Une banque peut-elle refuser un remboursement anticipé partiel ?
Oui, si le montant versé est inférieur ou égal à **10 % du capital initial** emprunté, sauf lorsqu'il s'agit du solde intégral du crédit. Pour un prêt initial de 200 000 €, le versement partiel doit donc dépasser 20 000 € (ou solder le prêt).

### L'assurance emprunteur baisse-t-elle après un remboursement anticipé ?
Cela dépend du mode de calcul du contrat. Si l'assurance est calculée sur le **capital restant dû**, la cotisation diminue automatiquement après le remboursement. Si elle est fixée sur le capital initial, elle ne baisse que si la durée du prêt est réduite.

### Comment utiliser un simulateur de remboursement anticipé pour un prêt immo ou conso ?
Saisissez le capital restant dû, le taux annuel nominal et les mois restants figurant sur votre tableau d'amortissement, puis entrez la somme à rembourser. Pour un prêt immo, les IRA suivent la règle des 6 mois / 3 % ; pour un crédit conso, elles sont limitées à 1 % (0,5 % à moins d'un an de la fin) et interdites sous 10 000 € par an.
