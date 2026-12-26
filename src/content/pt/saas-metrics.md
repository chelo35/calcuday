---
title: Calculadora SaaS: churn, LTV e CAC | CalcuDay
description: Calcule métricas de SaaS: churn, LTV, CAC e payback. Projete o MRR com expansão líquida e estime o valuation futuro pelo múltiplo de ARR.
h1: SaaS: churn, LTV e valuation
lead: O churn define em silêncio o teto de um negócio de assinatura. Informe clientes e preços para ver a economia unitária, para onde vai o MRR e quanto a empresa pode valer.
---
## how | Como usar
1. Informe os clientes pagantes, a receita mensal média por cliente (ARPA), o churn mensal e quantos clientes novos entram por mês.
2. Acrescente a expansão líquida (upgrades menos downgrades), a margem bruta e quanto custa conquistar um cliente (CAC).
3. Escolha o múltiplo de valuation e o horizonte. Compare a linha do MRR com a de “churn pela metade” e abra a tabela mês a mês.

## formula | As fórmulas de SaaS
A projeção anda mês a mês; a economia unitária usa fórmulas de equilíbrio:

```
MRR             = clientes × ARPA             ARR = MRR × 12
clientes seguintes = clientes × (1 − churn) + clientes novos
LTV             = ARPA × margem bruta ÷ churn mensal
LTV:CAC         = LTV ÷ CAC
payback do CAC  = CAC ÷ (ARPA × margem bruta)   em meses
NRR (anual)     = ((1 − churn) × (1 + expansão))^12
valuation       = ARR no fim × múltiplo
```

Como os cancelamentos crescem junto com a base, o crescimento desacelera até que as vendas apenas reponham o churn. Esse teto é clientes novos ÷ churn: 40 por mês com 3% de churn param perto de 1.333 clientes.

## example | Exemplo: um software B2B com 400 clientes
A empresa tem **400 clientes pagando R$ 150 por mês**: R$ 60.000 de MRR e **R$ 720.000 de ARR**. Perde **3%** dos clientes por mês, ganha **40 novos**, aumenta a receita por cliente em 1% ao mês e trabalha com 80% de margem bruta.

Cada cliente gera R$ 120 de margem por mês e fica cerca de 33 meses, então o **LTV é R$ 4.000**. Com **CAC de R$ 1.000**, a relação LTV:CAC é **4** e o custo de aquisição volta em cerca de **8 meses**. A retenção líquida de receita é de 78,2% ao ano.

Depois de **24 meses**, a base chega a uns 884 clientes e o ARR a R$ 2,02 milhões. A **5 vezes o ARR**, o valuation seria de aproximadamente **R$ 10,1 milhões**. Reduzir o churn para 1,5% dobra o LTV para R$ 8.000 e leva o valuation a cerca de R$ 12,5 milhões com o mesmo esforço de vendas.

### Como o churn mensal muda LTV, NRR e valuation (5× ARR em 24 meses)
| Churn mensal | Teto de clientes | LTV | NRR anual | ARR em 24 meses | Valuation (5× ARR) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1,5% | 2.667 | R$ 8.000 | 94,0% | R$ 2,49 mi | R$ 12,45 mi |
| 2,0% | 2.000 | R$ 6.000 | 88,4% | R$ 2,32 mi | R$ 11,60 mi |
| 3,0% | 1.333 | R$ 4.000 | 78,2% | R$ 2,02 mi | R$ 10,10 mi |
| 4,0% | 1.000 | R$ 3.000 | 69,0% | R$ 1,77 mi | R$ 8,85 mi |
| 5,0% | 800 | R$ 2.400 | 60,9% | R$ 1,56 mi | R$ 7,81 mi |

## tips | Alavancas de melhoria
- Combata o churn antes de comprar crescimento: cada ponto a menos eleva ao mesmo tempo o LTV e o teto de clientes.
- Mire em LTV:CAC de 3 ou mais e payback abaixo de 12 meses; abaixo disso, crescer queima mais caixa do que devolve.
- Planos anuais com desconto reduzem o churn e antecipam o caixa.
- Produto com recursos de IA? Estime o custo variável de API na [Calculadora de Tokens LLM e API](/pt/calculadora-custo-tokens-llm-api/) para proteger a margem bruta, ou simule reinvestir o lucro na [Calculadora de Juros Compostos](/pt/calculadora-juros-compostos/).

## faq | Perguntas frequentes
### Qual churn mensal é normal?
Em SaaS para pequenas empresas, 3% a 5% ao mês é comum; ferramentas para médias empresas buscam 1% a 2%, e contratos corporativos costumam ficar abaixo de 1%.

### Churn de clientes ou churn de receita?
O primeiro conta clientes perdidos; o segundo, MRR perdido. Com expansão, o churn de receita pode ficar negativo mesmo com clientes saindo.

### Qual múltiplo usar no valuation?
Depende de crescimento, retenção, margens e humor do mercado. Transações privadas de SaaS costumam sair entre 3 e 8 vezes o ARR; empresas que crescem rápido e têm NRR acima de 110% conseguem mais.

### Por que o LTV ignora a expansão?
A fórmula simples deixa o LTV conservador. A expansão entra na projeção do MRR, no NRR e no valuation.

### O que é uma relação LTV:CAC saudável?
Mire em uma relação LTV:CAC de 3× ou mais e um payback do CAC abaixo de 12 meses. Abaixo de 3×, adquirir clientes consome caixa rápido demais; acima de 5×, pode haver espaço para acelerar vendas e marketing.

### Qual o impacto de reduzir o churn pela metade no valuation?
No exemplo de 400 clientes com R$ 150 de ARPA e 40 novas contas por mês, baixar o churn de 3% para 1,5% dobra o LTV (de R$ 4.000 para R$ 8.000) e eleva o valuation em 24 meses de R$ 10,1 milhões para cerca de R$ 12,45 milhões sem gastar um centavo a mais em vendas.
