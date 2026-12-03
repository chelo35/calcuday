---
title: Calculadora de bitola de cabo e queda de tensão | CalcuDay
description: Descubra a bitola do cabo em mm² pela corrente, distância e queda de tensão permitida, em cobre ou alumínio, monofásico, trifásico ou corrente contínua, com o equivalente em AWG.
h1: Bitola de cabo e queda de tensão
lead: O fio precisa aguentar a corrente sem esquentar e ainda entregar tensão suficiente na ponta. Em circuitos compridos, quem decide a bitola costuma ser a queda de tensão.
---
## how | Como usar
1. Escolha o tipo de circuito: monofásico, trifásico ou corrente contínua para bateria e energia solar.
2. Informe a tensão, a carga em ampères ou watts e o comprimento do cabo, só a ida. Selecione cobre ou alumínio.
3. Defina a queda de tensão máxima, normalmente 4 %. O resultado é a menor bitola comercial que atende aos dois critérios.

## formula | Fórmulas
A queda é calculada com a resistência do condutor quente, em operação:

```
corrente      I = P ÷ (U × cos φ)          (trifásico: × √3)
queda        ΔU = k × L × I × ρ × cos φ ÷ S
              k = 2 em monofásico e CC, √3 em trifásico
              ρ = 0,0209 Ω·mm²/m cobre, 0,0339 alumínio
perda          = I² × resistência dos condutores
escolha        = menor S com Iz ≥ I e ΔU ≤ limite
```

A capacidade de corrente segue o método de instalação C da IEC 60364-5-52, base da NBR 5410, com dois ou três condutores carregados.

## example | Exemplo: chuveiro na edícula a 30 m
Uma edícula a **30 m** do quadro tem um circuito de **20 A** em **220 V**. Pelo aquecimento, 2,5 mm² até daria conta, mas a queda chegaria a 4,56 % e passaria do limite.

Com **4 mm²** a queda cai para **2,85 %**, cerca de 6,3 V, e fica dentro dos 4 %. Em alumínio seria preciso subir uma bitola.

Outro caso: um motor trifásico de **11 kW** em **380–400 V** com cos φ 0,85 a 40 m puxa 18,7 A e fica em 2,5 mm² com 2,3 % de queda.

## tips | Dicas
- Meça o trajeto real do eletroduto, com subidas e descidas, não a linha reta no mapa.
- Muitos circuitos no mesmo eletroduto ou calor ambiente reduzem bastante a corrente admissível.
- O disjuntor sempre precisa proteger o cabo escolhido. Na dúvida, chame um eletricista habilitado.

## faq | Perguntas frequentes
### Qual queda de tensão a NBR 5410 permite?
Nos circuitos terminais a partir do quadro, no máximo 4 %. Com subestação própria o total vai a 7 %.

### Por que informar só o comprimento de ida?
O fator k já conta o condutor de volta.

### Serve para energia solar?
Sim. Escolha corrente contínua; nas strings de placas o comum é limitar a perda em 1 a 1,5 %.
