---
title: Calculadora Bitrate e Tamanho de Vídeo (4K) | CalcuDay
description: Converta o bitrate de vídeo (4K, 1080p, ProRes) ou podcast em tamanho por minuto/hora, tempo de upload e espaço necessário no disco ou nuvem.
h1: Bitrate de vídeo e podcast: armazenamento
lead: O bitrate define todo o resto: o tamanho de cada arquivo, o tempo de upload, a velocidade com que o HD ou a nuvem enchem e quanto tráfego o seu público consome.
---
## how | Como usar
1. Escolha um modelo pronto, como upload no YouTube em 1080p ou podcast em MP3, ou digite os bitrates de vídeo e áudio do seu codificador ou câmera.
2. Informe a duração de cada arquivo, quantos você publica por mês e quantas vezes cada um é tocado ou baixado.
3. Coloque sua velocidade de upload e por quanto tempo guarda os arquivos. Os cartões mostram tamanho, tempo de upload, acervo final e tráfego mensal.

## formula | A fórmula do bitrate
Bitrate é quantidade de dados por segundo. Conexões são medidas em bits e armazenamento em bytes; um byte tem oito bits:

```
bitrate total (Mbps)  = vídeo Mbps + áudio kbps ÷ 1000
tamanho (GB)          = bitrate total × segundos ÷ 8 ÷ 1000 × 1,01
tempo de upload (s)   = tamanho (GB) × 8000 ÷ upload em Mbps
acervo (GB)           = tamanho × arquivos por mês × meses
tráfego (GB/mês)      = tamanho × arquivos × plays por arquivo
```

O 1% cobre o contêiner (cabeçalhos e índices de MP4, MOV ou MP3). As unidades são decimais, como as de fabricantes de HD e provedores de nuvem: 1 GB = 1.000 MB.

## example | Exemplo: um canal com oito vídeos por mês
Um criador publica **8 vídeos de 20 minutos** por mês em 1080p, com **12 Mbps de vídeo e 384 kbps de áudio**. Cada arquivo tem **1,88 GB**, ou 5,63 GB por hora de gravação.

Com **20 Mbps de upload**, cada envio leva uns **13 minutos**. Guardando os originais por um ano, o acervo cresce 15 GB por mês e termina em **180 GB**. Se ele mesmo entregasse cada vídeo com 2.000 plays, o tráfego seria de **30 TB por mês**; é por isso que as plataformas recodificam para bitrates menores para quem assiste.

Em 4K a 45 Mbps, cada arquivo vai para 6,9 GB e o acervo anual para 660 GB. Já uma hora de podcast em áudio a 128 kbps ocupa só 58 MB.

## tips | Dicas de bitrate e armazenamento
- Envie no bitrate recomendado pela plataforma ou um pouco acima: ela recodifica de qualquer jeito, e um arquivo gigante só deixa o upload mais lento.
- Arquive em H.265 ou AV1: com a mesma qualidade eles pedem de 30% a 50% menos bitrate que o H.264.
- Para podcast falado, 96 a 128 kbps em MP3 ou 64 kbps em AAC mono bastam; música exige mais.

## faq | Perguntas frequentes
### Por que meu arquivo ficou com outro tamanho?
A maioria dos codificadores usa bitrate variável: cenas agitadas recebem mais dados e cenas paradas, menos. A calculadora usa a média informada.

### Qual a diferença entre Mbps e MB/s?
Mbps são megabits por segundo e MB/s, megabytes por segundo. Divida por oito: uma internet de 100 Mbps transfere cerca de 12,5 MB por segundo.

### Como descubro o bitrate de um vídeo?
Divida o tamanho do arquivo pela duração ou veja as configurações do codificador. Players como o VLC mostram o valor nas informações da mídia.

### O tempo de upload considera quedas de velocidade?
Não. Ele supõe a velocidade cheia da conexão. Wi-Fi, outros aparelhos e limites do servidor costumam somar de 10% a 30%.

### Qual o tamanho de 1 minuto ou 1 hora de vídeo 4K?
Em um bitrate típico do YouTube de 45 Mbps em 4K, 1 minuto ocupa cerca de 340 MB e 1 hora perto de 20,5 GB (com áudio e contêiner). Em H.265 ou AV1, o peso cai quase pela metade.
