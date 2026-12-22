---
title: Calcul Heures de Travail avec Pause (Semaine) | CalcuDay
description: Calculez vos heures de travail par jour et semaine avec pause déduite, heures centièmes, heures sup. (35 h) et salaire brut estimé. Gratuit.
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

### Comment calculer ses heures de travail par semaine avec pause ?
Saisissez une ligne par jour (par exemple « Lun 08:30 - 17:30 ») et indiquez la durée de votre pause non payée. L'outil additionne automatiquement la semaine, déduit les pauses et convertit le total en heures centièmes.
