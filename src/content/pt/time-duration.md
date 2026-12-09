---
title: Calculadora de horas trabalhadas – horas entre dois horários e folha de ponto | CalcuDay
description: Calcule horas e minutos entre dois horários, some a semana com intervalo e jornada noturna, converta para horas decimais e calcule horas extras e pagamento.
h1: Calculadora de horas trabalhadas
lead: Quantas horas de 8:00 às 17:48, tirando o almoço? Digite uma jornada por linha e veja o total em horas e minutos, em decimal, as horas extras e o pagamento.
---
## how | Como usar
1. Escreva cada dia numa linha, com um rótulo se quiser: “Seg 08:00 - 17:48”. Também funcionam 8h00, 8.00 ou 0800. Para uma diferença de horários simples basta uma linha.
2. Informe o intervalo não pago e a partir de quantas horas ele vale. O arredondamento de 5, 6, 10 ou 15 minutos segue regras comuns de ponto.
3. Em “Horas extras e pagamento” ajuste a jornada semanal (44 h), o valor da hora e o adicional.

## formula | Como o cálculo é feito
```
jornada     = saída − entrada          (+24 h se a saída for antes)
trabalhado  = jornada − intervalo       (só nas jornadas longas)
decimal     = minutos ÷ 60              7 h 45 min = 7,75 h
horas extras = total − jornada semanal
pagamento   = horas normais × valor + extras × valor × adicional
```
Se a saída é anterior à entrada, a jornada passou da meia-noite: das 22:00 às 06:00 são oito horas.

## example | Exemplo: semana de 44 horas
Segunda, quarta e quinta das 8:00 às 17:48, terça até 18:30 e sexta até 17:00, com uma hora de almoço.

O total é **43 h 54 min**, ou **43,9 horas decimais**, abaixo das 44 horas semanais. A **R$ 20 por hora**, a semana vale **R$ 878**.

## tips | Dicas
- Pela CLT, jornadas acima de seis horas exigem intervalo de uma a duas horas; entre quatro e seis horas, 15 minutos.
- Variações de até cinco minutos no registro, limitadas a dez por dia, não contam como hora extra.
- O limite é de 2 horas extras por dia, salvo regime de compensação.

## faq | Perguntas frequentes
### Como converter minutos em horas decimais?
Divida por 60: 15 minutos são 0,25 h, 30 são 0,5 h e 48 minutos são 0,8 h.

### Dá para calcular jornada noturna?
Sim. Se a saída é antes da entrada, a calculadora considera que a jornada passou da meia-noite. Lembre que a hora noturna urbana tem 52 min 30 s.

### Posso colar horários de uma planilha?
Sim, desde que cada linha tenha horário de entrada e de saída.
