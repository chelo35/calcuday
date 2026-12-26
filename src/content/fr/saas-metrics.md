---
title: Calculateur SaaS : churn, LTV et CAC | CalcuDay
description: Calculez votre churn, LTV, CAC et ratio LTV:CAC. Projetez votre MRR et estimez la valorisation de votre SaaS selon un multiple de l’ARR.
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

### Sensibilité au taux de churn mensuel (400 clients initiaux, 24 mois, 5× ARR)
| Churn mensuel | LTV | Ratio LTV:CAC | Plafond clients | Clients à 24 mois | ARR à 24 mois | Valorisation (5×) |
| --- | --- | --- | --- | --- | --- | --- |
| 1,0 % | 4 800 € | 10,7 | 4 000 | 1 172 | 1 071 049 € | 5,36 M€ |
| 1,5 % | 3 200 € | 7,1 | 2 667 | 1 090 | 996 098 € | 4,98 M€ |
| 3,0 % | 1 600 € | 3,6 | 1 333 | 884 | 808 170 € | 4,04 M€ |
| 5,0 % | 960 € | 2,1 | 800 | 683 | 624 592 € | 3,12 M€ |

## tips | Leviers d’amélioration
- Réduisez le churn avant d’acheter de la croissance : chaque point gagné relève à la fois la LTV et le plafond de clients.
- Visez un LTV:CAC d’au moins 3 et un retour sur CAC inférieur à 12 mois ; en dessous, la croissance consomme plus de trésorerie qu’elle n’en rapporte.
- Les abonnements annuels avec remise réduisent le churn et avancent l’encaissement.
- Si votre produit repose sur l’IA ou le média, affinez vos coûts unitaires avec le [calculateur coût tokens LLM et API](/fr/calculateur-cout-tokens-llm-api/), le [calculateur VRAM GPU pour LLM](/fr/calculateur-vram-gpu-llm/) et le [calculateur débit vidéo et stockage](/fr/calculateur-debit-video-stockage/).

## faq | Questions fréquentes
### Quel churn mensuel est normal ?
Pour un SaaS destiné aux TPE, 3 à 5 % par mois est courant ; les outils pour ETI visent 1 à 2 %, et les contrats grands comptes restent souvent sous 1 %.

### Churn client ou churn de revenu ?
Le premier compte les clients perdus, le second le MRR perdu. Grâce à l’expansion, le churn de revenu peut devenir négatif même si des clients partent.

### Quel multiple retenir ?
Il dépend de la croissance, de la rétention, des marges et du marché. Les transactions privées de SaaS se situent souvent entre 3 et 8 fois l’ARR ; les entreprises à forte croissance avec plus de 110 % de NRR obtiennent davantage.

### Pourquoi la LTV ignore-t-elle l’expansion ?
La formule simple reste volontairement prudente. L’expansion est bien prise en compte dans la projection du MRR, le NRR et la valorisation.

### Comment calculer un taux de churn mensuel ?
Divisez le nombre de clients perdus sur le mois par le nombre de clients actifs au début de la période, puis multipliez par 100. Par exemple, perdre 12 clients sur une base de 400 représente un taux de churn mensuel de 3 %. Pensez à exclure les nouveaux inscrits du mois du dénominateur.

### Quel est le ratio LTV:CAC et le délai de retour sur CAC idéaux ?
En SaaS, on recherche généralement un ratio LTV:CAC d’au moins 3 et un remboursement du coût d’acquisition (payback CAC) inférieur à 12 mois. Un ratio trop bas indique que la croissance consomme trop de trésorerie ; au-delà de 5, il est souvent possible d’investir davantage en acquisition pour accélérer.
