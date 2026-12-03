---
title: Calculadora de VRAM de GPU para LLM – A100, H100 e custo na nuvem | CalcuDay
description: Quanta memória de GPU um modelo de 7B ou 70B precisa em FP16, FP8 ou INT4? Veja quantas A100/H100/H200 alugar, o custo mensal na nuvem e a velocidade estimada.
h1: VRAM de GPU e servidor para IA
lead: Informe o tamanho do modelo, a precisão e o contexto para ver quanta memória de vídeo um modelo de linguagem ocupa, quantas GPUs serão necessárias e quanto custa alugá-las por mês.
---
## how | Como usar
1. Escolha um tamanho de modelo entre 7B e 405B ou digite o número de parâmetros. Depois, defina a precisão dos pesos e o uso: inferência, LoRA ou ajuste fino completo.
2. Ajuste o contexto e os usuários simultâneos. O grupo de arquitetura traz camadas e largura KV, preenchidas pelos modelos prontos.
3. Escolha a GPU: memória e um preço por hora típico entram sozinhos. Troque o preço pela cotação do seu provedor e leia a quantidade de placas e o custo mensal.

## formula | Como a VRAM é estimada
A memória total soma quatro partes (em GB, parâmetros em bilhões):

```
pesos       = parâmetros × bytes por peso   (FP16 = 2, FP8 = 1, INT4 ≈ 0,56)
cache KV    = 2 × camadas × largura KV × bytes KV × contexto × usuários ÷ 10⁹
treino      = completo: parâmetros × (16 − bytes)   LoRA: parâmetros × 0,16
total       = (pesos + cache KV + treino) × (1 + folga)
GPUs        = arredondar para cima (total ÷ memória por GPU)
velocidade  ≈ banda × GPUs × 0,7 ÷ bytes lidos por token
```

O ajuste fino completo com Adam pede cerca de 16 bytes por parâmetro: pesos, gradientes, dois momentos do otimizador e uma cópia mestre em FP32. A velocidade é um teto para um único usuário, porque gerar cada token exige ler todos os pesos da memória.

## example | Exemplo: um modelo de 70B em H100
Um **modelo de 70B em FP16** ocupa **140 GB** só com os pesos. Um contexto de 8.192 tokens para um usuário soma 2,7 GB de cache KV e, com 10% de folga, o total chega a **157 GB**: duas **H100 de 80 GB** com 98% da memória ocupada.

A US$ 3,49 por hora de GPU, ligadas o mês todo (730 horas), a conta fica em **US$ 5.095**. Quantizando para **INT4**, a necessidade cai para 46 GB: uma única H100 resolve, o custo vai a US$ 2.548 e o teto de velocidade sobe de cerca de 33 para 56 tokens por segundo.

Para 32 usuários ao mesmo tempo, cada um com seu cache KV, seriam necessários 248 GB, ou seja, quatro placas.

## tips | Dicas de dimensionamento
- Deixe folga: servidores de inferência reservam memória para agrupar requisições, e uma placa com 98% ocupados recusa prompts longos.
- Teste FP8 antes de INT4. Ele corta a memória pela metade com perda mínima de qualidade; INT4 pode prejudicar o raciocínio de modelos pequenos.
- Com muitos usuários, o cache KV domina: cache em FP8, contextos menores ou paged attention liberam mais memória do que placas maiores.

## faq | Perguntas frequentes
### Dá para rodar um modelo de 8B numa placa de vídeo comum?
Dá. Em INT4 ele precisa de uns 6 GB, então uma RTX 4090 de 24 GB sobra para contextos longos. Em FP16 são cerca de 19 GB.

### De onde vêm os preços por hora?
São medianas de preços sob demanda levantadas por comparadores de GPU em dezembro de 2026. Instâncias spot, reservadas ou de grandes nuvens variam muito; informe o seu preço.

### Um ajuste fino LoRA cabe em uma placa?
Quase sempre. O LoRA congela o modelo base e treina adaptadores pequenos: um 7B pede uns 18 GB. Com QLoRA cabem modelos ainda maiores.

### A velocidade em tokens é exata?
Não. É um teto teórico que ignora computação, interconexão e software. Na prática, um usuário costuma obter de 50% a 80% desse valor.
