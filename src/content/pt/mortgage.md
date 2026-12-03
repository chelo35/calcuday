---
title: Simulador de financiamento imobiliário SAC e Price com amortização | CalcuDay
description: Simule parcela, juros totais e saldo devedor do financiamento imobiliário na Tabela Price ou SAC e veja quanto a amortização extra economiza. Grátis.
h1: Simulador de financiamento imobiliário com amortização extra
lead: Compare SAC e Tabela Price, veja quanto você pagará de juros ao longo do contrato e descubra quantos anos uma amortização extra pode cortar.
---
## how | Como usar o simulador
1. Informe o valor financiado (preço do imóvel menos a entrada), a taxa de juros e o prazo. Escolha SAC ou Tabela Price conforme a proposta do banco.
2. Em «Amortização extraordinária», inclua um valor fixo por mês ou um aporte único, como o saque do FGTS, e defina se o banco deve reduzir o prazo ou a parcela.
3. Toque em «Comparar A e B», troque o sistema de SAC para Price (ou mude a taxa) e veja a diferença de juros e de parcela lado a lado.

## formula | Como o cálculo é feito
Na **Tabela Price** a parcela é fixa:

```
Parcela = V × i / (1 − (1 + i)^−n)
i = taxa anual ÷ 12      n = prazo em meses
```

No **SAC** a amortização é sempre a mesma e os juros caem mês a mês:

```
Amortização = V ÷ n
Parcela do mês = Amortização + saldo devedor × i
```

Em ambos, os juros do mês incidem sobre o saldo devedor. Por isso cada real amortizado antes do prazo deixa de gerar juros até o fim do contrato.

## example | Exemplo: R$ 500 mil em 30 anos
Um financiamento de **R$ 500.000 a 11% ao ano em 30 anos** gera estes números:

- **Tabela Price:** parcela fixa de **R$ 4.761,62** e cerca de **R$ 1,21 milhão em juros**.
- **SAC:** primeira parcela de **R$ 5.972,22**, que cai todo mês, e juros totais de aproximadamente **R$ 827 mil**.

Agora some **R$ 1.000 por mês de amortização extra no SAC**, reduzindo o prazo. Os juros caem para perto de **R$ 482 mil**, uma economia de cerca de **R$ 345 mil (41,7%)**, e o imóvel fica quitado **12 anos e 6 meses antes**.

## tips | Dicas para pagar menos juros
- O CDC garante a redução proporcional dos juros quando você antecipa parcelas, sem multa. Peça ao banco o boleto de amortização extraordinária pelo aplicativo.
- Use o FGTS: ele pode ser aplicado para amortizar ou quitar o saldo devedor a cada dois anos, respeitadas as regras do Sistema Financeiro da Habitação.
- Compare propostas pelo CET, que inclui seguros MIP e DFI, taxa de administração e correção pela TR. O simulador mostra apenas juros e amortização.

## faq | Perguntas frequentes
### SAC ou Price: qual é melhor?
O SAC começa com parcela maior, mas o saldo cai mais rápido e o total de juros é menor. A Price tem parcela estável, mais fácil de caber no orçamento no início. Se a renda permitir, o SAC costuma sair mais barato.

### Reduzir prazo ou reduzir parcela ao amortizar?
Reduzir o prazo traz a maior economia de juros. Reduzir a parcela alivia o orçamento mensal, mas economiza menos. Teste os dois com o mesmo valor e compare.

### Meu banco informa taxa efetiva anual. O que eu coloco?
O simulador usa a taxa nominal dividida por 12. Se o contrato mostra a taxa efetiva, converta para a mensal com (1 + taxa anual)^(1/12) − 1 e escolha a opção «ao mês» para um resultado mais fiel.

### Por que a parcela do banco é um pouco maior?
A parcela do banco inclui seguros obrigatórios, taxa de administração e, em muitos contratos, a atualização do saldo pela TR. Esses itens não entram neste cálculo.
