---
title: Calcul Débit Vidéo & Taille de Fichier (4K) | CalcuDay
description: Calculez la taille d’un fichier vidéo (4K, 1080p, ProRes) ou podcast à partir du débit (bitrate), le temps d’envoi et le stockage nécessaire. Gratuit.
h1: Débit vidéo & podcast : calcul du stockage
lead: Le débit (bitrate) commande tout le reste : poids de chaque fichier, durée de l’envoi, vitesse à laquelle se remplit votre disque ou votre stockage cloud et volume de trafic consommé par votre audience.
---
## how | Mode d’emploi
1. Choisissez un préréglage, par exemple un envoi YouTube en 1080p ou un podcast MP3, ou saisissez les débits vidéo et audio de votre encodeur ou de votre caméra.
2. Indiquez la durée d’un fichier, le nombre de publications par mois et le nombre de lectures de chacune.
3. Ajoutez votre débit montant et la durée de conservation. Les cartes donnent la taille, le temps d’envoi, la médiathèque finale et le trafic mensuel.

## formula | La formule du débit
Le débit est une quantité de données par seconde. Les connexions se mesurent en bits, le stockage en octets, et un octet vaut huit bits :

```
débit total (Mb/s)  = vidéo Mb/s + audio kb/s ÷ 1000
taille (Go)         = débit total × secondes ÷ 8 ÷ 1000 × 1,01
temps d’envoi (s)   = taille (Go) × 8000 ÷ débit montant (Mb/s)
médiathèque (Go)    = taille × fichiers par mois × mois
trafic (Go/mois)    = taille × fichiers × lectures par fichier
```

Le 1 % couvre l’enveloppe du conteneur (en-têtes et index MP4, MOV ou MP3). Les tailles sont décimales, comme chez les fabricants de disques et les hébergeurs : 1 Go = 1 000 Mo.

## example | Exemple : une chaîne YouTube à huit vidéos par mois
Un vidéaste publie **8 vidéos de 20 minutes** par mois, en 1080p à **12 Mb/s pour l’image et 384 kb/s pour le son**. Chaque fichier pèse **1,88 Go**, soit 5,63 Go par heure de rush.

Avec **20 Mb/s en upload**, chaque envoi prend environ **13 minutes**. S’il garde ses fichiers un an, il ajoute 15 Go par mois et termine à **180 Go**. S’il diffusait lui-même chaque vidéo vue 2 000 fois, le trafic atteindrait **30 To par mois** : c’est pour cela que les plateformes réencodent à des débits plus bas pour les spectateurs.

En 4K à 45 Mb/s, chaque fichier passe à 6,9 Go et l’archive annuelle à 660 Go. À l’inverse, une heure de podcast audio à 128 kb/s ne pèse que 58 Mo.

### Tableau de référence : débit vidéo, poids par minute/heure et temps d’envoi
Valeurs décimales (`1 Go = 1 000 Mo`), enveloppe conteneur `+1 %` incluse :

| Format / Préréglage | Débit vidéo + audio | Poids / 1 min | Poids / 1 h | Temps d’envoi (20 Mb/s) |
| --- | --- | --- | --- | --- |
| Podcast MP3 | 128 kb/s (audio seul) | 1,0 Mo | 58 Mo | 23 s |
| 720p30 | 5 Mb/s + 192 kb/s | 39 Mo | 2,36 Go | 16 min |
| 1080p30 | 12 Mb/s + 384 kb/s | 94 Mo | 5,63 Go | 38 min |
| 1080p60 | 20 Mb/s + 384 kb/s | 154 Mo | 9,26 Go | 62 min |
| 4K30 | 45 Mb/s + 384 kb/s | 344 Mo | 20,63 Go | 138 min |
| ProRes 422 (1080p) | 147 Mb/s + 1 536 kb/s | 1 125 Mo | 67,51 Go | 450 min |

### Outils IA & technologie associés
- Estimez le budget API de vos modèles de langage avec le [calculateur de coût tokens LLM](/fr/calculateur-cout-tokens-llm-api/).
- Dimensionnez la mémoire graphique nécessaire à l’inférence locale via le [calculateur VRAM GPU](/fr/calculateur-vram-gpu-llm/).

## tips | Conseils débit et stockage
- Envoyez au débit recommandé par la plateforme ou légèrement au-dessus : elle réencode de toute façon, et un fichier énorme ne fait que ralentir l’envoi.
- Archivez en H.265 ou AV1 : à qualité égale, ils demandent environ 30 à 50 % de débit en moins que le H.264.
- Pour un podcast parlé, 96 à 128 kb/s en MP3 ou 64 kb/s en AAC mono suffisent ; la musique en exige davantage.

## faq | Questions fréquentes
### Pourquoi mon fichier n’a-t-il pas la taille calculée ?
La plupart des encodeurs travaillent en débit variable : les scènes agitées reçoivent plus de données, les plans calmes moins. L’outil utilise le débit moyen saisi.

### Quelle différence entre Mb/s et Mo/s ?
Mb/s signifie mégabits par seconde, Mo/s mégaoctets par seconde. Divisez par huit : une connexion à 100 Mb/s transfère environ 12,5 Mo par seconde.

### Comment connaître le débit d’une vidéo ?
Divisez la taille du fichier par sa durée, ou regardez les réglages de l’encodeur. VLC l’affiche aussi dans les informations sur le média.

### Le temps d’envoi tient-il compte des ralentissements ?
Non, il suppose la pleine vitesse de la ligne. Le Wi-Fi, les autres appareils et les limites du serveur ajoutent souvent 10 à 30 %.

### Quel est le poids d’une minute ou d’une heure de vidéo 4K ?
À un débit YouTube typique de 45 Mb/s en 4K, une minute pèse environ 340 Mo et une heure près de 20,5 Go (audio et conteneur compris). En H.265 ou AV1, comptez presque la moitié.

### Quel débit utiliser pour un podcast audio ?
Pour un podcast parlé, **96 à 128 kb/s en MP3** ou **64 kb/s en AAC mono** suffisent largement (environ **58 Mo par heure** à 128 kb/s). Pour la musique, privilégiez 192 à 320 kb/s.

### Combien d’espace prend une heure de vidéo 1080p, 4K ou immersive ?
En 1080p à 12 Mb/s, une heure pèse **5,63 Go** ; en 4K à 45 Mb/s, elle atteint **20,63 Go**. Une vidéo immersive ou à très haut débit peut dépasser ce seuil — saisissez son débit exact (en Mb/s) pour connaître le poids précis.

### Comment calculer le temps d’envoi (upload) d’un fichier vidéo ?
Utilisez la formule `temps (s) = taille (Go) × 8 000 ÷ débit montant (Mb/s)`. Par exemple, un fichier 4K d’une heure (**20,63 Go**) envoyé à **20 Mb/s** demande environ **138 minutes** (plus 10 à 30 % en cas de ralentissement Wi-Fi).
