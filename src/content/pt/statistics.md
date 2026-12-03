---
title: Calculadora de desvio padrão e intervalo de confiança | CalcuDay
description: Cole uma lista de números e veja média, mediana, quartis, desvio padrão amostral ou populacional, erro padrão e intervalo de confiança de 90, 95 ou 99 % para a média.
h1: Desvio padrão e intervalo de confiança
lead: Duas turmas podem ter a mesma média e notas espalhadas de jeitos bem diferentes. Cole seus dados e veja o quanto eles variam e com que precisão estimam a média verdadeira.
---
## how | Como usar
1. Cole ou digite os valores no campo. Espaço, quebra de linha e ponto e vírgula funcionam como separador, então dá para colar uma coluna da planilha.
2. Diga se os dados são uma amostra, o caso mais comum, ou a população inteira.
3. Escolha o nível de confiança. Os cartões trazem média, desvio, intervalo e mediana; abaixo ficam o gráfico de pontos, o histograma e a tabela completa.

## formula | Fórmulas
O intervalo usa a distribuição t de Student, que fica mais larga com poucos dados:

```
média             x̄ = Σx ÷ n
desvio amostral   s = √( Σ(x − x̄)² ÷ (n − 1) )
desvio populac.   σ = √( Σ(x − x̄)² ÷ n )
erro padrão       EP = s ÷ √n
intervalo         x̄ ± t(1 − α/2; n − 1) × EP
```

Os quartis são interpolados entre os valores ordenados, como a função QUARTIL.INC do Excel.

## example | Exemplo: notas de um simulado
Um cursinho registra as notas de 12 alunos num simulado do Enem, em escala de 0 a 100: **72, 85, 90, 66, 78, 88, 95, 70, 81, 84, 77, 92**. A média é **81,5** e a mediana **82,5**.

O desvio padrão amostral é **9,15** pontos, e o erro padrão, 2,64. Com 11 graus de liberdade, t = 2,201, o que dá uma margem de **± 5,81**.

O intervalo de 95 % vai de **75,7 a 87,3**. Com 99 % ele abre para 73,3 a 89,7; com 90 %, fecha para 76,8 a 86,2. No histograma, a maioria das notas fica entre 70 e 90.

## tips | Dicas
- Use a opção amostra, a menos que você tenha medido todo mundo. O n − 1 compensa o fato de a média ter sido estimada com os mesmos dados.
- Para cortar a margem pela metade, você precisa de cerca de quatro vezes mais dados.
- Se um valor muito fora da curva puxa a média, prefira a mediana e a amplitude interquartil.

## faq | Perguntas frequentes
### O que quer dizer intervalo de confiança de 95 %?
Que, repetindo a amostragem muitas vezes, cerca de 95 % dos intervalos calculados assim conteriam a média verdadeira.

### Por que usar t e não 1,96?
Porque a dispersão real é desconhecida e estimada pelos dados. Acima de uns 30 valores, t fica perto de 1,96.

### Posso usar vírgula decimal?
Pode. "7,5" é lido como 7,5. Nesse caso, separe os valores com espaço ou ponto e vírgula.
