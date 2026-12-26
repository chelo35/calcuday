---
title: Calculateur coût tokens LLM et API | CalcuDay
description: Estimez la facture mensuelle d’une API d’IA à partir des tokens par requête et du trafic. Comparez GPT, Claude, Gemini et DeepSeek, avec cache et remise batch.
h1: Coût des tokens LLM & API IA
lead: Décrivez une requête type et sa fréquence : le calculateur chiffre exactement cette charge sur 32 modèles récents d’OpenAI, Anthropic, Google, xAI, Mistral, Alibaba, DeepSeek, Amazon et Meta, avant que la facture n’arrive.
---
## how | Mode d’emploi
1. Choisissez le modèle envisagé, puis saisissez le nombre de tokens envoyés par requête (consignes, documents, historique) et le nombre de tokens générés en réponse.
2. Indiquez le volume de requêtes par jour et les jours actifs du mois. Si une partie du prompt se répète, précisez la part servie par le cache ; pour les traitements différés, choisissez le tarif batch.
3. Lisez les indicateurs puis le graphique en barres : chaque modèle traite la même charge, la comparaison est donc équitable. Le tableau reprend les tarifs au million de tokens.

## formula | Le calcul
Les fournisseurs facturent séparément l’entrée et la sortie, au million de tokens. L’entrée lue depuis le cache coûte beaucoup moins cher :

```
coût par requête = (entrée × (1 − part en cache) × prix d’entrée
                  + entrée × part en cache × prix cache
                  + sortie × prix de sortie) ÷ 1 000 000
coût mensuel     = coût par requête × requêtes par jour × jours
batch / creuses  = coût mensuel × 0,5
```

Certains modèles passent à une grille plus chère au-delà d’une longueur de prompt : Gemini 3.1 Pro après 200 000 tokens, Claude Haiku 5.5 après 100 000. L’outil applique la bonne grille selon votre entrée. Tous les tarifs sont centralisés dans un seul fichier daté ; la date de vérification s’affiche sous les résultats.

## example | Exemple : un assistant de support sur Claude Sonnet 5.5
Chaque réponse lit **3 000 tokens** et en écrit **800**. Avec **2 000 requêtes par jour** pendant 30 jours, on arrive à 60 000 appels et **228 millions de tokens par mois**.

Avec Claude Sonnet 5.5 (2 $ en entrée, 10 $ en sortie par million), une requête coûte 0,014 $, soit **840 $ par mois** et **14 $ les 1 000 requêtes**. La sortie ne représente qu’un cinquième des tokens mais **57,1 % de la facture**.

Mettre la moitié du prompt en cache ramène le total à **669 $** ; le mode batch le divise par deux, à **420 $**. La même charge coûterait environ 1 680 $ avec Opus 5.5 et seulement 34,20 $ avec le modèle le moins cher, Ministral 3 8B.

### Impact du cache et du mode batch (60 000 requêtes/mois, Claude Sonnet 5.5)
| Mode de facturation | Coût / requête | Coût / 1 000 requêtes | Facture mensuelle | Économie |
| --- | --- | --- | --- | --- |
| Standard (sans cache) | 0,0140 $ | 14,00 $ | 840,00 $ | — |
| 50 % du prompt en cache (0,10 $/M) | 0,0112 $ | 11,15 $ | 669,00 $ | −20,4 % |
| Mode batch / heures creuses (−50 %) | 0,0070 $ | 7,00 $ | 420,00 $ | −50,0 % |
| 50 % cache + mode batch | 0,0056 $ | 5,58 $ | 334,50 $ | −60,2 % |

## tips | Conseils pour réduire la facture
- Raccourcissez d’abord les réponses : un token de sortie économisé vaut trois à six tokens d’entrée.
- Placez en tête la partie longue et fixe du prompt, strictement identique d’un appel à l’autre, pour qu’elle soit mise en cache.
- Confiez les demandes simples à un petit modèle et réservez le grand aux cas difficiles ; ce routage divise souvent le coût par trois.
- Pour comparer une API facturée à l’usage avec l’hébergement d’un modèle open-weight sur vos propres cartes graphiques, passez au [calculateur VRAM GPU pour LLM](/fr/calculateur-vram-gpu-llm/). Si vous chiffrez la marge brute d’un produit IA par abonné, complétez avec le [calculateur SaaS (churn, LTV et valorisation)](/fr/calculateur-saas-churn-ltv-valorisation/).

## faq | Questions fréquentes
### Combien de tokens pour un mot français ?
Le français consomme un peu plus de tokens que l’anglais, environ 1,3 à 1,5 token par mot. Chaque fournisseur a son propre découpage : mesurez quelques requêtes réelles.

### Les tokens de raisonnement sont-ils facturés ?
Oui. Le raisonnement caché est facturé comme de la sortie chez les quatre fournisseurs. Ajoutez-le au nombre de tokens de sortie.

### Les prix incluent-ils la TVA ?
Non, ce sont des prix publics hors taxes en dollars. Une entreprise européenne autoliquide en général la TVA.

### Pourquoi DeepSeek coûte-t-il moins cher la nuit ?
DeepSeek applique un demi-tarif en dehors de ses heures de pointe. L’option batch / heures creuses simule ce cas.

### Quand le cache contextuel est-il vraiment rentable ?
Dès qu’un même préfixe long (consignes système, base documentaire, exemples) est renvoyé sur de nombreuses requêtes rapprochées dans le temps. Sur notre exemple à 3 000 tokens d’entrée, mettre la moitié du prompt en cache fait économiser 171 $ par mois sans modifier la qualité des réponses.

### Comment choisir entre API facturée au token et hébergement sur GPU ?
Une API reste généralement moins chère tant que le trafic est irrégulier ou modéré, car vous ne payez pas de serveur inactif. L’auto-hébergement devient intéressant lorsque la charge est élevée et constante, ou lorsque la confidentialité impose de garder les données sur votre propre infrastructure.
