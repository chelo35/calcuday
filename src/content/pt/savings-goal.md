---
title: Calculadora de meta de poupança | CalcuDay
description: Saiba quanto guardar mensalmente para comprar um carro ou casa. A calculadora considera inflação, rendimento anual esperado e saldo inicial.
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

### Aporte mensal para juntar R$ 100.000 em 5 anos (R$ 10.000 inicial)
| Rendimento anual | Aporte mensal necessário | Total aportado (c/ inicial) | Juros ganhos |
| --- | ---: | ---: | ---: |
| 0,0 % (parado) | R$ 1.500,00 | R$ 100.000 | R$ 0 |
| 6,0 % | R$ 1.246,55 | R$ 84.793 | R$ 15.207 |
| 8,0 % | R$ 1.169,47 | R$ 80.168 | R$ 19.832 |
| 10,5 % | R$ 1.077,88 | R$ 74.673 | R$ 25.327 |
| 12,0 % | R$ 1.025,33 | R$ 71.520 | R$ 28.480 |

## tips | Dicas
- Para metas de até três anos, prefira renda fixa com liquidez. A bolsa pode cair 20 % justamente no ano em que você precisa do dinheiro.
- Agende a transferência para o dia do salário. Aportar no início do mês rende um mês a mais.
- CDB e Tesouro pagam IR regressivo de 22,5 % a 15 %. Use a taxa líquida; LCI, LCA e poupança são isentas.
- Planeje o resto do seu orçamento: projete crescimento de longo prazo na [Calculadora de Juros Compostos](/pt/calculadora-juros-compostos/), veja o impacto do IPCA na [Calculadora de Inflação](/pt/calculadora-inflacao/) e, se a meta for a entrada de um imóvel, compare em [Alugar ou Comprar Imóvel](/pt/alugar-ou-comprar-imovel/).

## faq | Perguntas frequentes
### Devo considerar a inflação?
Sim, se a meta é um preço que sobe, como um carro. Não, se é um valor fixo.

### Que rendimento usar?
Para prazos curtos, a taxa atual de um CDB ou do Tesouro Selic líquida de IR. Para dez anos ou mais, a média de longo prazo de uma carteira diversificada.

### Para que serve aumentar o aporte?
Para começar com um valor menor e subir junto com o salário.

### Qual a diferença entre aportar no início ou no fim do mês?
Ao depositar no início do mês, cada aporte rende um mês inteiro a mais ao longo do prazo. Em metas longas ou com juros mais altos, essa antecipação reduz levemente o valor mensal necessário para atingir o mesmo objetivo.

### Qual o melhor tipo de investimento para metas de curto prazo?
Para prazos de até três anos, a renda fixa com liquidez e baixa volatilidade (como Tesouro Selic ou CDB de liquidez diária) costuma ser mais segura do que ações, evitando o risco de precisar resgatar o dinheiro durante uma queda do mercado.
