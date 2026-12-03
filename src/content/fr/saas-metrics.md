---
title: Calculateur SaaS – churn, LTV, retour sur CAC et valorisation | CalcuDay
description: Calculez l’ARR, la valeur vie client (LTV), le ratio LTV:CAC, le délai de retour sur CAC et la rétention nette, projetez le MRR et valorisez l’entreprise en multiple d’ARR.
h1: SaaS : churn, LTV & valorisation
lead: Le churn fixe en silence le plafond d’une entreprise d’abonnement. Saisissez vos clients et vos prix pour voir vos indicateurs unitaires, la trajectoire du MRR et la valeur possible de l’activité.
---
## how | Mode d’emploi
1. Saisissez le nombre de clients payants, le revenu mensuel moyen par client (ARPA), le churn mensuel et les nouveaux clients gagnés chaque mois.
2. Ajoutez l’expansion nette (montées en gamme moins rétrogradations), la marge brute et le coût d’acquisition d’un client (CAC).
3. Choisissez un multiple de valorisation et un horizon. Comparez la courbe du MRR à celle du « churn divisé par deux », puis ouvrez le tableau mensuel.

## formula | Les formules SaaS
La projection avance mois par mois ; les indicateurs unitaires reposent sur des formules d’équilibre :

```
MRR              = clients × ARPA              ARR = MRR × 12
clients suivants = clients × (1 − churn) + nouveaux clients
LTV              = ARPA × marge brute ÷ churn mensuel
LTV:CAC          = LTV ÷ CAC
retour sur CAC   = CAC ÷ (ARPA × marge brute)   en mois
NRR (annuel)     = ((1 − churn) × (1 + expansion))^12
valorisation     = ARR à l’horizon × multiple
```

Comme les départs augmentent avec la base, la croissance ralentit jusqu’à ce que les ventes compensent tout juste le churn. Ce plafond vaut nouveaux clients ÷ churn : 40 par mois avec 3 % de churn plafonnent vers 1 333 clients.

## example | Exemple : un logiciel B2B de 400 clients
L’éditeur compte **400 clients à 60 € par mois** : 24 000 € de MRR et **288 000 € d’ARR**. Il perd **3 %** de ses clients chaque mois, en gagne **40**, augmente le revenu par client de 1 % par mois et dégage 80 % de marge brute.

Un client rapporte 48 € de marge par mois et reste environ 33 mois : la **LTV est de 1 600 €**. Avec un **CAC de 450 €**, le ratio LTV:CAC atteint **3,6** et l’acquisition est remboursée en **9 mois** environ. La rétention nette du revenu est de 78,2 % par an.

Au bout de **24 mois**, la base compte près de 884 clients pour 808 170 € d’ARR. À **5 fois l’ARR**, l’entreprise vaudrait environ **4,04 millions d’euros**. Ramener le churn à 1,5 % double la LTV, à 3 200 €, et porte la valorisation à près de 4,98 millions avec le même effort commercial.

## tips | Leviers d’amélioration
- Réduisez le churn avant d’acheter de la croissance : chaque point gagné relève à la fois la LTV et le plafond de clients.
- Visez un LTV:CAC d’au moins 3 et un retour sur CAC inférieur à 12 mois ; en dessous, la croissance consomme plus de trésorerie qu’elle n’en rapporte.
- Les abonnements annuels avec remise réduisent le churn et avancent l’encaissement.

## faq | Questions fréquentes
### Quel churn mensuel est normal ?
Pour un SaaS destiné aux TPE, 3 à 5 % par mois est courant ; les outils pour ETI visent 1 à 2 %, et les contrats grands comptes restent souvent sous 1 %.

### Churn client ou churn de revenu ?
Le premier compte les clients perdus, le second le MRR perdu. Grâce à l’expansion, le churn de revenu peut devenir négatif même si des clients partent.

### Quel multiple retenir ?
Il dépend de la croissance, de la rétention, des marges et du marché. Les transactions privées de SaaS se situent souvent entre 3 et 8 fois l’ARR ; les entreprises à forte croissance avec plus de 110 % de NRR obtiennent davantage.

### Pourquoi la LTV ignore-t-elle l’expansion ?
La formule simple reste volontairement prudente. L’expansion est bien prise en compte dans la projection du MRR, le NRR et la valorisation.
