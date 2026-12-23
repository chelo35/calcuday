---
title: Calculadora de Dias Úteis entre Datas 2026/2027 | CalcuDay
description: Conte dias úteis e corridos entre duas datas ou calcule o prazo final a partir de uma data, descontando fins de semana e feriados nacionais do Brasil.
h1: Calculadora de dias úteis
lead: Prazo de entrega, de boleto ou de projeto: um feriado no meio do caminho muda a conta. Informe duas datas e veja quantos dias e horas de trabalho existem entre elas.
---
## how | Como usar
1. Escolha entre contar os dias úteis de um período ou calcular o prazo final depois de um número de dias úteis.
2. Digite as datas, o calendário de feriados e quais dias são fim de semana.
3. Nas opções, defina se a data final conta, desconte folgas e informe as horas por dia.

## formula | Como a conta é feita
O calendário é percorrido dia a dia:

```
dias corridos = fim − início + 1
dias úteis    = corridos − fins de semana − feriados em dia útil − folgas
horas         = dias úteis × horas por dia
prazo final   = N-ésimo dia útil, contando o início como dia 1
```

A Sexta-feira Santa é calculada a cada ano a partir da data da Páscoa.

## example | Exemplo: primeiro trimestre de 2027
Um projeto começa na segunda, **4 de janeiro de 2027**, e termina na quarta, **31 de março**: 87 dias corridos, 24 deles no fim de semana.

Só um feriado nacional cai no período, a **Sexta-feira Santa (26 de março)**. Sobram **62 dias úteis**, ou **496 horas** com jornada de oito horas.

Carnaval (8 e 9 de fevereiro) é ponto facultativo e não entra automaticamente. Se a empresa folga nesses dias, informe **2 folgas** e o total cai para 60. No modo prazo, **30 dias úteis** a partir de 4 de janeiro terminam na **sexta, 12 de fevereiro**.

### Tabela rápida: prazos em dias úteis (início em 04/01/2027)
Considerando o dia inicial como dia 1, sem feriados nacionais nem folgas extras no período (jornada de 8 h/dia):

| Prazo | Data final | Total de horas |
| --- | --- | --- |
| 5 dias úteis | sex., 08/01/2027 | 40 h |
| 10 dias úteis | sex., 15/01/2027 | 80 h |
| 15 dias úteis | sex., 22/01/2027 | 120 h |
| 20 dias úteis | sex., 29/01/2027 | 160 h |
| 30 dias úteis | sex., 12/02/2027 | 240 h |

## tips | Dicas
- Feriados estaduais e municipais (como 9 de julho em SP ou o aniversário da cidade) não estão incluídos: some como folgas.
- Prazos processuais no CPC contam só dias úteis; confira também a suspensão de 20 de dezembro a 20 de janeiro.
- Para jornada de segunda a sábado, mude o fim de semana para "só domingo".
- Precisa somar turnos e intervalos da semana? Use a [calculadora de horas trabalhadas](/pt/calculadora-horas-trabalhadas/).
- Vai fechar o pagamento de horas fora do expediente no mês? Simule na [calculadora de horas extras](/pt/calculadora-horas-extras/).

## faq | Perguntas frequentes
### Quais feriados nacionais estão incluídos?
1º de janeiro, Sexta-feira Santa, 21 de abril, 1º de maio, 7 de setembro, 12 de outubro, 2 e 15 de novembro, 20 de novembro (Consciência Negra) e 25 de dezembro.

### Carnaval e Corpus Christi são feriados?
Nacionalmente são pontos facultativos. Muitos estados e cidades os tornam feriado; adicione como folga se for o seu caso.

### Sábado é dia útil?
Para bancos e boletos, não. Para algumas relações de trabalho, sim; ajuste o fim de semana conforme o caso.

### Como calcular o prazo final a partir de uma data?
Mude o modo para "prazo final", digite a data inicial e o número de dias úteis. A calculadora pula fins de semana, feriados nacionais do Brasil e as folgas informadas para mostrar a data exata de vencimento.

### Como calcular o prazo de um projeto com folgas extras?
Informe quantos dias de folga, férias coletivas ou feriados locais existem no período no campo de folgas. Eles são descontados automaticamente do total de dias úteis.

### É possível calcular o vencimento de um boleto em dias úteis?
Sim. Selecione o modo "prazo final", informe a data inicial e o número de dias úteis para encontrar a data exata de vencimento pulando fins de semana e feriados nacionais.

### Como contar 15 dias úteis para prazos judiciais (CPC / TJSP)?
No CPC, os prazos processuais contam apenas dias úteis, excluindo o dia do começo e incluindo o do vencimento. Como cada tribunal (como TJSP ou TJRJ) pode ter feriados locais e suspensões próprias, use a calculadora como apoio e confirme no calendário oficial do tribunal.
