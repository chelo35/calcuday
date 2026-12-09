---
title: Calcul d'heures de travail – durée entre deux heures et feuille d'heures | CalcuDay
description: Calculez la durée entre deux heures, totalisez une semaine de travail avec pauses et horaires de nuit, convertissez en heures centièmes et calculez les heures supplémentaires et le salaire.
h1: Calcul d'heures de travail
lead: Combien d'heures de 8 h 30 à 18 h, pause déjeuner déduite ? Saisissez un horaire par ligne et obtenez le total en heures et minutes, en centièmes, les heures supplémentaires et la paie.
---
## how | Mode d'emploi
1. Écrivez chaque journée sur une ligne, avec un libellé si vous voulez : « Lun 08:30 - 17:30 ». Les formats 8h30, 8.30 ou 0830 sont aussi reconnus. Pour une simple durée, une ligne suffit.
2. Indiquez la pause non payée et à partir de quelle durée de journée elle s'applique. L'arrondi à 5, 6, 10 ou 15 minutes reproduit les règles de pointage courantes.
3. Dans « Heures sup. et salaire », réglez la durée hebdomadaire (35 h), le taux horaire et la majoration.

## formula | Méthode de calcul
```
plage       = fin − début             (+24 h si la fin précède le début)
travaillé   = plage − pause            (au-delà de la durée choisie)
centièmes   = minutes ÷ 60             7 h 45 = 7,75 h
heures sup. = total − 35 h
salaire     = heures normales × taux + heures sup. × taux × majoration
```
Une heure de fin plus tôt que l'heure de début signifie que l'on a passé minuit.

## example | Exemple : une semaine type
Lundi et jeudi 8 h 30 – 17 h 30, mardi jusqu'à 18 h, mercredi 9 h – 17 h et vendredi 8 h 30 – 16 h 30, avec une heure de pause.

Total : **38 h 30**, soit **38,5 heures centièmes**. Au-delà de 35 heures, **3 h 30** sont des heures supplémentaires. À **14 € de l'heure** et 25 % de majoration, la semaine rapporte **551,25 €** brut.

## tips | Conseils
- Une pause de 20 minutes est obligatoire dès six heures de travail continu.
- La durée maximale est de 10 heures par jour et 48 heures sur une semaine.
- Les heures sup. se décomptent par semaine civile, du lundi 0 h au dimanche 24 h, sauf accord d'aménagement du temps de travail.

## faq | Questions fréquentes
### Comment convertir des minutes en centièmes ?
Divisez par 60 : 15 min = 0,25 h, 30 min = 0,5 h, 45 min = 0,75 h.

### Peut-on calculer un horaire de nuit ?
Oui. Si la fin est avant le début, l'outil considère que la plage passe minuit.

### Peut-on coller des horaires depuis un tableur ?
Oui, tant que chaque ligne contient une heure de début et une heure de fin.
