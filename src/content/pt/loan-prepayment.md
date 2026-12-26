---
title: Simulador de amortização antecipada | CalcuDay
description: Simulador de amortização antecipada para crédito pessoal, automóvel ou imobiliário. Compare a redução de prazo com o rendimento de um investimento.
h1: Simulador de amortização antecipada
lead: Amortizar uma dívida rende exatamente a taxa do financiamento, sem risco. Mas e se o dinheiro rendesse mais investido? O simulador coloca tudo lado a lado.
---
## how | Como usar
1. Informe o saldo devedor, a taxa de juros anual e quantas parcelas faltam. Tudo isso aparece no extrato do financiamento.
2. Digite o valor que vai amortizar agora e escolha: manter a parcela e reduzir o prazo, ou manter o prazo e reduzir a parcela.
3. No Brasil o Código de Defesa do Consumidor garante a redução proporcional dos juros sem multa, por isso o modelo Brasil não cobra tarifa. Para comparar com um investimento, informe o rendimento anual esperado.

## formula | Como o cálculo é feito
```
parcela (Price) = saldo × r ÷ (1 − (1 + r)^−n)      r = taxa ÷ 12
reduzir prazo   → mesma parcela sobre o novo saldo até zerar
reduzir parcela → nova parcela sobre (saldo − amortização) em n meses
economia        = juros sem amortizar − juros depois de amortizar
```
Na comparação com o investimento, o mesmo valor sai do bolso hoje: as parcelas economizadas são investidas mês a mês, ou o valor é investido de uma vez.

## example | Exemplo: amortizar R$ 30.000 de R$ 250.000
A 11,5 % ao ano e 300 parcelas restantes, a parcela é de R$ 2.541. Amortizando **R$ 30.000** e mantendo a parcela, o financiamento termina **114 meses antes** e você economiza **R$ 260.756** de juros.

Com juros altos e prazo longo, cada real amortizado no começo pesa muito. Contra um investimento a 10 % ao ano, amortizar fica bem à frente.

### Comparativo: reduzir prazo vs. reduzir parcela (R$ 250.000 · 11,5 % a.a. · 300 meses)
Na tabela Price, a parcela inicial é de **R$ 2.541** e o total de juros sem amortizar chega a **R$ 512.352**:

| Amortização extra | Meses economizados (prazo) | Juros economizados (prazo) | Nova parcela (reduzindo parcela) | Juros economizados (parcela) |
| --- | --- | --- | --- | --- |
| R$ 10.000 | 53 meses | R$ 124.933 | R$ 2.440 | R$ 20.494 |
| R$ 20.000 | 88 meses | R$ 204.078 | R$ 2.338 | R$ 40.988 |
| R$ 30.000 | 114 meses | R$ 260.756 | R$ 2.236 | R$ 61.482 |
| R$ 50.000 | 152 meses | R$ 338.431 | R$ 2.033 | R$ 102.470 |

## tips | Dicas
- Neste simulador a tabela é Price. No SAC a parcela já cai todo mês e a economia é um pouco menor, mas a lógica é a mesma.
- O FGTS pode ser usado para amortizar financiamento habitacional a cada dois anos, respeitadas as regras da Caixa.
- O seguro MIP costuma ser calculado sobre o saldo, então também diminui.
- Para planejar o contrato inteiro, veja o [simulador de financiamento imobiliário](/pt/simulador-financiamento-imobiliario/), compare outras dívidas na [calculadora para quitar dívidas](/pt/calculadora-quitar-dividas/) e projete aplicações na [calculadora de juros compostos](/pt/calculadora-juros-compostos/).

## faq | Perguntas frequentes
### Reduzir prazo ou parcela?
Reduzir o prazo economiza muito mais juros. Reduzir a parcela alivia o orçamento mensal.

### O banco pode cobrar multa?
Não para consumidores: o CDC garante a quitação ou amortização com redução proporcional dos juros.

### Quando investir vale mais?
Quando o rendimento líquido de imposto supera o custo efetivo total do financiamento.

### Qual a diferença entre amortizar na tabela Price e na SAC?
Na tabela Price, a parcela é fixa e o saldo devedor cai mais devagar nos primeiros anos, por isso antecipar valores gera uma economia de juros maior. No sistema SAC, a amortização mensal já é constante e a parcela diminui mês a mês, então o ganho adicional ao antecipar costuma ser menor, embora ainda vantajoso quando o juro supera o rendimento líquido de uma aplicação.

### Funciona para financiamento de automóvel ou crédito pessoal?
Sim. Basta informar o saldo devedor atual, a taxa de juros anual e o número de parcelas restantes do contrato, seja imóvel, financiamento de veículo (crédito automóvel) ou crédito pessoal. No Brasil, a regra de redução proporcional de juros sem multa também vale para esses contratos.
