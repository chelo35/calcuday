---
title: Calculateur VRAM GPU pour LLM | CalcuDay
description: Quelle mémoire GPU pour un modèle 7B ou 70B en FP16, FP8 ou INT4 ? Nombre de cartes A100/H100/H200, coût mensuel dans le cloud et vitesse de génération estimée.
h1: VRAM GPU & serveur IA
lead: Indiquez la taille du modèle, la précision et la longueur de contexte : vous obtenez la mémoire vidéo nécessaire, le nombre de GPU à louer et la facture mensuelle correspondante.
---
## how | Mode d’emploi
1. Choisissez une taille de modèle de 7B à 405B ou saisissez votre nombre de paramètres, puis la précision des poids et l’usage : inférence, LoRA ou fine-tuning complet.
2. Réglez la longueur de contexte et le nombre d’utilisateurs simultanés. Le groupe « architecture » contient les couches et la largeur KV, préremplies par les modèles types.
3. Sélectionnez le GPU : sa mémoire et un prix horaire courant se remplissent seuls. Remplacez le prix par celui de votre hébergeur et lisez le nombre de cartes et le coût.

## formula | Méthode de calcul
La mémoire totale additionne quatre postes (en Go, paramètres en milliards) :

```
poids       = paramètres × octets par poids   (FP16 = 2, FP8 = 1, INT4 ≈ 0,56)
cache KV    = 2 × couches × largeur KV × octets KV × contexte × utilisateurs ÷ 10⁹
entraînement = complet : paramètres × (16 − octets)   LoRA : paramètres × 0,16
total       = (poids + cache KV + entraînement) × (1 + marge)
GPU         = arrondi supérieur (total ÷ mémoire par GPU)
vitesse     ≈ bande passante × GPU × 0,7 ÷ octets lus par token
```

Un fine-tuning complet avec Adam demande environ 16 octets par paramètre : poids, gradients, deux moments de l’optimiseur et une copie maîtresse en FP32. La vitesse affichée est un plafond pour un seul utilisateur, car chaque token oblige à relire tous les poids en mémoire.

## example | Exemple : un modèle 70B sur H100
Un **modèle 70B en FP16** occupe **140 Go** rien que pour ses poids. Un contexte de 8 192 tokens pour un utilisateur ajoute 2,7 Go de cache KV ; avec 10 % de marge on atteint **157 Go**, soit **deux H100 de 80 Go** remplies à 98 %.

À 3,49 $ l’heure par GPU, allumées tout le mois (730 heures), la facture s’élève à **5 095 $**. En **INT4**, le besoin tombe à 46 Go : une seule H100 suffit, le coût passe à 2 548 $ et le plafond de vitesse grimpe d’environ 33 à 56 tokens par seconde.

Pour 32 utilisateurs simultanés, chacun a son propre cache KV : il faut alors 248 Go, donc quatre cartes.

### Comparatif mémoire et coût H100 (modèle 70B, contexte 8 192 tokens, marge 10 %)
| Configuration | Poids | Cache KV | Total (+10 %) | H100 (80 Go) | Coût mensuel (730 h) |
| --- | --- | --- | --- | --- | --- |
| 70B FP16 · 1 utilisateur | 140 Go | 2,7 Go | 157 Go | 2 cartes | 5 095 $ |
| 70B FP8 · 1 utilisateur | 70 Go | 2,7 Go | 80 Go | 1 carte | 2 548 $ |
| 70B INT4 · 1 utilisateur | 39,2 Go | 2,7 Go | 46,1 Go | 1 carte | 2 548 $ |
| 70B FP16 · 32 utilisateurs | 140 Go | 86,4 Go | 249 Go | 4 cartes | 10 191 $ |

## tips | Bonnes pratiques
- Gardez de la marge : les serveurs d’inférence réservent de la mémoire pour regrouper les requêtes, et une carte pleine à 98 % refusera les longs prompts.
- Essayez le FP8 avant l’INT4. Il divise la mémoire par deux avec une perte de qualité minime ; l’INT4 peut dégrader le raisonnement des petits modèles.
- Avec beaucoup d’utilisateurs, le cache KV domine : cache en FP8, contextes plus courts ou paged attention libèrent plus que des cartes plus grosses.
- Pour comparer la location de GPU avec une facturation à l’usage, utilisez le [calculateur coût tokens LLM et API](/fr/calculateur-cout-tokens-llm-api/). Pour modéliser la rentabilité d’un produit IA ou le stockage média associé, voyez aussi le [calculateur SaaS (churn, LTV et valorisation)](/fr/calculateur-saas-churn-ltv-valorisation/) et le [calculateur débit vidéo et stockage](/fr/calculateur-debit-video-stockage/).

## faq | Questions fréquentes
### Peut-on faire tourner un modèle 8B sur une carte grand public ?
Oui. En INT4 il lui faut environ 6 Go ; une RTX 4090 de 24 Go laisse de la place pour de longs contextes. En FP16, comptez environ 19 Go.

### D’où viennent les prix horaires ?
Ce sont des médianes de prix à la demande relevées par des comparateurs de GPU en décembre 2026. Les offres spot, réservées ou des grands clouds varient beaucoup : saisissez votre tarif.

### Un fine-tuning LoRA tient-il sur une seule carte ?
Le plus souvent. LoRA gèle le modèle de base et n’entraîne que de petits adaptateurs : environ 18 Go pour un 7B. Le QLoRA permet d’aller plus loin.

### La vitesse en tokens est-elle exacte ?
Non, c’est un plafond théorique qui ignore calcul, interconnexion et logiciel. En pratique, un utilisateur obtient souvent 50 à 80 % de cette valeur.

### Comment le cache KV fait-il exploser la VRAM avec plusieurs utilisateurs ?
Chaque conversation active maintient son propre cache KV proportionnel à la longueur du contexte et au nombre de couches du modèle. Sur un 70B en contexte 8 192 tokens, passer de 1 à 32 utilisateurs simultanés fait grimper le cache KV de 2,7 Go à environ 86 Go, ce qui oblige à doubler le nombre de H100.

### Quelle précision choisir entre FP16, FP8 et INT4 ?
Le FP16 sert de référence sans perte, mais coûte cher en mémoire. Le FP8 offre aujourd’hui le meilleur compromis sur les GPU récents (H100, H200) : moitié moins de VRAM pour une qualité quasiment inchangée. L’INT4 devient précieux sur des cartes à 24 Go ou 48 Go, en acceptant une légère dégradation possible sur les raisonnements complexes.
