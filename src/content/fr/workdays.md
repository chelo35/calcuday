---
title: Calcul de jours ouvrés entre deux dates | CalcuDay
description: Comptez les jours ouvrés entre deux dates ou trouvez la date d'échéance après N jours ouvrés, en tenant compte des 11 jours fériés français, des week-ends, des congés et des heures travaillées.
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

## tips | Conseils
- Jours ouvrés (lundi-vendredi) et jours ouvrables (lundi-samedi) diffèrent : pour les ouvrables, réglez le week-end sur « dimanche seulement ».
- Le lundi de Pentecôte est souvent la journée de solidarité. Si votre entreprise le travaille, retirez-le des congés.
- L'Alsace-Moselle a deux jours fériés en plus (Vendredi saint et 26 décembre) : ajoutez-les comme congés.

## faq | Questions fréquentes
### Quels jours fériés sont pris en compte ?
Les 11 jours fériés nationaux : 1er janvier, lundi de Pâques, 1er et 8 mai, Ascension, lundi de Pentecôte, 14 juillet, 15 août, 1er et 11 novembre, 25 décembre.

### Les ponts sont-ils déduits ?
Non, ils dépendent de l'employeur. Ajoutez-les dans les jours de congé.

### Comment compter un préavis en jours ouvrés ?
Choisissez le mode échéance et indiquez le nombre de jours prévu par votre contrat.
