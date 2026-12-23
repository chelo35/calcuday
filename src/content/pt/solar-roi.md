---
title: Calculadora de Energia Solar: Payback & Retorno | CalcuDay
description: Calcule o retorno da energia solar fotovoltaica. Veja o payback, economia em 25 anos e a TIR considerando a Lei 14.300 e o consumo simultâneo de energia.
h1: Calculadora de Energia Solar Fotovoltaica e Retorno
lead: Painéis no telhado são um investimento de décadas. Veja em que ano o sistema se paga e quanto ele rende até o fim da vida útil.
---
## how | Passo a passo
1. Digite a potência em kWp, o preço total do orçamento com instalação e, se houver, o desconto ou subsídio em porcentagem.
2. Informe a geração anual por kWp da sua cidade, a tarifa de energia com impostos, quanto vale cada kWh injetado depois da Lei 14.300 e a parte consumida no momento da geração.
3. Veja o tempo de retorno. No gráfico de fluxo de caixa, é onde a linha cruza o zero. A tabela mostra geração e economia ano a ano.

## formula | Como é calculado
Cada ano é simulado separadamente para incluir o desgaste dos painéis e o reajuste da conta:

```
geração(a)  = kWp × geração por kWp × (1 − perda)^(a−1)
economia(a) = (geração × consumo simultâneo × tarifa
             + geração × parte injetada × valor do crédito
             − manutenção) × (1 + reajuste)^(a−1)
fluxo       = −investimento líquido + Σ economias
TIR         = taxa que zera o valor presente dos fluxos
```

A energia usada na hora vale a tarifa cheia. A injetada vale menos, porque desde 2023 paga-se parte do fio B sobre ela.

## example | Exemplo: 5 kWp em Minas Gerais
Um sistema de **5 kWp** custa **R$ 21.000**. Com **1.450 kWh por kWp**, gera **7.250 kWh** no primeiro ano. A família consome 70 % na hora, economizando R$ 0,85 por kWh, e injeta o resto, que gera crédito de R$ 0,55. Descontando R$ 400 de limpeza e manutenção, a economia é de **R$ 5.110** no primeiro ano.

Com reajuste de 4 % ao ano e perda de 0,5 % na geração, o sistema se paga em **3 anos e 11 meses**. Em 25 anos o ganho líquido chega a **R$ 176.385**, um retorno total de 840 % e **TIR de 27,6 % ao ano**.

Mesmo consumindo só metade na hora, o retorno continua abaixo de cinco anos. A tarifa alta torna a solar muito atrativa no Brasil.

### Tabela comparativa por região do Brasil (sistema fotovoltaico de 5 kWp · R$ 21.000)
Mesmos parâmetros do exemplo acima (**70% consumo simultâneo**, tarifa **R$ 0,85/kWh**, crédito injetado **R$ 0,55/kWh**, manutenção **R$ 400/ano**, reajuste **4%/ano** e perda **0,5%/ano**):

| Região (irradiação média) | Geração ano 1 | Economia ano 1 | Payback | Ganho líquido (25 anos) | TIR anual |
| --- | --- | --- | --- | --- | --- |
| Sul (RS/SC/PR · 1.250 kWh/kWp) | 6.250 kWh | R$ 4.350 | 4 anos e 6 meses | R$ 146.862 | 23,9% |
| Sudeste (MG/SP · 1.450 kWh/kWp) | 7.250 kWh | R$ 5.110 | 3 anos e 11 meses | R$ 176.385 | 27,6% |
| Centro-Oeste (GO/DF · 1.550 kWh/kWp) | 7.750 kWh | R$ 5.490 | 3 anos e 8 meses | R$ 191.147 | 29,5% |
| Nordeste (BA/PE · 1.650 kWh/kWp) | 8.250 kWh | R$ 5.870 | 3 anos e 5 meses | R$ 205.909 | 31,3% |

### Calculadoras de energia relacionadas
- Quer aproveitar a geração solar diurna para carregar um elétrico? Compare na [calculadora de carro elétrico vs gasolina](/pt/calculadora-carro-eletrico-vs-gasolina/).
- Descubra quais aparelhos mais pesam na conta de luz com a [calculadora de consumo de energia](/pt/calculadora-consumo-energia-eletrodomesticos/).
- Planejando instalar ar-condicionado junto com o sistema fotovoltaico? Use a [calculadora de BTU de ar-condicionado](/pt/calculadora-btu-ar-condicionado/).

## tips | Dicas
- Peça pelo menos três orçamentos e compare o preço por kWp e a garantia do inversor.
- Limpe os painéis uma ou duas vezes por ano em regiões com muita poeira.
- Lembre que a conta mínima (custo de disponibilidade) continua sendo cobrada.

## faq | Perguntas frequentes
### Qual geração por kWp usar?
No Brasil, de 1.250 kWh no Sul a 1.700 kWh no Nordeste. O atlas solarimétrico ou o próprio instalador informam o valor da sua região.

### O que mudou com a Lei 14.300?
Quem instalou depois de 2023 paga, de forma escalonada, parte da distribuição sobre a energia injetada. Por isso o crédito vale menos que a tarifa cheia.

### Vale financiar?
Se a parcela for menor que a economia mensal, o sistema se paga sozinho. Inclua os juros no custo instalado para ver o efeito.

### Qual o payback médio da energia solar residencial no Brasil?
A maioria dos sistemas residenciais no Brasil se paga entre 3,5 e 5,5 anos, variando conforme a tarifa local, a irradiação solar da cidade e a parcela de energia consumida durante o dia.

### Como o desgaste dos painéis fotovoltaicos afeta o retorno?
A calculadora simula cada um dos 25 anos separadamente, reduzindo a geração pelo fator de degradação anual (por padrão 0,5% ao ano) enquanto atualiza a tarifa pelo reajuste esperado.

### Como é calculado o fluxo de caixa e a TIR da energia solar?
O fluxo de caixa parte do investimento líquido negativo no ano 0 e soma as economias anuais (consumo simultâneo + créditos injetados menos manutenção). O payback ocorre quando o acumulado zera, e a TIR é a taxa anual que equilibra esse fluxo em 25 anos.

### Quanto tempo leva o retorno da energia solar no Nordeste (como na Bahia)?
Com irradiação média alta (em torno de 1.650 kWh/kWp ao ano na Bahia e em Pernambuco), um sistema residencial de 5 kWp pode se pagar em cerca de **3 anos e 5 meses**, dependendo da tarifa da distribuidora e do consumo simultâneo.
