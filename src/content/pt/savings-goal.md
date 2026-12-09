---
title: Calculadora de meta de poupança – quanto guardar por mês | CalcuDay
description: Descubra quanto precisa guardar por mês para chegar a uma meta numa data, contando o que já tem, o rendimento, a inflação e aportes que sobem todo ano, com plano ano a ano.
h1: Calculadora de meta de poupança
lead: A entrada do apartamento, um carro, uma viagem. Defina o valor e a data, e a calculadora mostra quanto guardar por mês e quanto os juros vão cobrir.
---
## how | Como usar
1. Informe a meta, quanto já tem guardado e o prazo em anos. Frações valem: 2,5 anos são trinta meses.
2. Escolha um rendimento anual realista. Poupança, CDB, Tesouro Selic e ações rendem e oscilam de formas bem diferentes.
3. Se o preço da meta vai subir, marque “em dinheiro de hoje” e informe a inflação. Em Aportes dá para aumentar o valor todo ano e escolher o dia do aporte.

## formula | Como o cálculo é feito
```
taxa mensal i  = (1 + rendimento anual)^(1/12) − 1
meta no prazo  = meta × (1 + inflação)^anos     (só em dinheiro de hoje)
falta          = meta no prazo − saldo × (1 + i)^n
aporte         = falta ÷ Σ (1 + aumento)^ano(t) × (1 + i)^(n − t)
```
Cada aporte rende pelos meses que faltam; o aumento anual multiplica os aportes seguintes.

## example | Exemplo: R$ 100.000 em cinco anos
Com **R$ 10.000** guardados e **10,5 %** ao ano, você precisa de **R$ 1.077,88 por mês**, cerca de R$ 249 por semana.

Os juros contribuem com **R$ 25.327**, um quarto do valor final. Sem rendimento nenhum, seriam necessários **R$ 1.500** por mês.

## tips | Dicas
- Para metas de até três anos, prefira renda fixa com liquidez. A bolsa pode cair 20 % justamente no ano em que você precisa do dinheiro.
- Agende a transferência para o dia do salário. Aportar no início do mês rende um mês a mais.
- CDB e Tesouro pagam IR regressivo de 22,5 % a 15 %. Use a taxa líquida; LCI, LCA e poupança são isentas.

## faq | Perguntas frequentes
### Devo considerar a inflação?
Sim, se a meta é um preço que sobe, como um carro. Não, se é um valor fixo.

### Que rendimento usar?
Para prazos curtos, a taxa atual de um CDB ou do Tesouro Selic líquida de IR. Para dez anos ou mais, a média de longo prazo de uma carteira diversificada.

### Para que serve aumentar o aporte?
Para começar com um valor menor e subir junto com o salário.
