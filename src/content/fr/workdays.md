---
title: Calcul de jours ouvrés entre deux dates | CalcuDay
description: Calculez les jours ouvrés entre deux dates ou une date d'échéance avec les 11 jours fériés français, week-ends, congés et heures de travail.
h1: Jours ouvrés entre deux dates
lead: Délai de livraison, préavis ou planning de projet : les ponts et jours fériés faussent vite le calcul. Indiquez deux dates et obtenez le nombre exact de jours et d'heures de travail.
---
## how | Mode d'emploi
1. Choisissez entre le nombre de jours ouvrés entre deux dates et la date d'échéance après un nombre de jours ouvrés.
2. Saisissez les dates, puis le calendrier des jours fériés et les jours de week-end.
3. Dans les options, décidez si la date de fin compte, retirez vos jours de congé et indiquez la durée quotidienne de travail.

## formula | Méthode de calcul
Le calendrier est parcouru jour par jour :

```
jours calendaires = fin − début + 1
jours ouvrés      = calendaires − week-ends − fériés en semaine − congés
heures            = jours ouvrés × heures par jour
échéance          = N-ième jour ouvré, le jour de départ comptant pour 1
```

Lundi de Pâques, Ascension et lundi de Pentecôte sont recalculés chaque année à partir de la date de Pâques.

## example | Exemple : un projet au premier trimestre 2027
Lancement le lundi **4 janvier 2027**, livraison le mercredi **31 mars**. Cela fait 87 jours calendaires, dont 24 de week-end.

Un seul jour férié tombe dans la période : le **lundi de Pâques, 29 mars**. Il reste **62 jours ouvrés**, soit **434 heures** sur la base de 7 heures par jour (35 heures par semaine).

En mode échéance, **30 jours ouvrés** à partir du 4 janvier mènent au **vendredi 12 février**, sans aucun jour férié en route.

### Jours ouvrés en France par trimestre (2027)
Sur les 11 jours fériés nationaux de 2027, 7 tombent en semaine (du lundi au vendredi) et 4 tombent un week-end (1er mai, 8 mai, 15 août et 25 décembre) :

| Période | Jours calendaires | Week-ends | Fériés en semaine | Jours ouvrés | Heures (7 h/j) |
| --- | --- | --- | --- | --- | --- |
| T1 2027 (janv.–mars) | 90 | 26 | 2 | 62 | 434 h |
| T2 2027 (avr.–juin) | 91 | 26 | 2 | 63 | 441 h |
| T3 2027 (juil.–sept.) | 92 | 26 | 1 | 65 | 455 h |
| T4 2027 (oct.–déc.) | 92 | 26 | 2 | 64 | 448 h |
| **Année 2027** | **365** | **104** | **7** | **254** | **1 778 h** |

## tips | Conseils
- Jours ouvrés (lundi-vendredi) et jours ouvrables (lundi-samedi) diffèrent : pour les ouvrables, réglez le week-end sur « dimanche seulement ».
- Le lundi de Pentecôte est souvent la journée de solidarité. Si votre entreprise le travaille, retirez-le des congés.
- L'Alsace-Moselle a deux jours fériés en plus (Vendredi saint et 26 décembre) : ajoutez-les comme congés.
- Pour gérer votre temps de travail complet, combinez ce calcul avec nos outils de [calcul des heures de travail](/fr/calcul-heures-travail/) et de [calcul des heures supplémentaires](/fr/calcul-heures-supplementaires/).

## faq | Questions fréquentes
### Quels jours fériés sont pris en compte ?
Les 11 jours fériés nationaux : 1er janvier, lundi de Pâques, 1er et 8 mai, Ascension, lundi de Pentecôte, 14 juillet, 15 août, 1er et 11 novembre, 25 décembre.

### Les ponts sont-ils déduits ?
Non, ils dépendent de l'employeur. Ajoutez-les dans les jours de congé.

### Comment compter un préavis en jours ouvrés ?
Choisissez le mode échéance et indiquez le nombre de jours prévu par votre contrat.

### Quelle est la différence entre jours ouvrés et jours ouvrables ?
Les jours ouvrés correspondent aux jours réellement travaillés dans l’entreprise, en général du lundi au vendredi (5 jours par semaine). Les jours ouvrables incluent le samedi (6 jours par semaine), hors dimanche et jours fériés.

### Comment convertir un nombre de jours ouvrés en heures de travail ?
Multipliez simplement le nombre de jours ouvrés obtenu par votre durée quotidienne de travail. Sur une base de 35 heures par semaine (7 heures par jour), 62 jours ouvrés représentent 434 heures de travail.
